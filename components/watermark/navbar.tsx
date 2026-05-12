"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const links = [
  { href: "/#studio", label: "工作台" },
  { href: "/#templates", label: "模板" },
  { href: "/#footer", label: "关于" },
];

type MeResponse = { user: { email: string } | null };

export function Navbar() {
  const [user, setUser] = useState<{ email: string } | null | undefined>(undefined);
  const [loggingOut, setLoggingOut] = useState(false);

  const refreshMe = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      const data = (await res.json()) as MeResponse;
      setUser(data.user ?? null);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    void refreshMe();
  }, [refreshMe]);

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
      setUser(null);
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
      className="fixed top-0 right-0 left-0 z-50 border-b border-white/[0.06] bg-zinc-950/55 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="relative mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 text-zinc-100 transition-colors hover:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-white/15 to-white/[0.02] ring-1 ring-white/10 transition-transform group-hover:scale-[1.02]">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-zinc-200"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden
            >
              <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          </span>
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            ShieldMark
          </span>
        </Link>

        <nav className="flex min-w-0 flex-1 items-center justify-center gap-0.5 sm:gap-1 md:absolute md:top-1/2 md:left-1/2 md:flex-none md:-translate-x-1/2 md:-translate-y-1/2 md:gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-2 py-1.5 text-xs text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-zinc-100 sm:px-3 sm:py-2 sm:text-sm"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/api/health"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg px-3 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-zinc-200 sm:inline"
          >
            API
          </Link>
          {user === undefined ? (
            <span className="h-9 w-20 animate-pulse rounded-full bg-white/[0.06]" aria-hidden />
          ) : user ? (
            <div className="flex items-center gap-2">
              <span
                className="hidden max-w-[140px] truncate text-xs text-zinc-400 sm:inline"
                title={user.email}
              >
                {user.email}
              </span>
              <motion.button
                type="button"
                disabled={loggingOut}
                whileHover={loggingOut ? undefined : { scale: 1.02 }}
                whileTap={loggingOut ? undefined : { scale: 0.98 }}
                onClick={() => void logout()}
                className="rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.08] sm:px-5 sm:text-sm"
              >
                {loggingOut ? "退出中…" : "退出"}
              </motion.button>
            </div>
          ) : (
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/login"
                className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-medium text-zinc-950 shadow-sm ring-1 ring-white/20 transition-shadow hover:shadow-md sm:px-5 sm:text-sm"
              >
                登录
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
}
