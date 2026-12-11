<script>
  /* eslint-disable @typescript-eslint/no-unused-vars -- generated imports, matched generously */
  import { Button, Empty, Icon, Input, Label, Textarea } from "@/lib/ui";
  import { brand } from "@/lib/brand";
  import { useNavigate } from "@/lib/navigate";

  const navigate = useNavigate();

  const hairline = `color-mix(in srgb, ${brand.neutralColor} 32%, transparent)`;
  const faint = `color-mix(in srgb, ${brand.neutralColor} 8%, ${brand.backgroundColor})`;

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function stamp() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  const savedBody = 'Fed 40g rye and 40g water at 07:15. Doubled by 11:40, smells like green apple rather than vinegar, so the fridge rest is working.\n\nFriday 21:00 build the levain: 90g starter, 180g water, 180g flour. Mix the dough Saturday 08:00, bake 15:30.\n\nLast loaf was too slack. Drop hydration from 78% to 72%, keep salt at 10g, and shape it tighter on the second fold.\n\nBag of dark rye from the mill on Hoxton Street runs out around 20 Dec. Order two more before then.';

  const saved = {
    id: 'n_4812',
    title: 'Rye starter, week 2',
    body: savedBody,
    created_at: '3 Dec 2026, 18:04',
    updated_at: '11 Dec 2026, 09:42'
  };

  let note = $state({ ...saved });
  let mode = $state('read');
  let isNew = $state(false);
  let draftTitle = $state(saved.title);
  let draftBody = $state(saved.body);
  let confirmOpen = $state(false);
  let view = $state('note');
  let error = $state('');
  let flash = $state('');
  let flashIn = $state(false);

  const firstLine = (t) => (t.split('\n').find((l) => l.trim()) || '').trim();

  const label = $derived(note.title.trim() || firstLine(note.body) || 'Untitled note');
  const draftLabel = $derived(draftTitle.trim() || firstLine(draftBody) || 'Untitled note');
  const dirty = $derived(mode === 'edit' && (draftTitle !== note.title || draftBody !== note.body));
  const text = $derived(mode === 'edit' ? draftBody : note.body);
  const words = $derived(text.trim() ? text.trim().split(/\s+/).length : 0);
  const chars = $derived(text.length);

  $effect(() => {
    if (flash) {
      flashIn = false;
      requestAnimationFrame(() => (flashIn = true));
    }
  });

  function startEdit() {
    draftTitle = note.title;
    draftBody = note.body;
    error = '';
    flash = '';
    mode = 'edit';
  }

  function cancelEdit() {
    if (isNew && !draftBody.trim() && !draftTitle.trim()) {
      isNew = false;
      view = 'discarded';
      mode = 'read';
      return;
    }
    draftTitle = note.title;
    draftBody = note.body;
    error = '';
    mode = 'read';
  }

  function save(event) {
    if (event) event.preventDefault();
    if (!draftBody.trim() && !draftTitle.trim()) {
      error = 'There is nothing in this note yet. Type a line, then save, or cancel to discard it.';
      return;
    }
    const now = stamp();
    note = { ...note, title: draftTitle, body: draftBody, updated_at: now };
    flash = isNew ? 'Note saved to this device.' : 'Changes saved.';
    isNew = false;
    error = '';
    mode = 'read';
  }

  function newNote() {
    note = { id: 'n_4813', title: '', body: '', created_at: stamp(), updated_at: stamp() };
    draftTitle = '';
    draftBody = '';
    isNew = true;
    error = '';
    flash = '';
    confirmOpen = false;
    view = 'note';
    mode = 'edit';
  }

  function removeNote() {
    confirmOpen = false;
    view = 'deleted';
    mode = 'read';
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      if (confirmOpen) {
        confirmOpen = false;
      } else if (mode === 'edit') {
        cancelEdit();
      }
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's' && mode === 'edit') {
      event.preventDefault();
      save();
    }
  }
</script>

<svelte:window onkeydown={onKeydown} />

