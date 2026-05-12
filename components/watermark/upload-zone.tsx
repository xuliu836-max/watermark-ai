"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  onFile: (file: File) => void;
  hasImage: boolean;
};

export function UploadZone({ onFile, hasImage }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const file = files?.[0];
      if (!file || !file.type.startsWith("image/")) return;
      onFile(file);
    },
    [onFile],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-1 ring-1 ring-white/[0.04] backdrop-blur-sm"
    >
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setDragActive(false);
          }
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`relative flex min-h-[160px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 transition-colors sm:min-h-[180px] ${
          dragActive
            ? "border-white/25 bg-white/[0.06]"
            : "border-white/[0.1] bg-zinc-950/30 hover:border-white/[0.18] hover:bg-zinc-900/50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/10">
          <svg
            className="h-6 w-6 text-zinc-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <p className="text-center text-sm font-medium text-zinc-200">
          {hasImage ? "点击或拖拽替换图片" : "拖拽图片到此处，或点击上传"}
        </p>
        <p className="mt-1 text-center text-xs text-zinc-500">
          支持 JPG、PNG、WebP、GIF · 本地处理，不上传服务器
        </p>
      </div>
    </motion.div>
  );
}
