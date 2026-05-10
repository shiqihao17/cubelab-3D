"use client";

import { Pause, Play, RotateCcw, SkipBack, SkipForward, StepBack, StepForward } from "lucide-react";
import { useCubeStore } from "@/store/cube-store";

const speeds = [0.25, 0.5, 1, 2, 4];

export function startNextMove() {
  const state = useCubeStore.getState();
  if (state.isAnimating || state.currentIndex >= state.moves.length || state.parseError) return;
  state.setActiveMove(state.moves[state.currentIndex]);
  state.setAnimating(true);
}

export function PlaybackControls() {
  const isPlaying = useCubeStore((state) => state.isPlaying);
  const isAnimating = useCubeStore((state) => state.isAnimating);
  const currentIndex = useCubeStore((state) => state.currentIndex);
  const moves = useCubeStore((state) => state.moves);
  const speed = useCubeStore((state) => state.speed);
  const setPlaying = useCubeStore((state) => state.setPlaying);
  const setSpeed = useCubeStore((state) => state.setSpeed);
  const jumpTo = useCubeStore((state) => state.jumpTo);

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-emerald-600 text-white transition hover:bg-emerald-500 disabled:opacity-45"
          disabled={isAnimating || currentIndex >= moves.length}
          onClick={() => setPlaying(!isPlaying)}
          title={isPlaying ? "暂停" : "播放"}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button className="icon-btn" disabled={isAnimating} onClick={() => jumpTo(0)} title="回到开头">
          <SkipBack size={18} />
        </button>
        <button className="icon-btn" disabled={isAnimating} onClick={() => jumpTo(currentIndex - 1)} title="上一步">
          <StepBack size={18} />
        </button>
        <button className="icon-btn" disabled={isAnimating} onClick={startNextMove} title="下一步">
          <StepForward size={18} />
        </button>
        <button className="icon-btn" disabled={isAnimating} onClick={() => jumpTo(moves.length)} title="跳到结尾">
          <SkipForward size={18} />
        </button>
        <button
          className="icon-btn ml-auto"
          onClick={() => window.dispatchEvent(new Event("cubelab:reset-camera"))}
          title="重置视角"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      <div className="grid gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-stone-600 dark:text-stone-300">速度</span>
          <span className="font-medium">{speed}x</span>
        </div>
        <input
          className="range w-full"
          type="range"
          min={0}
          max={speeds.length - 1}
          step={1}
          value={speeds.indexOf(speed)}
          onChange={(event) => setSpeed(speeds[Number(event.target.value)])}
        />
      </div>
    </div>
  );
}
