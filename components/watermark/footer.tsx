"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer
      id="footer"
      className="scroll-mt-24 border-t border-white/[0.06] bg-zinc-950/80 py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] ring-1 ring-white/10">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-zinc-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  aria-hidden
                >
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              </span>
              <span className="font-semibold text-zinc-100">ShieldMark</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">
              本地实时预览的防盗图工作台。设计灵感来自 Linear 与 Vercel 的克制深色美学。
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                产品
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                <li>
                  <a href="#studio" className="hover:text-white">
                    工作台
                  </a>
                </li>
                <li>
                  <a href="#templates" className="hover:text-white">
                    模板
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                资源
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                <li>
                  <a href="#" className="hover:text-white">
                    隐私说明
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    使用条款
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                联系
              </h4>
              <p className="mt-3 text-sm text-zinc-400">hello@shieldmark.app</p>
            </div>
          </div>
        </motion.div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-600 sm:flex-row">
          <p>© {new Date().getFullYear()} ShieldMark. 保留所有权利。</p>
          <p className="text-zinc-600">Built with Next.js · Tailwind · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
