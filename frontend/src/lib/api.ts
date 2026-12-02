// Every call to the backend, and nothing else.
// Restored: this folder was never committed because the root .gitignore's Python "lib/" rule matched it.
import type { ClientInput, Project, RunEvent, RunResult } from "@/lib/types";

export const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, init);
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`;
    try {
      const body = await res.json();
      if (body?.detail) detail = typeof body.detail === "string" ? body.detail : JSON.stringify(body.detail);
    } catch {
      /* not JSON */
    }
    throw new Error(detail);
  }
  return res.json() as Promise<T>;
}

const json = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

/** Reads a server-sent event stream and hands each `data:` payload to onEvent. */
async function streamEvents(path: string, body: unknown, onEvent: (e: RunEvent) => void): Promise<void> {
  const res = await fetch(`${API}${path}`, json(body));
  if (!res.ok || !res.body) {
    let detail = `${res.status} ${res.statusText}`;
    try {
      const b = await res.json();
      if (b?.detail) detail = String(b.detail);
    } catch {
      /* not JSON */
    }
    throw new Error(detail);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let cut: number;
    while ((cut = buffer.indexOf("\n\n")) >= 0) {
      const frame = buffer.slice(0, cut);
      buffer = buffer.slice(cut + 2);
      for (const line of frame.split("\n")) {
        if (line.startsWith("data: ")) onEvent(JSON.parse(line.slice(6)) as RunEvent);
      }
    }
  }
}

export const api = {
  health: () => call<{ status: string }>("/health"),
  projects: () => call<Project[]>("/api/projects"),
  createProject: (name: string, client: string) => call<Project>("/api/projects", json({ name, client })),
  project: (id: string) => call<Project>(`/api/projects/${id}`),
  lastRun: (id: string) => call<RunResult>(`/api/projects/${id}/run`),
  uploadFiles: (id: string, files: File[]) => {
    const form = new FormData();
    for (const f of files) form.append("files", f);
    return call<ClientInput[]>(`/api/projects/${id}/files`, { method: "POST", body: form });
  },
  addText: (id: string, label: string, content: string) => call<ClientInput>(`/api/projects/${id}/text`, json({ label, content })),
  addUrl: (id: string, url: string) => call<ClientInput>(`/api/projects/${id}/url`, json({ url })),
  deleteInput: (id: string, inputId: string) => call<Project>(`/api/projects/${id}/inputs/${inputId}`, { method: "DELETE" }),
  /** Starts a run, or resumes a paused one when `answers` is given (an empty list means "continue without"). */
  runDiscovery: (id: string, onEvent: (e: RunEvent) => void, answers?: { question: string; answer: string }[]) =>
    answers === undefined
      ? streamEvents(`/api/projects/${id}/run`, {}, onEvent)
      : streamEvents(`/api/projects/${id}/run/answers`, { answers }, onEvent),
};

export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
