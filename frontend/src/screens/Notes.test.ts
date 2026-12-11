import { fireEvent, render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";

const navigateMock = vi.fn();
vi.mock("@/lib/navigate", () => ({ useNavigate: () => navigateMock }));

import { saveNote } from "@/lib/notes";

import Notes from "./Notes.svelte";

describe("Notes screen", () => {
  beforeEach(() => {
    window.localStorage.clear();
    navigateMock.mockClear();
  });

  it("[AC-001] shows the empty state with no notes saved yet", async () => {
    render(Notes);
    await tick();

    expect(screen.getByText("No notes yet")).toBeInTheDocument();
    expect(
      screen.getByText("Nothing saved yet. Write the first note and it stays in this browser."),
    ).toBeInTheDocument();
  });

  it("[AC-001] lists a saved note", async () => {
    saveNote({ title: "Dentist", body: "Thursday at 2pm, bring the referral letter" });

    render(Notes);
    await tick();

    expect(screen.getByText("Dentist")).toBeInTheDocument();
    expect(screen.getByText("Thursday at 2pm, bring the referral letter")).toBeInTheDocument();
    expect(screen.queryByText("No notes yet")).not.toBeInTheDocument();
  });

  it("[AC-001] offers the option to start a new note", async () => {
    render(Notes);
    await tick();

    const [newNoteButton] = screen.getAllByRole("button", { name: "New note" });
    await fireEvent.click(newNoteButton);
    await tick();

    expect(navigateMock).toHaveBeenCalledWith("note");
  });
});
