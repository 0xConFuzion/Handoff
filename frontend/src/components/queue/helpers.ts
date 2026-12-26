import type { Step, StepModelOverride } from '../../types/api';

export type UploadEntry = { name: string; content: string; title: string; tasks: number | null; error: string };
export type UploadDialog = {
  entries: UploadEntry[];
  asSteps: boolean;
  enabled: boolean;
  importerId: string;
  saving: boolean;
};
export type NewDialog = { filename: string; content: string; saving: boolean };
export type FileDialog = {
  mode: 'preview' | 'edit';
  filename: string;
  content: string;
  loading: boolean;
  saving: boolean;
  error: string;
};
export type EditDialog = {
  filename: string;
  content: string;
  originalContent: string;
  loading: boolean;
  saving: boolean;
  error: string;
  mode: 'single' | 'steps';
  stepsImporter: string;
  parser: string;
  enabled: boolean;
  model: string;
  modelEngine: string;
  rawModel: string;
  parsedSteps: Step[];
  stepInputs: Record<string, string>;
  savedStepModels: Record<string, StepModelOverride>;
  reparsing: boolean;
  parseError: string;
  droppedOverrides: string[];
  stepDraft: {
    type: 'prompt' | 'backup' | 'agent' | 'command';
    title: string;
    body: string;
    placement: string;
    engine: string;
    model: string;
    command: string;
    timeout: string;
  };
};
export type ImportTaskRow = {
  index: number;
  title: string;
  kind: string;
  completed: boolean;
  start_line: number;
  end_line: number;
  section?: string;
  excerpt?: string;
};
export type ImportPreview = {
  source?: { name?: string; hash?: string; bytes?: number; lines?: number };
  mode?: string;
  preview_hash?: string;
  tasks?: ImportTaskRow[];
  completed?: number;
  warnings?: string[];
};
export type ImportDialog = {
  importerId: string;
  content: string;
  sourceName: string;
  mode: string;
  url: string;
  loading: boolean;
  fetching: boolean;
  saving: boolean;
  error: string;
  preview: ImportPreview | null;
  selected: number[];
  includeCompleted: boolean;
  enabled: boolean;
  addMode: 'files' | 'substeps';
};

export const NEW_HANDOFF_TEMPLATE = `# New handoff

## Context

What has already happened?

## Goal

What should the next agent accomplish?

## Constraints

- Keep changes focused.
- Leave a short summary when done.
`;

export function handoffTitle(content: string): string {
  for (const line of content.split('\n', 200)) {
    const text = line.trim().replace(/^#+\s*/, '');
    if (text) return text.slice(0, 120);
  }
  return 'Untitled handoff';
}

export function importKindLabel(kind: string): string {
  if (kind === 'checkbox') return 'Checkbox';
  if (kind === 'numbered') return 'Numbered';
  if (kind === 'heading' || kind === 'sections') return 'Section';
  if (kind === 'document') return 'Document';
  return kind || 'Task';
}

export type StepBlock = { step: Step; start: number; end: number };

export function markdownLineState(content: string): { lines: string[]; trailingNewline: boolean } {
  const normalized = content.replace(/\r\n?/g, '\n');
  const trailingNewline = normalized.endsWith('\n');
  const lines = normalized.split('\n');
  if (trailingNewline) lines.pop();
  return { lines, trailingNewline };
}

export function joinMarkdownLines(lines: string[], trailingNewline: boolean): string {
  if (!lines.length) return '';
  return lines.join('\n') + (trailingNewline ? '\n' : '');
}

export function markdownProtectedLines(lines: string[]): Set<number> {
  const protectedLines = new Set<number>();
  let index = 0;
  if (lines.length && /^(---|\.\.\.)[ \t]*$/.test(lines[0])) {
    for (let candidate = 1; candidate < lines.length; candidate += 1) {
      if (/^(---|\.\.\.)[ \t]*$/.test(lines[candidate])) {
        for (let i = 0; i <= candidate; i += 1) protectedLines.add(i);
        index = candidate + 1;
        break;
      }
    }
  }
  let fence = '';
  let fenceLength = 0;
  while (index < lines.length) {
    const line = lines[index];
    const match = /^[ \t]{0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      protectedLines.add(index);
      if (
        match &&
        match[1][0] === fence &&
        match[1].length >= fenceLength &&
        !match[2].trim()
      ) {
        fence = '';
        fenceLength = 0;
      }
      index += 1;
      continue;
    }
    if (match) {
      fence = match[1][0];
      fenceLength = match[1].length;
      protectedLines.add(index);
    }
    index += 1;
  }
  return protectedLines;
}

export function headingLevelAt(lines: string[], index: number, protectedLines: Set<number>): number {
  if (index < 0 || index >= lines.length || protectedLines.has(index)) return 0;
  const match = /^(#{1,6})[ \t]+\S/.exec(lines[index]);
  return match ? match[1].length : 0;
}
