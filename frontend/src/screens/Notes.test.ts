import { fireEvent, render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";

const navigateMock = vi.fn();
vi.mock("@/lib/navigate", () => ({ useNavigate: () => navigateMock }));

import { saveNote } from "@/lib/notes";

import Notes from "./Notes.svelte";

describe("Notes screen navigation", () => {
  beforeEach(() => {
    window.localStorage.clear();
    navigateMock.mockClear();
  });

  it("[AC-011] navigates to the note screen for the selected note", async () => {
    const saved = saveNote({ title: "Dentist", body: "Thursday at 2pm, bring the referral letter" });

    render(Notes);
    await tick();

    await fireEvent.click(screen.getByText("Dentist"));
    await tick();

    expect(navigateMock).toHaveBeenCalledWith(`note/${saved!.id}`);
  });
});

describe("Notes screen", () => {
  beforeEach(() => {
    window.localStorage.clear();
    navigateMock.mockClear();
  });

  it("[AC-009] shows the empty state with no notes saved yet", async () => {
    render(Notes);
    await tick();

    expect(screen.getByText("No notes yet")).toBeInTheDocument();
    expect(
      screen.getByText("Nothing saved yet. Write the first note and it stays in this browser."),
    ).toBeInTheDocument();
  });

  it("[AC-009] offers the option to create the first note from the empty state", async () => {
    render(Notes);
    await tick();

    const [newNoteButton] = screen.getAllByRole("button", { name: "New note" });
    await fireEvent.click(newNoteButton);
    await tick();

    expect(navigateMock).toHaveBeenCalledWith("note");
  });

  it("[AC-008] lists a saved note by its title", async () => {
    saveNote({ title: "Dentist", body: "Thursday at 2pm, bring the referral letter" });

    render(Notes);
    await tick();

    expect(screen.getByText("Dentist")).toBeInTheDocument();
    expect(screen.getByText("Thursday at 2pm, bring the referral letter")).toBeInTheDocument();
    expect(screen.queryByText("No notes yet")).not.toBeInTheDocument();
  });

  it("[AC-008] lists a saved note by its first line when it has no title", async () => {
    saveNote({ title: "", body: "Buy milk and eggs\nAlso check the fridge filter" });

    render(Notes);
    await tick();

    expect(screen.getByText("Buy milk and eggs")).toBeInTheDocument();
  });

  it("[AC-010] orders notes with the most-recently-edited note first", async () => {
    saveNote({ title: "First", body: "Written first" });
    saveNote({ title: "Second", body: "Written second" });
    saveNote({ title: "Third", body: "Written third" });

    render(Notes);
    await tick();

    const labels = screen.getAllByText(/^(First|Second|Third)$/).map((el) => el.textContent);
    expect(labels).toEqual(["Third", "Second", "First"]);
  });

  it("[AC-010] moves an edited note to the top of the list", async () => {
    const first = saveNote({ title: "First", body: "Written first" });
    saveNote({ title: "Second", body: "Written second" });

    saveNote({ id: first!.id, title: "First", body: "Updated after second" });

    render(Notes);
    await tick();

    const labels = screen.getAllByText(/^(First|Second)$/).map((el) => el.textContent);
    expect(labels).toEqual(["First", "Second"]);
  });
});
