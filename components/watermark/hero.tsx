"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.p
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-400 sm:text-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90 shadow-[0_0_12px_rgba(52,211,153,0.5)]" />
            AI 级排版 · 浏览器内实时合成
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.08] lg:text-6xl"
          >
            防盗图水印，
            <span className="bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              一眼高级
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            深色工作台、实时左右对比、可调透明度与旋转。为摄影师、设计师与内容创作者准备的轻量防盗图方案。
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <motion.a
              href="#studio"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-12 w-full items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-zinc-950 shadow-lg shadow-black/30 ring-1 ring-white/20 transition-shadow hover:shadow-xl hover:shadow-black/40 sm:w-auto"
            >
              开始制作
            </motion.a>
            <motion.a
              href="#templates"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] px-8 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-colors hover:border-white/[0.15] hover:bg-white/[0.06] sm:w-auto"
            >
              浏览模板
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
