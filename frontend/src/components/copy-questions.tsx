"use client";

import { useState } from "react";
import type { Gap } from "@/lib/types";

/** Client-ready text: the questions only. Internal notes (why it matters, sources) are deliberately left out. */
export function questionsMessage(gaps: Gap[]): string {
  return [
    "Hi,",
    "",
    `Before we put the proposal together, could you help us with ${gaps.length === 1 ? "this question" : "these questions"}?`,
    "",
    ...gaps.map((g, i) => `${i + 1}. ${g.question}`),
    "",
    "Short answers are fine, and \"not sure yet\" is fine too.",
    "",
    "Thank you",
  ].join("\n");
}

export default function CopyQuestions({ gaps }: { gaps: Gap[] }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  if (!gaps.length) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(questionsMessage(gaps));
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={copy}
        className="rounded-xl border border-line px-4 py-2 text-sm font-medium transition hover:border-ink"
      >
        {state === "copied" ? "Copied ✓" : state === "failed" ? "Could not copy" : "Copy questions for client"}
      </button>
      <details className="mt-2 text-xs text-muted">
        <summary className="cursor-pointer">Preview what will be copied</summary>
        <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-line p-3 font-sans text-sm select-all">
          {questionsMessage(gaps)}
        </pre>
      </details>
    </div>
  );
}
