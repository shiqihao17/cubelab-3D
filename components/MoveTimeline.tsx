"use client";

import { useCubeStore } from "@/store/cube-store";

export function MoveTimeline() {
  const moves = useCubeStore((state) => state.moves);
  const currentIndex = useCubeStore((state) => state.currentIndex);
  const isAnimating = useCubeStore((state) => state.isAnimating);
  const jumpTo = useCubeStore((state) => state.jumpTo);

  return (
    <section className="mb-2 rounded-lg border border-black/10 bg-white/75 p-3 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.06]">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">公式时间轴</h2>
        <span className="text-xs text-stone-500 dark:text-stone-400">点击步骤可跳转到对应状态</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {moves.length ? (
          moves.map((move, index) => {
            const isDone = index < currentIndex;
            const isCurrent = index === currentIndex;
            return (
              <button
                key={`${move.notation}-${index}`}
                disabled={isAnimating}
                onClick={() => jumpTo(index)}
                className={[
                  "flex h-12 min-w-14 flex-col items-center justify-center rounded-md border text-sm transition disabled:opacity-50",
                  isCurrent
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : isDone
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-black/10 bg-white/70 hover:bg-black/5 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                ].join(" ")}
              >
                <span className="text-[10px] opacity-70">{index + 1}</span>
                <span className="font-semibold">{move.notation}</span>
              </button>
            );
          })
        ) : (
          <div className="py-3 text-sm text-stone-500">输入公式后会在这里生成步骤列表。</div>
        )}
      </div>
    </section>
  );
}
