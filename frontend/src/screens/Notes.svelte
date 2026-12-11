<script>
  import { Button, Empty, Icon } from "@/lib/ui";
  import { brand } from "@/lib/brand";
  import { useNavigate } from "@/lib/navigate";
  import { listNotes } from "@/lib/notes";

  const navigate = useNavigate();

  const hairline = `color-mix(in srgb, ${brand.neutralColor} 32%, transparent)`;

  const firstLine = (body) => (body.split("\n").find((line) => line.trim()) || "").trim();

  const labelOf = (note) =>
    note.title.trim() ? note.title.trim() : firstLine(note.body) || "Untitled note";

  const previewOf = (note) => {
    const rest = note.title.trim() ? note.body : note.body.split("\n").slice(1).join("\n");
    const text = rest.trim();
    if (!text) return "No other text in this note";
    return text.length > 92 ? text.slice(0, 92).trimEnd() + "..." : text;
  };

  let notes = $state(listNotes());
</script>

<div
  class="min-h-screen w-full"
  style="background-color: {brand.backgroundColor}; color: {brand.primaryColor}; font-family: {brand.fontBody};"
>
  <div class="mx-auto w-full max-w-[640px] px-5 py-5">
    <header class="flex flex-wrap items-start justify-between gap-5">
      <div>
        <h1
          class="text-[20px] font-semibold leading-tight"
          style="font-family: {brand.fontHeading};"
        >
          Notes
        </h1>
        <p
          class="mt-1 text-[14px]"
          style="color: {brand.neutralColor}; font-variant-numeric: tabular-nums;"
        >
          {notes.length} notes, kept on this device
        </p>
      </div>
      <Button
        type="button"
        onclick={() => navigate("note")}
        class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
        style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
      >
        <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
        New note
      </Button>
    </header>

    <section class="mt-5">
      {#if notes.length === 0}
        <div class="rounded-[12px] border p-5" style="border-color: {hairline};">
          <Empty
            title="No notes yet"
            description="Nothing saved yet. Write the first note and it stays in this browser."
          >
            {#snippet action()}
              <Button
                type="button"
                onclick={() => navigate("note")}
                class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
                style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
              >
                <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
                New note
              </Button>
            {/snippet}
          </Empty>
        </div>
      {:else}
        <ul class="list-none p-0" style="border-top: 1px solid {hairline};">
          {#each notes as note (note.id)}
            <li style="border-bottom: 1px solid {hairline};">
              <button
                type="button"
                onclick={() => navigate(`note/${note.id}`)}
                class="flex w-full items-start gap-2.5 bg-transparent py-2.5 text-left transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
                style="color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
              >
                <span class="min-w-0 flex-1">
                  <span class="block text-[16px] font-medium leading-tight">{labelOf(note)}</span>
                  <span
                    class="mt-1 block truncate text-[14px]"
                    style="color: {brand.neutralColor};"
                  >
                    {previewOf(note)}
                  </span>
                </span>
              </button>
            </li>
          {/each}
        </ul>
      {/if}
    </section>
  </div>
</div>
