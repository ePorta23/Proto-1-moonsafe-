"use client";

import { useState, FormEvent } from "react";

const POPULAR_TOKENS = [
  { symbol: "BONK", address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263" },
  { symbol: "WIF", address: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm" },
  { symbol: "POPCAT", address: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr" },
  { symbol: "FARTCOIN", address: "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump" },
];

const QUICK_AMOUNTS = [1, 5, 10];

interface ExitCalculatorProps {
  onCalculate: (token: string, amount: number) => void;
  loading: boolean;
}

export default function ExitCalculator({ onCalculate, loading }: ExitCalculatorProps) {
  const [token, setToken] = useState("");
  const [amount, setAmount] = useState("");
  const [errors, setErrors] = useState<{ token?: string; amount?: string }>({});

  function validate(): boolean {
    const newErrors: { token?: string; amount?: string } = {};
    if (!token.trim()) {
      newErrors.token = "Token is required";
    }
    const numAmount = parseFloat(amount);
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onCalculate(token.trim(), parseFloat(amount));
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900">Trade Details</h2>
      <p className="mt-1 text-sm text-gray-500">
        Enter your token and investment amount
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* Token input */}
        <div>
          <label htmlFor="token" className="block text-sm font-medium text-gray-700">
            Token
          </label>
          <input
            id="token"
            type="text"
            value={token}
            onChange={(e) => {
              setToken(e.target.value);
              if (errors.token) setErrors((prev) => ({ ...prev, token: undefined }));
            }}
            placeholder="BONK, WIF, or paste address..."
            className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors ${
              errors.token
                ? "border-red-300 focus:ring-red-500"
                : "border-gray-300 hover:border-gray-400"
            }`}
          />
          {errors.token && (
            <p className="mt-1.5 text-sm text-red-600">{errors.token}</p>
          )}

          {/* Popular tokens */}
          <div className="mt-3 flex flex-wrap gap-2">
            {POPULAR_TOKENS.map((t) => (
              <button
                key={t.symbol}
                type="button"
                onClick={() => {
                  setToken(t.symbol);
                  if (errors.token) setErrors((prev) => ({ ...prev, token: undefined }));
                }}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  token.toUpperCase() === t.symbol
                    ? "border-primary-300 bg-primary-50 text-primary-700"
                    : "border-gray-200 bg-white text-gray-600 hover:border-primary-300 hover:text-primary-600"
                }`}
              >
                {t.symbol}
              </button>
            ))}
          </div>
        </div>

        {/* Amount input */}
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
            Investment Amount (SOL)
          </label>
          <input
            id="amount"
            type="number"
            step="any"
            min="0"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
            }}
            placeholder="Amount in SOL"
            className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors ${
              errors.amount
                ? "border-red-300 focus:ring-red-500"
                : "border-gray-300 hover:border-gray-400"
            }`}
          />
          {errors.amount && (
            <p className="mt-1.5 text-sm text-red-600">{errors.amount}</p>
          )}

          {/* Quick select amounts */}
          <div className="mt-3 flex gap-2">
            {QUICK_AMOUNTS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setAmount(String(val));
                  if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  amount === String(val)
                    ? "border-primary-300 bg-primary-50 text-primary-700"
                    : "border-gray-200 bg-white text-gray-600 hover:border-primary-300 hover:text-primary-600"
                }`}
              >
                {val} SOL
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !token.trim() || !amount}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Calculating...
            </>
          ) : (
            <>
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v4.59L7.3 9.24a.75.75 0 00-1.1 1.02l3.25 3.5a.75.75 0 001.1 0l3.25-3.5a.75.75 0 10-1.1-1.02l-1.95 2.1V6.75z" clipRule="evenodd" />
              </svg>
              Calculate Exit Strategy
            </>
          )}
        </button>
      </form>
    </div>
  );
}
