import { clockwiseRuleZh } from "@/lib/cube/notation";

const items = [
  ["U", "Up，顶层"],
  ["D", "Down，底层"],
  ["L", "Left，左层"],
  ["R", "Right，右层"],
  ["F", "Front，前层"],
  ["B", "Back，后层"]
];

export function BeginnerGuide() {
  return (
    <section className="rounded-lg border border-black/10 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.06]">
      <h2 className="text-base font-semibold">初学者提示</h2>
      <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300">{clockwiseRuleZh}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {items.map(([symbol, meaning]) => (
          <div key={symbol} className="rounded-md border border-black/10 px-3 py-2 dark:border-white/10">
            <span className="mr-2 font-semibold">{symbol}</span>
            <span className="text-sm text-stone-600 dark:text-stone-300">{meaning}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
