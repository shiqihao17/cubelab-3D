"use client";

import { Github } from "lucide-react";
import { BeginnerGuide } from "@/components/BeginnerGuide";
import { ControlPanel } from "@/components/ControlPanel";
import { CubeScene } from "@/components/CubeScene";
import { MoveTimeline } from "@/components/MoveTimeline";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink transition-colors dark:bg-night dark:text-stone-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4 dark:border-white/10">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal sm:text-3xl">CubeLab 3D</h1>
            <p className="text-sm text-stone-600 dark:text-stone-300">魔方实验室 · 公式动画与学习工作台</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-700 dark:text-emerald-300">
              初学者模式
            </span>
            <ThemeToggle />
            <button className="inline-flex h-10 items-center gap-2 rounded-md border border-black/10 px-3 text-sm transition hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10">
              <Github size={17} />
              GitHub
            </button>
          </div>
        </header>

        <section className="grid flex-1 grid-cols-1 gap-4 py-4 lg:grid-cols-[minmax(0,1.45fr)_420px]">
          <div className="min-h-[420px] overflow-hidden rounded-lg border border-black/10 bg-gradient-to-br from-white via-stone-100 to-emerald-50 shadow-soft dark:border-white/10 dark:from-[#171b22] dark:via-[#12151b] dark:to-[#102018]">
            <CubeScene />
          </div>
          <aside className="grid gap-4">
            <ControlPanel />
            <BeginnerGuide />
          </aside>
        </section>

        <MoveTimeline />
      </div>
    </main>
  );
}
