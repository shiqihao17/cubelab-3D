import { create } from "zustand";
import { applyMove } from "@/lib/cube/cube-state";
import { invertAlgorithm } from "@/lib/cube/inverse";
import { parseAlgorithm } from "@/lib/cube/parser";
import { generateScramble } from "@/lib/cube/scramble";
import { createSolvedState } from "@/lib/cube/solved";
import type { CubeState, Move } from "@/lib/cube/types";

type Toast = {
  id: number;
  message: string;
  tone: "success" | "error" | "info";
};

type CubeStore = {
  algorithmText: string;
  moves: Move[];
  parseError: string;
  cubeState: CubeState;
  currentIndex: number;
  speed: number;
  isPlaying: boolean;
  isAnimating: boolean;
  activeMove?: Move;
  toast?: Toast;
  setAlgorithmText: (text: string) => void;
  setSpeed: (speed: number) => void;
  setPlaying: (playing: boolean) => void;
  setAnimating: (animating: boolean) => void;
  setActiveMove: (move?: Move) => void;
  commitMove: (move: Move, nextIndex: number) => void;
  jumpTo: (index: number) => void;
  resetSolved: () => void;
  loadScramble: () => void;
  loadInverse: () => void;
  executeInverseFromCurrent: () => void;
  notify: (message: string, tone?: Toast["tone"]) => void;
  clearToast: () => void;
};

function stateAt(moves: Move[], index: number): CubeState {
  let state = createSolvedState();
  for (let i = 0; i < index; i += 1) {
    state = applyMove(state, moves[i]);
  }
  return state;
}

export const useCubeStore = create<CubeStore>((set, get) => ({
  algorithmText: "R U R' U'",
  moves: parseAlgorithm("R U R' U'"),
  parseError: "",
  cubeState: createSolvedState(),
  currentIndex: 0,
  speed: 1,
  isPlaying: false,
  isAnimating: false,
  activeMove: undefined,
  toast: undefined,

  setAlgorithmText: (text) => {
    try {
      const moves = parseAlgorithm(text);
      set({
        algorithmText: text,
        moves,
        parseError: "",
        currentIndex: 0,
        cubeState: createSolvedState(),
        isPlaying: false,
        activeMove: undefined
      });
    } catch (error) {
      set({
        algorithmText: text,
        parseError: error instanceof Error ? error.message : "公式格式错误",
        isPlaying: false
      });
    }
  },
  setSpeed: (speed) => set({ speed }),
  setPlaying: (playing) => set({ isPlaying: playing }),
  setAnimating: (animating) => set({ isAnimating: animating }),
  setActiveMove: (move) => set({ activeMove: move }),
  commitMove: (move, nextIndex) => {
    set((state) => ({
      cubeState: applyMove(state.cubeState, move),
      currentIndex: nextIndex,
      activeMove: undefined,
      isAnimating: false
    }));
  },
  jumpTo: (index) => {
    const { moves, isAnimating } = get();
    if (isAnimating) return;
    const bounded = Math.max(0, Math.min(index, moves.length));
    set({
      cubeState: stateAt(moves, bounded),
      currentIndex: bounded,
      isPlaying: false,
      activeMove: undefined
    });
  },
  resetSolved: () => {
    set({
      cubeState: createSolvedState(),
      currentIndex: 0,
      isPlaying: false,
      activeMove: undefined
    });
    get().notify("已重置为 solved 状态", "success");
  },
  loadScramble: () => {
    const text = generateScramble();
    get().setAlgorithmText(text);
    get().notify("已生成随机打乱公式", "success");
  },
  loadInverse: () => {
    const { algorithmText, parseError } = get();
    if (parseError) {
      get().notify("公式格式错误，暂时无法生成逆公式", "error");
      return;
    }
    get().setAlgorithmText(invertAlgorithm(algorithmText));
    get().notify("已载入逆公式", "success");
  },
  executeInverseFromCurrent: () => {
    const { moves, currentIndex, parseError } = get();
    if (parseError) {
      get().notify("公式格式错误，暂时无法执行逆公式", "error");
      return;
    }
    const alreadyExecuted = moves.slice(0, currentIndex);
    const inverseText = alreadyExecuted
      .slice()
      .reverse()
      .map((move) => (move.suffix === "2" ? `${move.base}2` : move.suffix === "'" ? move.base : `${move.base}'`))
      .join(" ");
    const inverseMoves = parseAlgorithm(inverseText);
    set({
      algorithmText: inverseText,
      moves: inverseMoves,
      parseError: "",
      currentIndex: 0,
      isPlaying: true,
      activeMove: undefined
    });
    get().notify("开始执行逆公式复原", "success");
  },
  notify: (message, tone = "info") => set({ toast: { id: Date.now(), message, tone } }),
  clearToast: () => set({ toast: undefined })
}));
