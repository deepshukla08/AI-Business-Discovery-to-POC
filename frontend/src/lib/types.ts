// Every shape the UI uses. Mirrors backend/app/schemas (project.py, discovery.py).
// Restored: this folder was never committed because the root .gitignore's Python "lib/" rule matched it.

export type InputKind = "transcript" | "whatsapp" | "document" | "screenshot" | "website" | "notes";

export type ClientInput = {
  id: string;
  kind: InputKind;
  source: "file" | "paste" | "url";
  label: string;
  size: number;
  added_at: string;
  stored_as?: string | null;
  url?: string | null;
};

export type Project = {
  id: string;
  name: string;
  client: string;
  created_at: string;
  status: string;
  inputs: ClientInput[];
};

export type Chunk = {
  id: string;
  source_id: string;
  locator: string;
  speaker?: string | null;
  text: string;
  media?: string | null;
};

export type FindingType = "fact" | "pain" | "requirement" | "constraint" | "question";

export type Finding = { type: FindingType; text: string; cites: string[]; source_id: string };

export type Insight = { type: FindingType; text: string; cites: string[]; sources: string[] };

export type Cited = { text: string; cites: string[] };

export type Brief = {
  goal: Cited;
  current_process: Cited[];
  pain_points: Cited[];
  requirements: Cited[];
  constraints: Cited[];
  stated_wants: Cited[];
};

export type Answer = { question: string; answer: string };

export type ChangeKind = "removed" | "automated" | "simplified" | "new" | "unchanged";

export type ProposedStep = { step: string; change: ChangeKind; why: string; cites: string[] };

export type Redesign = { summary: string; to_be: ProposedStep[]; wins: Cited[]; not_solved: Cited[] };

export type Role = { name: string; does: string };
export type Feature = { name: string; solves: string; priority: "must" | "should" | "later" };
export type Screen = { name: string; role: string; purpose: string; elements: string[] };

export type Outline = {
  app_name: string;
  one_liner: string;
  roles: Role[];
  features: Feature[];
  screens: Screen[];
  flow: string[];
};

export type GapKind = "unanswered" | "contradiction" | "never_discussed";

export type Gap = { kind: GapKind; question: string; why_it_matters: string; cites: string[] };

export type RunResult = {
  chunks: Chunk[];
  findings: Finding[];
  insights: Insight[];
  brief: Brief | null;
  gaps: Gap[];
  answers?: Answer[];
  redesign: Redesign | null;
  outline: Outline | null;
  prototype: boolean;
  prototype_faults: string[];
  awaiting?: boolean;
};

// Server-sent events from POST /run. Each event carries different fields; see backend/app/api/run.py.
export interface RunEvent extends Omit<RunResult, "answers"> {
  event: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}
