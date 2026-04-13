"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Camera, ImageIcon, Trash2 } from "lucide-react";
import { compressImageFile } from "@/lib/compress-image";
import { loadJournalEntries, saveJournalEntries, type JournalEntryStored } from "@/lib/journal-storage";

const MOODS = [
  { value: "Energized 🟢", label: "Energized 🟢" },
  { value: "Okay 🟡", label: "Okay 🟡" },
  { value: "Tired 🔴", label: "Tired 🔴" },
  { value: "Sore 🔵", label: "Sore 🔵" },
] as const;

const MAX_PHOTOS = 4;

export function Journal() {
  const [entries, setEntries] = useState<JournalEntryStored[]>([]);
  const [text, setText] = useState("");
  const [mood, setMood] = useState<string>(MOODS[0].value);
  const [pendingPhotos, setPendingPhotos] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const camRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEntries(loadJournalEntries());
  }, []);

  const persist = useCallback((next: JournalEntryStored[]) => {
    setEntries(next);
    saveJournalEntries(next);
  }, []);

  const addFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    try {
      const next = [...pendingPhotos];
      for (const f of Array.from(files)) {
        if (!f.type.startsWith("image/")) continue;
        if (next.length >= MAX_PHOTOS) break;
        const dataUrl = await compressImageFile(f);
        next.push(dataUrl);
      }
      setPendingPhotos(next.slice(0, MAX_PHOTOS));
    } catch {
      /* ignore */
    } finally {
      setBusy(false);
    }
  };

  const saveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed && pendingPhotos.length === 0) return;
    const entry: JournalEntryStored = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      text: trimmed || "(Photo entry)",
      mood,
      photos: [...pendingPhotos],
    };
    persist([entry, ...entries]);
    setText("");
    setPendingPhotos([]);
  };

  const removeEntry = (id: string) => {
    persist(entries.filter((x) => x.id !== id));
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12">
      <div>
        <h1 className="text-3xl font-bold text-[var(--fit-deep)]">Training Journal</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Saved in this browser. Use <strong>Take photo</strong> (camera on supported devices) or <strong>Gallery</strong>. Allow
          permissions when the browser prompts.
        </p>
      </div>

      <form onSubmit={saveEntry} className="space-y-4 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <input
          ref={camRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <input
          ref={galleryRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />

        <div>
          <p className="mb-2 text-sm font-medium text-foreground">Photos (max {MAX_PHOTOS})</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy || pendingPhotos.length >= MAX_PHOTOS}
              onClick={() => camRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium text-[var(--fit-deep)] hover:bg-[var(--fit-lilac)]/30 disabled:opacity-50"
            >
              <Camera className="h-4 w-4" />
              Take photo
            </button>
            <button
              type="button"
              disabled={busy || pendingPhotos.length >= MAX_PHOTOS}
              onClick={() => galleryRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium text-[var(--fit-deep)] hover:bg-[var(--fit-lilac)]/30 disabled:opacity-50"
            >
              <ImageIcon className="h-4 w-4" />
              From gallery
            </button>
          </div>
          {pendingPhotos.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {pendingPhotos.map((src, i) => (
                <div key={i} className="relative h-20 w-20 overflow-hidden rounded-lg border">
                  <Image src={src} alt="" fill className="object-cover" unoptimized />
                  <button
                    type="button"
                    className="absolute right-0 top-0 rounded-bl bg-black/60 p-0.5 text-white"
                    onClick={() => setPendingPhotos((p) => p.filter((_, j) => j !== i))}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="journal-mood" className="mb-2 block text-sm font-medium text-foreground">
            Mood
          </label>
          <select
            id="journal-mood"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm"
          >
            {MOODS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="journal-text" className="mb-2 block text-sm font-medium text-foreground">
            Thoughts
          </label>
          <textarea
            id="journal-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            placeholder="How did today go?"
            className="w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-[var(--fit-deep)] py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--fit-lilac)] hover:text-[var(--fit-deep)] disabled:opacity-60"
        >
          Save Entry
        </button>
      </form>

      <div className="space-y-4">
        {entries.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-muted/30 py-12 text-center text-sm text-muted-foreground">
            No entries yet.
          </p>
        ) : (
          entries.map((entry) => (
            <article
              key={entry.id}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium text-[var(--fit-deep)]">{entry.mood}</span>
                <div className="flex items-center gap-2">
                  <time className="text-xs text-muted-foreground" dateTime={entry.createdAt}>
                    {new Date(entry.createdAt).toLocaleString()}
                  </time>
                  <button
                    type="button"
                    onClick={() => removeEntry(entry.id)}
                    className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    aria-label="Delete entry"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {entry.photos.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {entry.photos.map((src, i) => (
                    <div key={i} className="relative h-28 w-28 overflow-hidden rounded-lg border">
                      <Image src={src} alt="" fill className="object-cover" unoptimized />
                    </div>
                  ))}
                </div>
              )}
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{entry.text}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
