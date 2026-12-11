import { fireEvent, render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";

const navigateMock = vi.fn();
vi.mock("@/lib/navigate", () => ({ useNavigate: () => navigateMock }));

import { go } from "@/lib/router.svelte";
import { listNotes, saveNote } from "@/lib/notes";

import Note from "./Note.svelte";

describe("Note screen", () => {
  beforeEach(() => {
    window.localStorage.clear();
    navigateMock.mockClear();
    go("/note", true);
  });

  it("[AC-011] displays the full plain-text content of the selected note for reading", async () => {
    const saved = saveNote({
      title: "Dentist",
      body: "Thursday at 2pm, bring the referral letter",
    });
    go(`/note/${saved!.id}`, true);

    render(Note);
    await tick();

    expect(screen.getByText("Dentist")).toBeInTheDocument();
    expect(
      screen.getByText("Thursday at 2pm, bring the referral letter"),
    ).toBeInTheDocument();
    expect(screen.queryByLabelText("Note")).not.toBeInTheDocument();
  });

  it("[AC-011] displays the full plain-text content, with its first line as the heading, when the note has no title", async () => {
    const saved = saveNote({
      title: "",
      body: "Buy milk and eggs\nAlso check the fridge filter",
    });
    go(`/note/${saved!.id}`, true);

    const { container } = render(Note);
    await tick();

    expect(screen.getByRole("heading", { name: "Buy milk and eggs" })).toBeInTheDocument();
    expect(container.textContent).toContain("Buy milk and eggs");
    expect(container.textContent).toContain("Also check the fridge filter");
  });

  it("[AC-002] offers only a title and a plain-text body, no rich formatting, attachment or image options", async () => {
    render(Note);
    await tick();

    expect(screen.getByLabelText("Title (optional)")).toBeInTheDocument();
    expect(screen.getByLabelText("Note")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /bold|italic|attach|image|file/i }),
    ).not.toBeInTheDocument();
  });

  it("[AC-001] saves a plain-text note typed into the body and returns to the notes list", async () => {
    render(Note);
    await tick();

    const body = screen.getByLabelText("Note");
    await fireEvent.input(body, { target: { value: "Pick up dry cleaning" } });
    await fireEvent.click(screen.getByRole("button", { name: "Save note" }));
    await tick();

    expect(navigateMock).toHaveBeenCalledWith("notes");
    const notes = listNotes();
    expect(notes).toHaveLength(1);
    expect(notes[0].body).toBe("Pick up dry cleaning");
  });

  it("[AC-003] discards the note and creates no entry when saved with nothing typed", async () => {
    render(Note);
    await tick();

    await fireEvent.click(screen.getByRole("button", { name: "Save note" }));
    await tick();

    expect(screen.getByText("Nothing was typed, so nothing was saved")).toBeInTheDocument();
    expect(navigateMock).not.toHaveBeenCalled();
    expect(listNotes()).toHaveLength(0);
  });

  it("[AC-003] creates no entry when the empty note is left instead of saved", async () => {
    render(Note);
    await tick();

    await fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await tick();

    expect(navigateMock).toHaveBeenCalledWith("notes");
    expect(listNotes()).toHaveLength(0);
  });
});
