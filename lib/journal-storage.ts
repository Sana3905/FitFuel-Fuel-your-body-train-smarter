const KEY = "fitfuel_journal_v2";

export type JournalEntryStored = {
  id: string;
  createdAt: string;
  text: string;
  mood: string;
  photos: string[];
};

export function loadJournalEntries(): JournalEntryStored[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const p = JSON.parse(raw) as JournalEntryStored[];
    return Array.isArray(p) ? p : [];
  } catch {
    return [];
  }
}

export function saveJournalEntries(entries: JournalEntryStored[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(entries));
}
