import { NextRequest, NextResponse } from "next/server";

const KNOWN_TOKENS: Record<string, string> = {
  BONK: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
  WIF: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm",
  POPCAT: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr",
  FARTCOIN: "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump",
};

async function getTokenPrice(
  tokenAddress: string
): Promise<{ price: number; symbol: string } | null> {
  try {
    const res = await fetch(
      `https://api.jup.ag/price/v2?ids=${tokenAddress}`,
      { next: { revalidate: 30 } }
    );

    if (!res.ok) return null;

    const data = await res.json();
    const tokenData = data?.data?.[tokenAddress];

    if (!tokenData?.price) return null;

    return {
      price: parseFloat(tokenData.price),
      symbol: tokenData.mintSymbol || "UNKNOWN",
    };
  } catch {
    return null;
  }
}

async function getSolPrice(): Promise<number> {
  try {
    const SOL_MINT = "So11111111111111111111111111111111111111112";
    const res = await fetch(
      `https://api.jup.ag/price/v2?ids=${SOL_MINT}`,
      { next: { revalidate: 60 } }
    );

    if (!res.ok) return 150;

    const data = await res.json();
    const solData = data?.data?.[SOL_MINT];
    return solData?.price ? parseFloat(solData.price) : 150;
  } catch {
    return 150;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token, amount } = body;

    if (!token || typeof token !== "string") {
      return NextResponse.json(
        { success: false, error: "Token is required" },
        { status: 400 }
      );
    }

    if (!amount || typeof amount !== "number" || amount <= 0) {
      return NextResponse.json(
        { success: false, error: "Amount must be greater than 0" },
        { status: 400 }
      );
    }

    // Resolve token address
    const upperToken = token.trim().toUpperCase();
    const tokenAddress =
      KNOWN_TOKENS[upperToken] || token.trim();

    // Fetch prices in parallel
    const [tokenResult, solPrice] = await Promise.all([
      getTokenPrice(tokenAddress),
      getSolPrice(),
    ]);

    if (!tokenResult) {
      return NextResponse.json(
        {
          success: false,
          error: `Token not found or price unavailable for "${token}". Try using the contract address.`,
        },
        { status: 404 }
      );
    }

    const { price: currentPrice, symbol } = tokenResult;
    const investmentUsd = amount * solPrice;
    const tokensOwned = investmentUsd / currentPrice;

    // 2x target: sell 50%
    const price2x = currentPrice * 2;
    const sell2xTokens = tokensOwned * 0.5;
    const sell2xUsd = sell2xTokens * price2x;
    const sell2xSol = sell2xUsd / solPrice;

    // 5x target: sell 25%
    const price5x = currentPrice * 5;
    const sell5xTokens = tokensOwned * 0.25;
    const sell5xUsd = sell5xTokens * price5x;
    const sell5xSol = sell5xUsd / solPrice;

    // Trailing stop on remaining 25%
    const remainingTokens = tokensOwned * 0.25;
    const remainingSol = (remainingTokens * currentPrice) / solPrice;

    // Potential returns
    const potential10x = amount * 10 - amount;
    const potential20x = amount * 20 - amount;

    return NextResponse.json({
      success: true,
      token_symbol: symbol,
      current_price: currentPrice,
      sol_price: solPrice,
      target_2x: {
        price: price2x,
        sell_percent: 50,
        sell_amount: parseFloat(sell2xSol.toFixed(4)),
        profit: parseFloat((sell2xSol - amount).toFixed(4)),
      },
      target_5x: {
        price: price5x,
        sell_percent: 25,
        sell_amount: parseFloat(sell5xSol.toFixed(4)),
        profit: parseFloat(sell5xSol.toFixed(4)),
      },
      trailing_stop: {
        percent: 25,
        amount: parseFloat(remainingSol.toFixed(4)),
      },
      potential_10x: parseFloat(potential10x.toFixed(4)),
      potential_20x: parseFloat(potential20x.toFixed(4)),
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
