"use client";

import { useState } from "react";
import type { ExitStrategyResult } from "@/lib/api";

function formatPrice(price: number): string {
  if (price < 0.00001) return price.toExponential(4);
  if (price < 0.01) return price.toFixed(8);
  if (price < 1) return price.toFixed(6);
  return price.toFixed(2);
}

interface ResultCardProps {
  data: ExitStrategyResult;
  onReset: () => void;
}

export default function ResultCard({ data, onReset }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  function buildStrategyText(): string {
    return [
      `Exit Strategy for ${data.token_symbol}`,
      `Current Price: $${formatPrice(data.current_price)}`,
      `SOL Price: $${data.sol_price.toFixed(2)}`,
      "",
      `1. 2x - Recover Investment`,
      `   Target: $${formatPrice(data.target_2x.price)}`,
      `   Action: Sell ${data.target_2x.sell_percent}% (${data.target_2x.sell_amount} SOL)`,
      "",
      `2. 5x - Lock Profits`,
      `   Target: $${formatPrice(data.target_5x.price)}`,
      `   Action: Sell ${data.target_5x.sell_percent}% (${data.target_5x.sell_amount} SOL)`,
      "",
      `3. Trailing Stop -${data.trailing_stop.percent}% from peak`,
      `   Remaining: ${data.trailing_stop.amount} SOL`,
      "",
      `Potential: 10x = +${data.potential_10x} SOL | 20x = +${data.potential_20x} SOL`,
      "",
      "Calculated with MoonSafe",
    ].join("\n");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildStrategyText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers that don't support clipboard API
    }
  }

  return (
    <div className="animate-slide-up space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {data.token_symbol}
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">
              Current price:{" "}
              <span className="font-medium text-gray-900">
                ${formatPrice(data.current_price)}
              </span>
            </p>
          </div>
          <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
            Live Price
          </span>
        </div>
      </div>

      {/* Exit points */}
      <div className="space-y-3">
        {/* 2x */}
        <div className="rounded-2xl border border-green-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
              2x
            </span>
            <div>
              <p className="text-sm font-semibold text-green-700">
                Recover Investment
              </p>
            </div>
          </div>
          <div className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Target price</span>
              <span className="font-medium text-gray-900">
                ${formatPrice(data.target_2x.price)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Action</span>
              <span className="font-medium text-gray-900">
                Sell {data.target_2x.sell_percent}% ({data.target_2x.sell_amount} SOL)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Result</span>
              <span className="font-medium text-green-600">
                Investment recovered
              </span>
            </div>
          </div>
        </div>

        {/* 5x */}
        <div className="rounded-2xl border border-primary-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
              5x
            </span>
            <div>
              <p className="text-sm font-semibold text-primary-700">
                Lock Profits
              </p>
            </div>
          </div>
          <div className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Target price</span>
              <span className="font-medium text-gray-900">
                ${formatPrice(data.target_5x.price)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Action</span>
              <span className="font-medium text-gray-900">
                Sell {data.target_5x.sell_percent}% ({data.target_5x.sell_amount} SOL)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Result</span>
              <span className="font-medium text-primary-600">
                +{data.target_5x.profit} SOL profit secured
              </span>
            </div>
          </div>
        </div>

        {/* Trailing stop */}
        <div className="rounded-2xl border border-purple-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-700">
              TS
            </span>
            <div>
              <p className="text-sm font-semibold text-purple-700">
                Trailing Stop
              </p>
            </div>
          </div>
          <div className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Trigger</span>
              <span className="font-medium text-gray-900">
                -{data.trailing_stop.percent}% from peak
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Remaining</span>
              <span className="font-medium text-gray-900">
                {data.trailing_stop.amount} SOL
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Strategy</span>
              <span className="font-medium text-purple-600">
                Let it ride with protection
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Potential returns */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold text-gray-900">Potential Returns</p>
        <div className="mt-3 flex gap-3">
          <div className="flex-1 rounded-lg bg-green-50 px-3 py-2.5 text-center">
            <p className="text-xs text-green-600 font-medium">If 10x</p>
            <p className="mt-0.5 text-lg font-bold text-green-700">
              +{data.potential_10x} SOL
            </p>
          </div>
          <div className="flex-1 rounded-lg bg-primary-50 px-3 py-2.5 text-center">
            <p className="text-xs text-primary-600 font-medium">If 20x</p>
            <p className="mt-0.5 text-lg font-bold text-primary-700">
              +{data.potential_20x} SOL
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          disabled
          title="Premium feature"
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-400 cursor-not-allowed"
        >
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 2a6 6 0 00-6 6c0 1.887-.454 3.665-1.257 5.234a.75.75 0 00.515 1.076 32.91 32.91 0 003.256.508.75.75 0 00.628-.058A4.002 4.002 0 0010 18a4.002 4.002 0 002.858-3.24.75.75 0 00.628.058 32.91 32.91 0 003.256-.508.75.75 0 00.515-1.076A11.448 11.448 0 0116 8a6 6 0 00-6-6z" clipRule="evenodd" />
          </svg>
          Set Alerts
        </button>
        <button
          onClick={handleCopy}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          {copied ? (
            <>
              <svg className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M7 3.5A1.5 1.5 0 018.5 2h3.879a1.5 1.5 0 011.06.44l3.122 3.12A1.5 1.5 0 0117 6.622V12.5a1.5 1.5 0 01-1.5 1.5h-1v-3.379a3 3 0 00-.879-2.121L10.5 5.379A3 3 0 008.379 4.5H7v-1z" />
                <path d="M4.5 6A1.5 1.5 0 003 7.5v9A1.5 1.5 0 004.5 18h7a1.5 1.5 0 001.5-1.5v-5.879a1.5 1.5 0 00-.44-1.06L9.44 6.439A1.5 1.5 0 008.378 6H4.5z" />
              </svg>
              Copy Strategy
            </>
          )}
        </button>
      </div>
      <button
        onClick={onReset}
        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
      >
        New Calculation
      </button>
    </div>
  );
}
