import { beforeEach, describe, expect, it } from "vitest";

import { deleteNote, getNote, isBlank, listNotes, saveNote } from "./notes";

describe("notes storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("[AC-001] saves a plain-text note and lists it", () => {
    const saved = saveNote({ title: "Shopping", body: "Milk\nEggs" });

    expect(saved).not.toBeNull();
    expect(saved?.title).toBe("Shopping");
    expect(saved?.body).toBe("Milk\nEggs");

    const notes = listNotes();
    expect(notes).toHaveLength(1);
    expect(notes[0].id).toBe(saved?.id);
  });

  it("[AC-001] saved notes appear most recently updated first", () => {
    const first = saveNote({ title: "First", body: "One" });
    const second = saveNote({ title: "Second", body: "Two" });

    saveNote({ id: first?.id, title: "First", body: "One, edited" });

    const notes = listNotes();
    expect(notes[0].id).toBe(first?.id);
    expect(notes[0].body).toBe("One, edited");
    expect(notes[1].id).toBe(second?.id);
  });

  it("[AC-003] does not create an entry for an empty note", () => {
    const saved = saveNote({ title: "", body: "" });

    expect(saved).toBeNull();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] treats whitespace-only text as empty", () => {
    const saved = saveNote({ title: "   ", body: "  \n  " });

    expect(saved).toBeNull();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] isBlank reports an empty title and body as blank", () => {
    expect(isBlank({ title: "", body: "" })).toBe(true);
    expect(isBlank({ title: "", body: "something" })).toBe(false);
    expect(isBlank({ title: "something", body: "" })).toBe(false);
  });

  it("looks up a saved note by id and deletes it", () => {
    const saved = saveNote({ title: "Note", body: "Body" });
    expect(getNote(saved!.id)?.body).toBe("Body");

    deleteNote(saved!.id);
    expect(getNote(saved!.id)).toBeUndefined();
    expect(listNotes()).toHaveLength(0);
  });
});