<div class="min-h-screen w-full" style="background-color: {brand.backgroundColor}; color: {brand.primaryColor}; font-family: {brand.fontBody};">
  <div class="mx-auto w-full max-w-[640px] px-5 py-5">

    <nav aria-label="Breadcrumb" class="mb-5">
      <button
        type="button"
        onclick={() => navigate('notes')}
        class="inline-flex h-11 items-center gap-1.5 rounded-full px-2.5 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
        style="color: {brand.neutralColor}; --tw-ring-color: {brand.primaryColor};"
      >
        <Icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true" />
        All notes
      </button>
    </nav>

    <header class="flex flex-wrap items-start justify-between gap-5">
      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <h1 class="text-[20px] font-semibold leading-tight" style="font-family: {brand.fontHeading};">
            {#if view === 'deleted'}Note deleted{:else if view === 'discarded'}Empty note discarded{:else if isNew}New note{:else if mode === 'edit'}{draftLabel}{:else}{label}{/if}
          </h1>
          {#if dirty}
            <span
              class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px]"
              style="border-color: {hairline}; color: {brand.neutralColor};"
            >
              <Icon name="Clock" class="h-3.5 w-3.5" aria-hidden="true" />
              Unsaved changes
            </span>
          {/if}
        </div>
        {#if view === 'note'}
          <p class="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-[12px]" style="color: {brand.neutralColor}; font-variant-numeric: tabular-nums;">
            <span>Edited {note.updated_at}</span>
            <span>Created {note.created_at}</span>
          </p>
        {/if}
      </div>

      {#if view === 'note'}
        <div class="flex items-center gap-2">
          {#if mode === 'read'}
            <Button
              type="button"
              onclick={() => (confirmOpen = true)}
              class="inline-flex h-11 items-center gap-1.5 rounded-full border bg-transparent px-4 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
              style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
            >
              <Icon name="Trash" class="h-4 w-4" aria-hidden="true" />
              Delete
            </Button>
            <Button
              type="button"
              onclick={startEdit}
              class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
              style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
            >
              <Icon name="Edit" class="h-4 w-4" aria-hidden="true" />
              Edit note
            </Button>
          {:else}
            <Button
              type="button"
              onclick={cancelEdit}
              class="inline-flex h-11 items-center rounded-full border bg-transparent px-4 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
              style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="note-form"
              class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
              style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
            >
              <Icon name="Check" class="h-4 w-4" aria-hidden="true" />
              Save note
            </Button>
          {/if}
        </div>
      {/if}
    </header>

    {#if confirmOpen}
      <div
        role="alertdialog"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-body"
        class="mt-5 rounded-[12px] border p-5"
        style="border-color: {brand.primaryColor};"
      >
        <h2 id="confirm-title" class="text-[16px] font-semibold">Delete this note?</h2>
        <p id="confirm-body" class="mt-1 text-[14px] leading-[1.6]" style="color: {brand.neutralColor};">
          "{label}" is kept on this device only. There is no backup, so deleting it is final.
        </p>
        <div class="mt-5 flex flex-wrap gap-2">
          <Button
            type="button"
            onclick={removeNote}
            class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
            style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
          >
            <Icon name="Trash" class="h-4 w-4" aria-hidden="true" />
            Delete note
          </Button>
          <Button
            type="button"
            onclick={() => (confirmOpen = false)}
            class="inline-flex h-11 items-center rounded-full border bg-transparent px-4 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
            style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
          >
            Keep it
          </Button>
        </div>
      </div>
    {/if}

    {#if flash && view === 'note' && mode === 'read'}
      <div
        class="mt-5 flex items-center justify-between gap-2 rounded-[12px] border px-5 py-2.5 transition-opacity duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none {flashIn ? 'opacity-100' : 'opacity-0'}"
        style="border-color: {hairline}; background-color: {faint};"
        role="status"
      >
        <span class="flex items-center gap-1.5 text-[14px]">
          <Icon name="CheckCircle" class="h-4 w-4" aria-hidden="true" />
          {flash}
        </span>
        <button
          type="button"
          aria-label="Dismiss this message"
          onclick={() => (flash = '')}
          class="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
          style="color: {brand.neutralColor}; --tw-ring-color: {brand.primaryColor};"
        >
          <Icon name="X" class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    {/if}

    {#if view === 'deleted'}
      <div class="mt-5 rounded-[12px] border p-5" style="border-color: {hairline};">
        <Empty
          title="Note deleted"
          description="It is gone from this device. Nothing was synced anywhere, so there is no copy to bring back."
        >
          {#snippet action()}
            <div class="flex flex-wrap justify-center gap-2">
              <Button
                type="button"
                onclick={() => navigate('notes')}
                class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
                style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
              >
                <Icon name="ArrowLeft" class="h-4 w-4" aria-hidden="true" />
                Back to all notes
              </Button>
              <Button
                type="button"
                onclick={newNote}
                class="inline-flex h-11 items-center gap-1.5 rounded-full border bg-transparent px-4 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
                style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
              >
                <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
                Write a new note
              </Button>
            </div>
          {/snippet}
        </Empty>
      </div>
    {:else if view === 'discarded'}
      <div class="mt-5 rounded-[12px] border p-5" style="border-color: {hairline};">
        <Empty
          title="Nothing was typed, so nothing was saved"
          description="Empty notes are discarded rather than added to your list. Start again whenever a thought turns up."
        >
          {#snippet action()}
            <div class="flex flex-wrap justify-center gap-2">
              <Button
                type="button"
                onclick={newNote}
                class="inline-flex h-11 items-center gap-1.5 rounded-full px-5 text-[14px] font-medium transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
                style="background-color: {brand.primaryColor}; color: {brand.backgroundColor}; --tw-ring-color: {brand.primaryColor};"
              >
                <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
                Write a new note
              </Button>
              <Button
                type="button"
                onclick={() => navigate('notes')}
                class="inline-flex h-11 items-center rounded-full border bg-transparent px-4 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
                style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
              >
                Back to all notes
              </Button>
            </div>
          {/snippet}
        </Empty>
      </div>
    {:else if mode === 'read'}
      <article class="mt-5 rounded-[12px] border p-5" style="border-color: {hairline};">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-[12px] uppercase tracking-wide" style="color: {brand.neutralColor};">Note text</h2>
          <span class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px]" style="border-color: {hairline}; color: {brand.neutralColor};">
            <Icon name="FileText" class="h-3.5 w-3.5" aria-hidden="true" />
            Plain text
          </span>
        </div>
        {#if note.body.trim()}
          <div class="mt-5 border-l pl-5" style="border-color: {brand.accentColor};">
            <p class="whitespace-pre-wrap text-[16px] leading-[1.6]">{note.body}</p>
          </div>
        {:else}
          <p class="mt-5 text-[14px] leading-[1.6]" style="color: {brand.neutralColor};">
            This note has a title but no body yet. Choose Edit note to add the text.
          </p>
        {/if}
      </article>
    {:else}
      <form id="note-form" onsubmit={save} class="mt-5 rounded-[12px] border p-5" style="border-color: {hairline};">
        <div>
          <Label for="note-title" class="text-[14px] font-medium">Title (optional)</Label>
          <p id="note-title-help" class="mt-1 text-[12px] leading-[1.6]" style="color: {brand.neutralColor};">
            Leave it blank and the first line of the note becomes its label in the list.
          </p>
          <Input
            id="note-title"
            type="text"
            bind:value={draftTitle}
            aria-describedby="note-title-help"
            class="mt-2 h-11 w-full rounded-[12px] border bg-transparent px-4 text-[16px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 motion-reduce:transition-none"
            style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
          />
        </div>

        <div class="mt-5">
          <Label for="note-body" class="text-[14px] font-medium">Note</Label>
          <p id="note-body-help" class="mt-1 text-[12px] leading-[1.6]" style="color: {brand.neutralColor};">
            Plain text only. No formatting, files or images, by design.
          </p>
          <Textarea
            id="note-body"
            rows="12"
            bind:value={draftBody}
            aria-describedby={error ? 'note-body-error note-body-help' : 'note-body-help'}
            aria-invalid={error ? 'true' : 'false'}
            class="mt-2 w-full rounded-[12px] border bg-transparent p-4 text-[16px] leading-[1.6] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 motion-reduce:transition-none"
            style="border-color: {error ? brand.primaryColor : hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
          />
          {#if error}
            <p id="note-body-error" class="mt-2 flex items-start gap-1.5 text-[14px] leading-[1.6]" style="color: {brand.primaryColor};">
              <Icon name="AlertCircle" class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {error}
            </p>
          {/if}
        </div>

        <p class="mt-5 text-[12px]" style="color: {brand.neutralColor};">
          Press Esc to stop editing. Everything stays in this browser on this device.
        </p>
      </form>
    {/if}

    {#if view === 'note'}
      <footer class="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-5" style="border-color: {hairline};">
        <p class="text-[12px] leading-[1.6]" style="color: {brand.neutralColor}; font-variant-numeric: tabular-nums;">
          {words} words, {chars} characters. Kept on this device only, with no account and no backup.
        </p>
        <Button
          type="button"
          onclick={newNote}
          class="inline-flex h-11 items-center gap-1.5 rounded-full border bg-transparent px-4 text-[14px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none"
          style="border-color: {hairline}; color: {brand.primaryColor}; --tw-ring-color: {brand.primaryColor};"
        >
          <Icon name="Plus" class="h-4 w-4" aria-hidden="true" />
          New note
        </Button>
      </footer>
    {/if}

  </div>
</div>
