"use client";

import { AlertCircle } from "lucide-react";
import { useCubeStore } from "@/store/cube-store";

export function AlgorithmInput() {
  const algorithmText = useCubeStore((state) => state.algorithmText);
  const parseError = useCubeStore((state) => state.parseError);
  const setAlgorithmText = useCubeStore((state) => state.setAlgorithmText);

  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-stone-700 dark:text-stone-200">公式输入</span>
      <textarea
        value={algorithmText}
        onChange={(event) => setAlgorithmText(event.target.value)}
        spellCheck={false}
        className="min-h-24 resize-none rounded-md border border-black/10 bg-white px-3 py-3 text-base outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 dark:border-white/10 dark:bg-white/5"
        placeholder="例如：R U R' U'"
      />
      {parseError ? (
        <span className="inline-flex items-center gap-2 rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300">
          <AlertCircle size={16} />
          {parseError}
        </span>
      ) : (
        <span className="text-xs text-stone-500 dark:text-stone-400">
          支持 U D L R F B、逆时针符号 &apos;、180 度符号 2，可无空格输入。
        </span>
      )}
    </label>
  );
}
