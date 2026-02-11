"use client";

import { useState } from "react";
import ExitCalculator from "@/components/dashboard/ExitCalculator";
import ResultCard from "@/components/dashboard/ResultCard";
import { calculateExitStrategy, type ExitStrategyResult } from "@/lib/api";

type DashboardState =
  | { status: "empty" }
  | { status: "loading" }
  | { status: "success"; data: ExitStrategyResult }
  | { status: "error"; message: string };

export default function DashboardPage() {
  const [state, setState] = useState<DashboardState>({ status: "empty" });

  async function handleCalculate(token: string, amount: number) {
    setState({ status: "loading" });
    try {
      const data = await calculateExitStrategy(token, amount);
      if (!data.success) {
        setState({ status: "error", message: data.error || "Calculation failed" });
        return;
      }
      setState({ status: "success", data });
    } catch (err) {
      setState({
        status: "error",
        message: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  }

  function handleReset() {
    setState({ status: "empty" });
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Exit Strategy Calculator
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Plan your exit strategy before you enter a trade. Know when to take
          profits.
        </p>
      </div>

      {/* Two-column grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Calculator form */}
        <div>
          <ExitCalculator
            onCalculate={handleCalculate}
            loading={state.status === "loading"}
          />
        </div>

        {/* Right: Results */}
        <div>
          {state.status === "empty" && (
            <div className="flex h-full min-h-[300px] items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-8">
              <div className="text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                  />
                </svg>
                <p className="mt-3 text-sm font-medium text-gray-500">
                  Enter trade details to calculate your exit strategy
                </p>
              </div>
            </div>
          )}

          {state.status === "loading" && (
            <div className="space-y-4">
              <div className="animate-shimmer h-24 rounded-2xl" />
              <div className="animate-shimmer h-40 rounded-2xl" />
              <div className="animate-shimmer h-40 rounded-2xl" />
              <div className="animate-shimmer h-40 rounded-2xl" />
            </div>
          )}

          {state.status === "success" && (
            <ResultCard data={state.data} onReset={handleReset} />
          )}

          {state.status === "error" && (
            <div className="flex h-full min-h-[300px] items-center justify-center rounded-2xl border border-red-200 bg-red-50 p-8">
              <div className="text-center">
                <svg
                  className="mx-auto h-12 w-12 text-red-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                  />
                </svg>
                <p className="mt-3 text-sm font-medium text-red-800">
                  {state.message}
                </p>
                <button
                  onClick={handleReset}
                  className="mt-4 rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
