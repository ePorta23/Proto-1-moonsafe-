"use client";

import { useState, FormEvent } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { Mail, Lock, Loader2, Wallet, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const { publicKey, connected, disconnect, signMessage } = useWallet();
  const { setVisible } = useWalletModal();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);
  const [walletSigning, setWalletSigning] = useState(false);

  const truncateAddress = (address: string) =>
    `${address.slice(0, 4)}...${address.slice(-4)}`;

  const handleWalletConnect = () => {
    setVisible(true);
  };

  const handleSignMessage = async () => {
    if (!signMessage || !publicKey) return;
    setWalletSigning(true);
    try {
      const message = new TextEncoder().encode(
        `Sign in to MoonSafe\nTimestamp: ${Date.now()}`
      );
      await signMessage(message);
      // Auth successful (frontend-only for now)
    } catch {
      // User rejected or error
    } finally {
      setWalletSigning(false);
    }
  };

  const validateForm = (): boolean => {
    let valid = true;
    setEmailError("");
    setPasswordError("");

    if (!email) {
      setEmailError("Email is required");
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Enter a valid email address");
      valid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else if (password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      valid = false;
    }

    return valid;
  };

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    // Simulate auth (frontend-only for now)
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-8">
        <svg
          className="h-10 w-10 text-primary-500"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="16" cy="16" r="14" fill="currentColor" opacity="0.15" />
          <path
            d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12c1.5 0 2.94-.28 4.26-.78A10 10 0 0 1 12 16a10 10 0 0 1 8.26-9.22C18.94 4.28 17.5 4 16 4z"
            fill="currentColor"
          />
        </svg>
        <span className="text-2xl font-bold text-gray-900">MoonSafe</span>
      </Link>

      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
          {isSignUp ? "Create your account" : "Welcome back"}
        </h1>
        <p className="text-sm text-gray-500 text-center mb-8">
          {isSignUp
            ? "Get started with MoonSafe"
            : "Sign in to your MoonSafe account"}
        </p>

        {/* Wallet Section */}
        <div className="mb-6">
          {connected && publicKey ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-100">
                    <Wallet className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-900">
                      Wallet connected
                    </p>
                    <p className="text-xs text-green-600 font-mono">
                      {truncateAddress(publicKey.toBase58())}
                    </p>
                  </div>
                </div>
                <button
                  onClick={disconnect}
                  className="text-xs font-medium text-green-700 hover:text-green-900 transition-colors"
                >
                  Disconnect
                </button>
              </div>
              <button
                onClick={handleSignMessage}
                disabled={walletSigning}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-600 transition-colors disabled:opacity-60"
              >
                {walletSigning ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
                {walletSigning ? "Signing..." : "Sign message to authenticate"}
              </button>
            </div>
          ) : (
            <button
              onClick={handleWalletConnect}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-600 transition-colors"
            >
              <Wallet className="h-5 w-5" />
              Connect with Wallet
            </button>
          )}
        </div>

        {/* Divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-3 text-gray-400">
              Or continue with email
            </span>
          </div>
        </div>

        {/* Email Form */}
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                placeholder="you@example.com"
                className={`w-full rounded-xl border ${
                  emailError ? "border-red-300" : "border-gray-300"
                } bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-colors`}
              />
            </div>
            {emailError && (
              <p className="mt-1 text-xs text-red-500">{emailError}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
                placeholder="At least 8 characters"
                className={`w-full rounded-xl border ${
                  passwordError ? "border-red-300" : "border-gray-300"
                } bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-colors`}
              />
            </div>
            {passwordError && (
              <p className="mt-1 text-xs text-red-500">{passwordError}</p>
            )}
          </div>

          {!isSignUp && (
            <div className="flex justify-end">
              <button
                type="button"
                className="text-xs font-medium text-primary-500 hover:text-primary-600 transition-colors"
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 transition-colors disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {isSignUp ? "Create account" : "Sign in with email"}
          </button>
        </form>

        {/* Toggle */}
        <p className="mt-6 text-center text-sm text-gray-500">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            onClick={() => {
              setIsSignUp(!isSignUp);
              setEmailError("");
              setPasswordError("");
            }}
            className="font-semibold text-primary-500 hover:text-primary-600 transition-colors"
          >
            {isSignUp ? "Sign in" : "Sign up"}
          </button>
        </p>
      </div>

      {/* Back to home */}
      <Link
        href="/"
        className="mt-6 text-sm text-gray-400 hover:text-gray-600 transition-colors"
      >
        &larr; Back to home
      </Link>
    </div>
  );
}
