<script>
  /* eslint-disable @typescript-eslint/no-unused-vars -- generated imports, matched generously */
  import { Badge, Button, Empty, Icon, Input, Label, Textarea } from "@/lib/ui";
  import { brand } from "@/lib/brand";
  import { useNavigate } from "@/lib/navigate";

  const navigate = useNavigate();

  const NOW_MS = new Date("2026-12-11T10:20:00").getTime();
  const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const SEED_NOTES = [
    {
      id: "n-9f2",
      title: "Flat viewing, 44 Marchmont Road",
      body: "Ask when the boiler was last serviced.\nCheck the damp patch on the back bedroom wall.\nAgent is Roisin, viewing is Saturday at 13:30.",
      created_at: "2026-12-09T19:02:00",
      updated_at: "2026-12-11T09:48:00",
    },
    {
      id: "n-7b1",
      title: "",
      body: "Pick up Mum's prescription before 5\nThe pharmacy on Gilmore Place closes early on Fridays",
      created_at: "2026-12-11T08:10:00",
      updated_at: "2026-12-11T08:12:00",
    },
    {
      id: "n-5c8",
      title: "Sourdough, third attempt",
      body: "380g water to 500g flour. Longer bulk this time, about 5 hours at 21C. Fold at 30 and 60 minutes, then leave it alone.",
      created_at: "2026-12-06T10:30:00",
      updated_at: "2026-12-10T21:35:00",
    },
    {
      id: "n-4a3",
      title: "Standup, Tuesday",
      body: "Shipped the search filter. Still blocked on the staging seed data. Ask Dani which demo slot is free on Thursday.",
      created_at: "2026-12-09T09:10:00",
      updated_at: "2026-12-09T09:14:00",
    },
    {
      id: "n-3e6",
      title: "",
      body: "Books to read next\nThe Dispossessed, Le Guin\nPiranesi, Clarke\nThe Living Mountain, Shepherd",
      created_at: "2026-11-28T20:15:00",
      updated_at: "2026-12-07T22:40:00",
    },
    {
      id: "n-2d9",
      title: "Bike service",
      body: "Rear brake is rubbing and the chain skips in third. The shop on Dalkeith Road quoted 62 pounds, two days.",
      created_at: "2026-12-05T17:00:00",
      updated_at: "2026-12-05T17:05:00",
    },
    {
      id: "n-1f4",
      title: "Jacob's birthday ideas",
      body: "A climbing day pass, the pasta bowls he keeps mentioning, or the Pentlands walk with a flask and sandwiches.",
      created_at: "2026-11-30T12:20:00",
      updated_at: "2026-11-30T12:26:00",
    },
    {
      id: "n-0c2",
      title: "Train, March trip",
      body: "Booking reference QR-WXTM. Edinburgh to Carlisle, leaves 07:38, seat 42A. The confirmation is in the mail from Bernadette.",
      created_at: "2026-11-24T08:50:00",
      updated_at: "2026-11-24T08:55:00",
    },
  ];

  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

  const timeLabel = (iso) => {
    const d = new Date(iso);
    const ms = NOW_MS - d.getTime();
    if (ms < 60000) return "Just now";
    const mins = Math.floor(ms / 60000);
    if (mins < 60) return mins + " min ago";
    const days = Math.round((startOfDay(new Date(NOW_MS)) - startOfDay(d)) / 86400000);
    const hhmm = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    if (days === 0) return "Today " + hhmm;
    if (days === 1) return "Yesterday";
    if (days < 7) return WEEKDAYS[d.getDay()];
    return d.getDate() + " " + MONTHS[d.getMonth()];
  };

  const linesOf = (note) => note.body.split("\n").map((l) => l.trim()).filter(Boolean);
  const labelOf = (note) => (note.title.trim() ? note.title.trim() : linesOf(note)[0] || "Untitled note");
  const previewOf = (note) => {
    const rest = note.title.trim() ? linesOf(note) : linesOf(note).slice(1);
    const text = rest.join("  ");
    if (!text) return "No other text in this note";
    return text.length > 92 ? text.slice(0, 92).trimEnd() + "..." : text;
  };

  let notes = $state(SEED_NOTES);
  let query = $state("");
  let composing = $state(false);
  let listState = $state("loading");
  let notice = $state(null);
  let readAt = $state("10:20");
  let searchEl = $state(null);

  let draftTitle = $state("");
  let draftBody = $state("");

  $effect(() => {
    const t = setTimeout(() => (listState = "ready"), 550);
    return () => clearTimeout(t);
  });

  $effect(() => {
    if (!notice) return;
    const t = setTimeout(() => (notice = null), 4500);
    return () => clearTimeout(t);
  });

  const sorted = $derived([...notes].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)));
  const q = $derived(query.trim().toLowerCase());
  const visible = $derived(
    q ? sorted.filter((n) => (n.title + " " + n.body).toLowerCase().includes(q)) : sorted
  );

  const items = $derived(
    visible.map((n) => ({
      id: n.id,
      title: labelOf(n),
      subtitle: previewOf(n),
      meta: timeLabel(n.updated_at),
      badge: n.title.trim() ? undefined : "First line",
    }))
  );

  const dataState = $derived(
    listState === "loading" ? "loading" : items.length === 0 ? "empty" : "ready"
  );

  const emptyTitle = $derived(q ? "No matching notes" : "No notes yet");
  const emptyText = $derived(
    q
      ? 'No note contains "' + query.trim() + '". Try a different word, or clear the search.'
      : "Nothing saved yet. Write the first note and it stays in this browser."
  );

  const discardEmpty = () => {
    draftTitle = "";
    draftBody = "";
    composing = false;
    notice = { ok: false, text: "Empty note discarded. Nothing was added to your list." };
  };

  const saveNote = () => {
    const body = draftBody.trim();
    if (!body) {
      discardEmpty();
      return;
    }
    const stamp = new Date(NOW_MS).toISOString();
    notes = [
      {
        id: "n-" + Math.random().toString(36).slice(2, 6),
        title: draftTitle.trim(),
        body,
        created_at: stamp,
        updated_at: stamp,
      },
      ...notes,
    ];
    draftTitle = "";
    draftBody = "";
    query = "";
    composing = false;
    notice = { ok: true, text: "Saved on this device, top of the list." };
  };

  const reread = () => {
    listState = "loading";
    const d = new Date(NOW_MS);
    readAt = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    setTimeout(() => (listState = "ready"), 500);
  };

  const ring =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:[--tw-ring-color:var(--brand-fg)] focus-visible:ring-offset-2 focus-visible:[--tw-ring-offset-color:var(--brand-bg)]";
