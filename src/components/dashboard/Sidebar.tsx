"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  {
    label: "Exit Strategy",
    href: "/dashboard",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v4.59L7.3 9.24a.75.75 0 00-1.1 1.02l3.25 3.5a.75.75 0 001.1 0l3.25-3.5a.75.75 0 10-1.1-1.02l-1.95 2.1V6.75z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    label: "Token Scanner",
    href: "/dashboard/scanner",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M6.5 3c-1.051 0-2.093.04-3.125.117A1.49 1.49 0 002 4.607V10.5h9V4.606c0-.771-.59-1.43-1.375-1.489A41.568 41.568 0 006.5 3zM2 12v2.894c0 .77.59 1.428 1.375 1.487.663.05 1.332.08 2.005.095a.5.5 0 00.37-.848l-1.476-1.59A.75.75 0 014.823 13H2zm11 0H9.126a.75.75 0 00-.549 1.238l1.476 1.59a.5.5 0 00.37.848 41.36 41.36 0 002.202-.107A1.49 1.49 0 0014 14.394V12z" />
      </svg>
    ),
    badge: "Next",
  },
  {
    label: "Smart Money",
    href: "/dashboard/smart-money",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 01.919-.53l4.78 1.281a.75.75 0 01.531.919l-1.281 4.78a.75.75 0 01-1.449-.387l.81-3.022a19.407 19.407 0 00-5.594 5.203.75.75 0 01-1.139.093L7.55 9.31a.75.75 0 011.06-1.06l2.244 2.244a20.907 20.907 0 015.275-5.097l-3.022.81a.75.75 0 01-.53-.919z" clipRule="evenodd" />
      </svg>
    ),
    badge: "Soon",
  },
  {
    label: "Alerts",
    href: "/dashboard/alerts",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 2a6 6 0 00-6 6c0 1.887-.454 3.665-1.257 5.234a.75.75 0 00.515 1.076 32.91 32.91 0 003.256.508.75.75 0 00.628-.058A4.002 4.002 0 0010 18a4.002 4.002 0 002.858-3.24.75.75 0 00.628.058 32.91 32.91 0 003.256-.508.75.75 0 00.515-1.076A11.448 11.448 0 0116 8a6 6 0 00-6-6zm0 14.5a2.5 2.5 0 01-2.45-2.008 32.553 32.553 0 004.9 0A2.5 2.5 0 0110 16.5z" clipRule="evenodd" />
      </svg>
    ),
    badge: "Soon",
  },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-6">
          <svg
            className="h-8 w-8 text-primary-500"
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
          <span className="text-xl font-bold text-gray-900">MoonSafe</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary-50 text-primary-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <span className={isActive ? "text-primary-500" : "text-gray-400"}>
                      {item.icon}
                    </span>
                    {item.label}
                    {item.badge && (
                      <span
                        className={`ml-auto rounded-full px-2 py-0.5 text-xs font-medium ${
                          item.badge === "Next"
                            ? "bg-primary-100 text-primary-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom section */}
        <div className="border-t border-gray-200 p-4 space-y-3">
          {/* Plan info */}
          <div className="rounded-lg bg-gray-50 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-gray-500">Current Plan</span>
              <Link
                href="/dashboard/upgrade"
                className="text-xs font-semibold text-primary-500 hover:text-primary-600 transition-colors"
              >
                Upgrade
              </Link>
            </div>
            <p className="mt-1 text-sm font-semibold text-gray-900">Free</p>
            <p className="mt-1 text-xs text-gray-500">2/3 calculations today</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200">
              <div className="h-1.5 rounded-full bg-primary-500" style={{ width: "66%" }} />
            </div>
          </div>

          {/* Wallet */}
          <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="truncate text-xs font-medium">8xKv...3mPq</span>
          </div>

          {/* Settings & Logout */}
          <div className="space-y-1">
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.84 1.804A1 1 0 018.82 1h2.36a1 1 0 01.98.804l.331 1.652a6.993 6.993 0 011.929 1.115l1.598-.54a1 1 0 011.186.447l1.18 2.044a1 1 0 01-.205 1.251l-1.267 1.113a7.047 7.047 0 010 2.228l1.267 1.113a1 1 0 01.206 1.25l-1.18 2.045a1 1 0 01-1.187.447l-1.598-.54a6.993 6.993 0 01-1.929 1.115l-.33 1.652a1 1 0 01-.98.804H8.82a1 1 0 01-.98-.804l-.331-1.652a6.993 6.993 0 01-1.929-1.115l-1.598.54a1 1 0 01-1.186-.447l-1.18-2.044a1 1 0 01.205-1.251l1.267-1.114a7.05 7.05 0 010-2.227L1.821 7.773a1 1 0 01-.206-1.25l1.18-2.045a1 1 0 011.187-.447l1.598.54A6.993 6.993 0 017.51 3.456l.33-1.652zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
              Settings
            </Link>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-red-600 transition-colors">
              <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 4.25A2.25 2.25 0 015.25 2h5.5A2.25 2.25 0 0113 4.25v2a.75.75 0 01-1.5 0v-2a.75.75 0 00-.75-.75h-5.5a.75.75 0 00-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 00.75-.75v-2a.75.75 0 011.5 0v2A2.25 2.25 0 0110.75 18h-5.5A2.25 2.25 0 013 15.75V4.25z" clipRule="evenodd" />
                <path fillRule="evenodd" d="M19 10a.75.75 0 00-.75-.75H8.704l1.048-.943a.75.75 0 10-1.004-1.114l-2.5 2.25a.75.75 0 000 1.114l2.5 2.25a.75.75 0 101.004-1.114l-1.048-.943h9.546A.75.75 0 0019 10z" clipRule="evenodd" />
              </svg>
              Disconnect
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
