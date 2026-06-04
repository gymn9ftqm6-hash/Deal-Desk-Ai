"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { BriefcaseBusiness, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/app", label: "Deals", icon: BriefcaseBusiness },
  { href: "/app/deals/new", label: "New Deal", icon: PlusCircle }
];

export function AppShell({
  children,
  topRight
}: {
  children: React.ReactNode;
  topRight?: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.18),_transparent_30%),linear-gradient(180deg,_#f3f7f6_0%,_#eef4f8_100%)]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        <aside className="hidden w-80 flex-col justify-between border-r border-slate-200/70 bg-white/70 p-8 backdrop-blur lg:flex">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-teal-700">BC Realtor Workflow</p>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">DealDesk AI</h1>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  AI-assisted transaction coordination for real estate paperwork, dates, and follow-up.
                </p>
              </div>
            </div>
            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href as Route}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition",
                      active
                        ? "border-teal-600 bg-teal-600 text-white shadow-lg shadow-teal-900/15"
                        : "border-transparent text-slate-700 hover:border-white hover:bg-white hover:text-slate-900"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="rounded-[28px] bg-slate-900 p-5 text-sm leading-6 text-slate-200">
            <p className="font-semibold text-white">Review recommended</p>
            <p className="mt-2">
              AI outputs are drafts only and should never replace broker, legal, or conveyancing review.
            </p>
          </div>
        </aside>
        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-white/70 bg-white/75 px-5 py-4 backdrop-blur lg:px-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-700">Transaction Assistant</p>
                <p className="text-lg font-semibold text-slate-900">Paperwork support for BC Realtors</p>
              </div>
              <div className="flex items-center gap-3">
                {topRight}
                <Link
                  href="/app/deals/new"
                  className="rounded-full border border-teal-700 bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
                >
                  New Deal
                </Link>
              </div>
            </div>
          </header>
          <main className="flex-1 px-5 py-6 lg:px-10 lg:py-8">{children}</main>
          <nav className="sticky bottom-0 z-20 grid grid-cols-2 border-t border-slate-200 bg-white/95 px-3 py-3 backdrop-blur lg:hidden">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link key={item.href} href={item.href as Route} className="flex flex-col items-center gap-1">
                  <span
                    className={cn(
                      "rounded-full border p-2",
                      active
                        ? "border-teal-600 bg-teal-600 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-700"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className={cn("text-[11px] font-medium", active ? "text-slate-900" : "text-slate-600")}>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
