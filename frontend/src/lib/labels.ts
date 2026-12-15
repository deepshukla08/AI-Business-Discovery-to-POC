// The colour vocabulary, in one file so a `pain` is the same rose everywhere.
// Restored: this folder was never committed because the root .gitignore's Python "lib/" rule matched it.
import type { ChangeKind, FindingType, GapKind } from "@/lib/types";

export const CHIP = "rounded px-1.5 py-0.5 text-[10px]";
export const NEUTRAL_CHIP = "bg-accent-soft text-muted";

export const FINDING_ORDER: FindingType[] = ["pain", "requirement", "constraint", "question", "fact"];

export const FINDING_STYLE: Record<FindingType, string> = {
  pain: "bg-rose-500/15 text-rose-600 dark:text-rose-300",
  requirement: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  constraint: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  question: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  fact: "bg-accent-soft text-muted",
};

export const GAP_STYLE: Record<GapKind, { label: string; chip: string }> = {
  unanswered: { label: "never answered", chip: "bg-violet-500/15 text-violet-700 dark:text-violet-300" },
  contradiction: { label: "contradiction", chip: "bg-rose-500/15 text-rose-600 dark:text-rose-300" },
  never_discussed: { label: "never discussed", chip: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
};

export const CHANGE_STYLE: Record<ChangeKind, string> = {
  removed: "bg-rose-500/15 text-rose-600 dark:text-rose-300",
  automated: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  simplified: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  new: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  unchanged: "bg-accent-soft text-muted",
};

export const PRIORITY_STYLE: Record<string, string> = {
  must: "bg-ink text-bg",
  should: "bg-accent-soft text-ink",
  later: "bg-accent-soft text-muted",
};
