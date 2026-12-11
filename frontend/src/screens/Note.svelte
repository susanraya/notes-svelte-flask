<script>
  import { Button, Icon, Input, Label, Textarea } from "@/lib/ui";
  import { brand } from "@/lib/brand";
  import { useNavigate } from "@/lib/navigate";
  import { location } from "@/lib/router.svelte";
  import { getNote, isBlank, saveNote } from "@/lib/notes";

  const navigate = useNavigate();

  const hairline = `color-mix(in srgb, ${brand.neutralColor} 32%, transparent)`;

  const firstLine = (text) => (text.split("\n").find((line) => line.trim()) || "").trim();

  // "/note/:id" opens an existing note for reading (AC-011); "/note" opens the blank
  // composer. The id comes straight from the path: the router has no param extraction of
  // its own, and this is the only place that needs one.
  const noteId = $derived.by(() => {
    const parts = location.path.split("/").filter(Boolean);
    return parts[0] === "note" && parts.length > 1 ? parts.slice(1).join("/") : undefined;
  });
  const viewedNote = $derived(noteId ? getNote(noteId) : undefined);

  let title = $state("");
  let body = $state("");
  let discarded = $state(false);

  function writeAgain() {
    title = "";
    body = "";
    discarded = false;
  }

  function discard() {
    title = "";
    body = "";
    discarded = true;
  }

  function save(event) {
    if (event) event.preventDefault();
    if (isBlank({ title, body })) {
      discard();
      return;
    }
    saveNote({ title, body });
    navigate("notes");
  }
</script>

<div
  class="min-h-screen w-full"
  style="background-color: {brand.backgroundColor}; color: {brand.primaryColor}; font-family: {brand.fontBody};"
>
  <div class="mx-auto w-full max-w-[640px] px-5 py-5">
    <nav aria-label="Breadcrumb" class="mb-5">
      <button
        type="button"
        onclick={() => navigate("notes")}
        class="inline-flex h-11 items-center gap-1.5 rounded-full px-2.5 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
        style="color: {brand.neutralColor}; --tw-ring-color: {brand.primaryColor};"
      >
        <Icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true" />
        All notes
      </button>
    </nav>

    <header>
      <h1 class="text-[20px] font-semibold leading-tight" style="font-family: {brand.fontHeading};">
        {viewedNote
          ? viewedNote.title.trim() || firstLine(viewedNote.body) || "Untitled note"
          : "New note"}
      </h1>
    </header>

    {#if viewedNote}
      <div class="mt-5 rounded-[12px] border p-5" style="border-color: {hairline};">
        <p class="whitespace-pre-wrap text-[16px] leading-[1.6]">{viewedNote.body}</p>
      </div>
    {:else if discarded}
      <div class="mt-5 rounded-[12px] border p-5" style="border-color: {hairline};">
        <p class="text-[16px] font-medium">Nothing was typed, so nothing was saved</p>
        <p class="mt-1 text-[14px] leading-[1.6]" style="color: {brand.neutralColor};">
          Empty notes are discarded rather than added to your list. Start again whenever a thought
          turns up.
        </p>
        <div class="mt-5 flex flex-wrap gap-2">
          <Button
            type="button"
            onclick={writeAgain}
            class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
            style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
          >
            <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
            Write a new note
          </Button>
          <Button
            type="button"
            onclick={() => navigate("notes")}
            class="inline-flex h-11 items-center rounded-full border bg-transparent px-4 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
            style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
          >
            Back to all notes
          </Button>
        </div>
      </div>
    {:else}
      <form
        onsubmit={save}
        class="mt-5 rounded-[12px] border p-5"
        style="border-color: {hairline};"
      >
        <div>
          <Label for="note-title" class="text-[14px] font-medium">Title (optional)</Label>
          <p
            id="note-title-help"
            class="mt-1 text-[12px] leading-[1.6]"
            style="color: {brand.neutralColor};"
          >
            Leave it blank and the first line of the note becomes its label in the list.
          </p>
          <Input
            id="note-title"
            type="text"
            bind:value={title}
            aria-describedby="note-title-help"
            class="mt-2 h-11 w-full rounded-[12px] border bg-transparent px-4 text-[16px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 motion-reduce:transition-none"
            style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
          />
        </div>

        <div class="mt-5">
          <Label for="note-body" class="text-[14px] font-medium">Note</Label>
          <p
            id="note-body-help"
            class="mt-1 text-[12px] leading-[1.6]"
            style="color: {brand.neutralColor};"
          >
            Plain text only. No formatting, files or images, by design.
          </p>
          <Textarea
            id="note-body"
            rows="12"
            bind:value={body}
            aria-describedby="note-body-help"
            class="mt-2 w-full rounded-[12px] border bg-transparent p-4 text-[16px] leading-[1.6] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 motion-reduce:transition-none"
            style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
          />
        </div>

        <p class="mt-5 text-[12px]" style="color: {brand.neutralColor};">
          Everything stays in this browser on this device.
        </p>

        <div class="mt-5 flex flex-wrap gap-2">
          <Button
            type="submit"
            class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
            style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
          >
            <Icon name="Check" class="h-4 w-4" aria-hidden="true" />
            Save note
          </Button>
          <Button
            type="button"
            onclick={() => navigate("notes")}
            class="inline-flex h-11 items-center rounded-full border bg-transparent px-4 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
            style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
          >
            Cancel
          </Button>
        </div>
      </form>
    {/if}
  </div>
</div>