</script>

<div
  class="min-h-full w-full"
  style="--brand-bg: {brand.backgroundColor}; --brand-fg: {brand.primaryColor}; --brand-fg-muted: {brand.neutralColor}; --brand-accent: {brand.accentColor}; --brand-hairline: rgba(23,23,23,0.13); background-color: var(--brand-bg); color: var(--brand-fg); font-family: {brand.fontBody};"
>
  <div class="mx-auto w-full max-w-[640px] px-[20px] py-[20px]">
    <header class="flex flex-wrap items-start justify-between gap-[10px]">
      <div>
        <h1 class="text-[20px] font-semibold leading-[1.4]" style="font-family: {brand.fontHeading};">
          Notes
        </h1>
        <p class="mt-[4px] text-[14px]" style="color: var(--brand-fg-muted); font-variant-numeric: tabular-nums;">
          {q
            ? visible.length + " of " + notes.length + " notes contain this text"
            : notes.length + " notes, kept on this device"}
        </p>
      </div>
      <Button
        type="button"
        onclick={() => (composing = !composing)}
        aria-expanded={composing}
        aria-controls="note-composer"
        class={"inline-flex items-center gap-[8px] h-[44px] rounded-full px-[20px] text-[14px] font-medium transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] " + ring}
        style="background-color: var(--brand-fg); color: var(--brand-bg); border: 1px solid var(--brand-fg);"
      >
        <Icon name={composing ? "X" : "Plus"} class="h-[14px] w-[14px]" aria-hidden="true" />
        {composing ? "Close composer" : "New note"}
      </Button>
    </header>

    {#if composing}
      <section
        id="note-composer"
        class="mt-[20px] p-[20px]"
        style="border: 1px solid var(--brand-hairline); border-radius: 12px;"
      >
        <div class="flex items-center justify-between gap-[10px]">
          <h2 class="text-[18px] font-semibold" style="font-family: {brand.fontHeading};">
            New note
          </h2>
          <Badge
            class="rounded-full px-[10px] text-[12px]"
            style="background-color: transparent; color: var(--brand-fg-muted); border: 1px solid var(--brand-hairline);"
          >
            Plain text only
          </Badge>
        </div>
        <p class="mt-[4px] text-[14px]" style="color: var(--brand-fg-muted);">
          Give it a title if you want one. Without a title, the first line becomes the label in the list.
        </p>

        <form
          class="mt-[20px]"
          onsubmit={(e) => {
            e.preventDefault();
            saveNote();
          }}
        >
          <div>
            <Label for="note-title" class="text-[12px]" style="color: var(--brand-fg-muted);">
              Title (optional)
            </Label>
            <Input
              id="note-title"
              bind:value={draftTitle}
              placeholder="Leave this empty to use the first line"
              class={"mt-[6px] h-[44px] w-full px-[10px] text-[16px] transition-colors duration-100 " + ring}
              style="border-radius: 12px; border: 1px solid var(--brand-hairline); background-color: var(--brand-bg); color: var(--brand-fg);"
            />
          </div>

          <div class="mt-[10px]">
            <Label for="note-body" class="text-[12px]" style="color: var(--brand-fg-muted);">
              Note
            </Label>
            <Textarea
              id="note-body"
              rows="6"
              bind:value={draftBody}
              placeholder="Plain text, nothing else."
              class={"mt-[6px] w-full p-[10px] text-[16px] leading-[1.6] transition-colors duration-100 " + ring}
              style="border-radius: 12px; border: 1px solid var(--brand-hairline); background-color: var(--brand-bg); color: var(--brand-fg);"
            />
          </div>

          <div class="mt-[20px] flex flex-wrap items-center gap-[8px]">
            <Button
              type="submit"
              class={"inline-flex items-center gap-[8px] h-[44px] rounded-full px-[20px] text-[14px] font-medium transition-colors duration-100 " + ring}
              style="background-color: var(--brand-fg); color: var(--brand-bg); border: 1px solid var(--brand-fg);"
            >
              <Icon name="Check" class="h-[14px] w-[14px]" aria-hidden="true" />
              Save note
            </Button>
          </div>
        </form>

        <div class="mt-[10px]">
          <Button
            type="button"
            onclick={discardEmpty}
            class={"h-[44px] rounded-full px-[20px] text-[14px] transition-colors duration-100 " + ring}
            style="background-color: transparent; color: var(--brand-fg-muted); border: 1px solid var(--brand-hairline);"
          >
            Discard
          </Button>
        </div>
      </section>
    {/if}

    <div class="mt-[20px]">
      <Label for="note-search" class="text-[12px]" style="color: var(--brand-fg-muted);">
        Search the text of every note
      </Label>
      <div class="relative mt-[6px]">
        <span
          class="pointer-events-none absolute left-[10px] top-1/2 -translate-y-1/2"
          aria-hidden="true"
          style="color: var(--brand-fg-muted);"
        >
          <Icon name="Search" class="h-[16px] w-[16px]" />
        </span>
        <Input
          id="note-search"
          bind:this={searchEl}
          type="search"
          bind:value={query}
          onkeydown={(e) => {
            if (e.key === "Escape") query = "";
          }}
          placeholder="boiler, sourdough, prescription"
          class={"h-[44px] w-full pl-[36px] pr-[44px] text-[16px] transition-colors duration-100 " + ring}
          style="border-radius: 12px; border: 1px solid var(--brand-hairline); background-color: var(--brand-bg); color: var(--brand-fg);"
        />
        {#if query}
          <button
            type="button"
            aria-label="Clear the search"
            onclick={() => {
              query = "";
              if (searchEl) searchEl.focus();
            }}
            class={"absolute right-[6px] top-1/2 flex h-[32px] w-[32px] -translate-y-1/2 items-center justify-center rounded-full transition-colors duration-100 " + ring}
            style="color: var(--brand-fg-muted); border: 1px solid var(--brand-hairline);"
          >
            <Icon name="X" class="h-[14px] w-[14px]" aria-hidden="true" />
          </button>
        {/if}
      </div>
    </div>

    {#if notice}
      <div
        role="status"
        aria-live="polite"
        class="mt-[10px] flex items-start gap-[8px] p-[10px] text-[14px]"
        style="border: 1px solid var(--brand-hairline); border-radius: 12px;"
      >
        <span aria-hidden="true" class="mt-[1px]" style="color: var(--brand-accent);">
          <Icon name={notice.ok ? "CheckCircle" : "AlertCircle"} class="h-[16px] w-[16px]" />
        </span>
        <span class="flex-1">{notice.text}</span>
        <button
          type="button"
          aria-label="Dismiss this message"
          onclick={() => (notice = null)}
          class={"flex h-[24px] w-[24px] items-center justify-center rounded-full " + ring}
          style="color: var(--brand-fg-muted);"
        >
          <Icon name="X" class="h-[14px] w-[14px]" aria-hidden="true" />
        </button>
      </div>
    {/if}

    <section class="mt-[20px]">
      <h2 class="sr-only">Saved notes</h2>
      <p class="text-[12px]" style="color: var(--brand-fg-muted);">
        Most recently edited first
      </p>

      <div class="mt-[8px]" style="font-variant-numeric: tabular-nums;">
        {#if dataState === "loading"}
          <ul class="list-none p-0" style="border-top: 1px solid var(--brand-hairline);">
            {#each [0, 1, 2, 3, 4] as row (row)}
              <li class="py-[10px]" style="border-bottom: 1px solid var(--brand-hairline);">
                <div class="h-[18px] w-1/2 rounded-full" style="background-color: var(--brand-hairline);"></div>
                <div class="mt-[8px] h-[14px] w-4/5 rounded-full" style="background-color: var(--brand-hairline);"></div>
              </li>
            {/each}
          </ul>
          <p class="sr-only" aria-live="polite">Reading notes from this device.</p>
        {:else if dataState === "empty"}
          <div class="py-[20px]">
            <Empty title={emptyTitle} description={emptyText}>
              {#snippet action()}
                {#if q}
                  <Button
                    type="button"
                    onclick={() => (query = "")}
                    class={"h-[44px] rounded-full px-[20px] text-[14px] font-medium transition-colors duration-100 " + ring}
                    style="background-color: var(--brand-fg); color: var(--brand-bg); border: 1px solid var(--brand-fg);"
                  >
                    Clear the search
                  </Button>
                {:else}
                  <Button
                    type="button"
                    onclick={() => (composing = true)}
                    class={"inline-flex items-center gap-[8px] h-[44px] rounded-full px-[20px] text-[14px] font-medium transition-colors duration-100 " + ring}
                    style="background-color: var(--brand-fg); color: var(--brand-bg); border: 1px solid var(--brand-fg);"
                  >
                    <Icon name="Plus" class="h-[14px] w-[14px]" aria-hidden="true" />
                    New note
                  </Button>
                {/if}
              {/snippet}
            </Empty>
          </div>
        {:else}
          <ul class="list-none p-0" style="border-top: 1px solid var(--brand-hairline);">
            {#each items as item (item.id)}
              <li style="border-bottom: 1px solid var(--brand-hairline);">
                <button
                  type="button"
                  onclick={() => navigate("note")}
                  class={"flex w-full items-start gap-[10px] py-[10px] text-left transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-70 " + ring}
                >
                  <span class="min-w-0 flex-1">
                    <span class="flex flex-wrap items-center gap-[8px]">
                      <span class="text-[16px] font-medium leading-[1.4]">{item.title}</span>
                      {#if item.badge}
                        <Badge
                          class="rounded-full px-[10px] text-[12px]"
                          style="background-color: transparent; color: var(--brand-fg-muted); border: 1px solid var(--brand-hairline);"
                        >
                          {item.badge}
                        </Badge>
                      {/if}
                    </span>
                    <span class="mt-[4px] block truncate text-[14px]" style="color: var(--brand-fg-muted);">
                      {item.subtitle}
                    </span>
                  </span>
                  <span class="shrink-0 pt-[1px] text-[12px]" style="color: var(--brand-fg-muted);">
                    {item.meta}
                  </span>
                  <span class="shrink-0 pt-[1px]" aria-hidden="true" style="color: var(--brand-fg-muted);">
                    <Icon name="ChevronRight" class="h-[16px] w-[16px]" />
                  </span>
                </button>
              </li>
            {/each}
          </ul>
        {/if}
      </div>
    </section>

    <footer class="mt-[32px]">
      <div style="border-top: 1px solid var(--brand-hairline);"></div>
      <div class="mt-[10px] flex flex-wrap items-center justify-between gap-[10px]">
        <p class="max-w-[420px] text-[12px] leading-[1.6]" style="color: var(--brand-fg-muted);">
          These notes live in this browser on this device. No account, no sync, no backup, nothing to pay.
          {listState === "loading" ? " Reading them now." : " Read at " + readAt + "."}
        </p>
        <Button
          type="button"
          onclick={reread}
          disabled={listState === "loading"}
          class={"inline-flex items-center gap-[8px] h-[44px] rounded-full px-[20px] text-[12px] transition-colors duration-100 disabled:opacity-50 " + ring}
          style="background-color: transparent; color: var(--brand-fg); border: 1px solid var(--brand-hairline);"
        >
          <Icon name="Clock" class="h-[14px] w-[14px]" aria-hidden="true" />
          {listState === "loading" ? "Reading storage" : "Read this device again"}
        </Button>
      </div>
    </footer>
  </div>
</div>
