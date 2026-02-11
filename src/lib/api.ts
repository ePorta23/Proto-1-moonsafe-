export interface ExitStrategyResult {
  success: boolean;
  token_symbol: string;
  current_price: number;
  sol_price: number;
  target_2x: {
    price: number;
    sell_percent: number;
    sell_amount: number;
    profit: number;
  };
  target_5x: {
    price: number;
    sell_percent: number;
    sell_amount: number;
    profit: number;
  };
  trailing_stop: {
    percent: number;
    amount: number;
  };
  potential_10x: number;
  potential_20x: number;
  error?: string;
}

export async function calculateExitStrategy(
  token: string,
  amount: number
): Promise<ExitStrategyResult> {
  const response = await fetch("/api/exit-strategy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, amount }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Failed to calculate exit strategy");
  }

  return response.json();
}
