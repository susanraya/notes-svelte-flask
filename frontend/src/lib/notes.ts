/**
 * Local, on-device storage for plain-text notes (US-001). There is no backend endpoint
 * for notes: everything here reads and writes `window.localStorage`, so a note never
 * leaves the browser it was written in.
 */

export interface Note {
  id: string;
  title: string;
  body: string;
  created_at: string;
  updated_at: string;
}

export interface NoteInput {
  id?: string;
  title: string;
  body: string;
}

const STORAGE_KEY = "notes.v1";

function hasStorage(): boolean {
  return typeof window !== "undefined" && !!window.localStorage;
}

function readAll(): Note[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Note[]) : [];
  } catch {
    return [];
  }
}

function writeAll(notes: Note[]): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Storage unavailable (private mode, quota): the note just won't persist.
  }
}

// Guarantees each save gets a strictly later timestamp than the one before it, even when
// two saves land in the same millisecond (as they can in a fast test run): otherwise two
// notes saved back-to-back could tie and sort unpredictably.
let lastTimestampMs = 0;

function nextTimestamp(): string {
  const now = Date.now();
  lastTimestampMs = now > lastTimestampMs ? now : lastTimestampMs + 1;
  return new Date(lastTimestampMs).toISOString();
}

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "n-" + Math.random().toString(36).slice(2, 10);
}

/** A note with no title and no body: nothing was typed into it. */
export function isBlank(input: { title: string; body: string }): boolean {
  return !input.title.trim() && !input.body.trim();
}

/** Every saved note, most recently updated first. */
export function listNotes(): Note[] {
  return readAll().sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
  );
}

export function getNote(id: string): Note | undefined {
  return readAll().find((note) => note.id === id);
}

/**
 * Save a plain-text note. An empty note (no title and no body) is never persisted: it is
 * discarded and `null` is returned (AC-003). Otherwise the note is created, or updated
 * when `input.id` names an existing note, and the saved note is returned (AC-001).
 */
export function saveNote(input: NoteInput): Note | null {
  if (isBlank(input)) return null;

  const notes = readAll();
  const now = nextTimestamp();

  if (input.id) {
    const index = notes.findIndex((note) => note.id === input.id);
    if (index >= 0) {
      const updated: Note = {
        ...notes[index],
        title: input.title,
        body: input.body,
        updated_at: now,
      };
      notes[index] = updated;
      writeAll(notes);
      return updated;
    }
  }

  const created: Note = {
    id: newId(),
    title: input.title,
    body: input.body,
    created_at: now,
    updated_at: now,
  };
  writeAll([created, ...notes]);
  return created;
}

export function deleteNote(id: string): void {
  writeAll(readAll().filter((note) => note.id !== id));
}
