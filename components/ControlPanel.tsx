"use client";

import { Copy, Download, RotateCw, Shuffle, Undo2, Wand2 } from "lucide-react";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { AlgorithmInput } from "@/components/AlgorithmInput";
import { PlaybackControls } from "@/components/PlaybackControls";
import { invertAlgorithm } from "@/lib/cube/inverse";
import { explainMove } from "@/lib/cube/notation";
import { useCubeStore } from "@/store/cube-store";

function ToolButton({
  icon,
  label,
  onClick,
  disabled = false
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-black/10 bg-white/70 px-3 text-sm transition hover:bg-black/5 disabled:opacity-45 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
      disabled={disabled}
      onClick={onClick}
    >
      {icon}
      {label}
    </button>
  );
}

export function ControlPanel() {
  const algorithmText = useCubeStore((state) => state.algorithmText);
  const parseError = useCubeStore((state) => state.parseError);
  const moves = useCubeStore((state) => state.moves);
  const currentIndex = useCubeStore((state) => state.currentIndex);
  const activeMove = useCubeStore((state) => state.activeMove);
  const toast = useCubeStore((state) => state.toast);
  const clearToast = useCubeStore((state) => state.clearToast);
  const notify = useCubeStore((state) => state.notify);
  const resetSolved = useCubeStore((state) => state.resetSolved);
  const loadScramble = useCubeStore((state) => state.loadScramble);
  const loadInverse = useCubeStore((state) => state.loadInverse);
  const executeInverseFromCurrent = useCubeStore((state) => state.executeInverseFromCurrent);

  const inverse = parseError ? "" : invertAlgorithm(algorithmText);
  const currentMove = activeMove ?? moves[currentIndex];

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(clearToast, 2200);
    return () => window.clearTimeout(timer);
  }, [clearToast, toast]);

  async function copyInverse() {
    if (!inverse) {
      notify("公式格式错误，暂时无法复制逆公式", "error");
      return;
    }
    await navigator.clipboard.writeText(inverse);
    notify("已复制逆公式", "success");
  }

  return (
    <section className="relative rounded-lg border border-black/10 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.06]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">控制面板</h2>
          <p className="text-sm text-stone-600 dark:text-stone-300">
            {currentIndex}/{moves.length} 步
          </p>
        </div>
        <span className="rounded-md bg-black px-3 py-1 text-sm font-semibold text-white dark:bg-white dark:text-black">
          {currentMove?.notation ?? "Ready"}
        </span>
      </div>

      <div className="grid gap-5">
        <AlgorithmInput />
        <PlaybackControls />

        <div className="rounded-md border border-black/10 bg-stone-50 p-3 dark:border-white/10 dark:bg-black/20">
          <div className="text-xs uppercase text-stone-500 dark:text-stone-400">当前说明</div>
          <p className="mt-1 text-sm font-medium">{explainMove(currentMove)}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <ToolButton icon={<Wand2 size={16} />} label="生成逆公式" onClick={loadInverse} />
          <ToolButton icon={<Copy size={16} />} label="复制逆公式" onClick={copyInverse} />
          <ToolButton icon={<RotateCw size={16} />} label="执行逆公式复原" onClick={executeInverseFromCurrent} />
          <ToolButton icon={<Shuffle size={16} />} label="随机打乱" onClick={loadScramble} />
          <ToolButton icon={<Undo2 size={16} />} label="重置 solved" onClick={resetSolved} />
          <ToolButton
            icon={<Download size={16} />}
            label="导出 PNG"
            onClick={() => window.dispatchEvent(new Event("cubelab:export-png"))}
          />
        </div>

        <button
          className="rounded-md border border-dashed border-black/20 px-3 py-3 text-sm text-stone-500 dark:border-white/20 dark:text-stone-400"
          onClick={() => notify("GIF 导出接口已预留，第二阶段接入帧捕获与编码。", "info")}
        >
          导出 GIF / 视频 · TODO 架构已预留
        </button>
      </div>

      {toast ? (
        <div
          className={[
            "absolute right-4 top-4 rounded-md px-3 py-2 text-sm shadow-soft",
            toast.tone === "error"
              ? "bg-red-600 text-white"
              : toast.tone === "success"
                ? "bg-emerald-600 text-white"
                : "bg-stone-900 text-white"
          ].join(" ")}
        >
          {toast.message}
        </div>
      ) : null}
    </section>
  );
}
