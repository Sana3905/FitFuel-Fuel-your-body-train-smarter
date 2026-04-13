export type StoredUser = {
  id: string;
  email: string;
  password: string;
  displayName: string;
  /** Optional avatar (data URL). Keep small for localStorage limits. */
  avatarDataUrl?: string | null;
};

export type OnboardingData = {
  heightFt: number;
  heightIn: number;
  weightKg: number;
  goal: "Weight Loss" | "Maintain Weight" | "Weight Gain";
};

const USERS_KEY = "fitfuel_users";
const SESSION_KEY = "fitfuel_session";

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getAllUsers(): StoredUser[] {
  return readUsers();
}

export function registerUser(email: string, password: string, displayName: string): { ok: true; user: StoredUser } | { ok: false; error: string } {
  const users = readUsers();
  const normalized = email.trim().toLowerCase();
  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    return { ok: false, error: "An account with this email already exists." };
  }
  const user: StoredUser = {
    id: crypto.randomUUID(),
    email: normalized,
    password,
    displayName: displayName.trim() || normalized.split("@")[0],
  };
  users.push(user);
  writeUsers(users);
  return { ok: true, user };
}

export function authenticate(email: string, password: string): StoredUser | null {
  const users = readUsers();
  const normalized = email.trim().toLowerCase();
  return users.find((u) => u.email.toLowerCase() === normalized && u.password === password) ?? null;
}

export function getSessionUserId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const { userId } = JSON.parse(raw) as { userId?: string };
    return userId ?? null;
  } catch {
    return null;
  }
}

export function setSessionUserId(userId: string | null) {
  if (typeof window === "undefined") return;
  if (userId) localStorage.setItem(SESSION_KEY, JSON.stringify({ userId }));
  else localStorage.removeItem(SESSION_KEY);
}

export function getUserById(id: string): StoredUser | undefined {
  return readUsers().find((u) => u.id === id);
}

export function onboardingKey(userId: string) {
  return `fitfuel_onboarding_${userId}`;
}

export function getOnboarding(userId: string): OnboardingData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(onboardingKey(userId));
    if (!raw) return null;
    return JSON.parse(raw) as OnboardingData;
  } catch {
    return null;
  }
}

export function saveOnboarding(userId: string, data: OnboardingData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(onboardingKey(userId), JSON.stringify(data));
}

export type ProfileExtras = {
  age?: number | null;
  heightCm?: number | null;
  gender?: "male" | "female" | null;
};

const profileExtrasKey = (userId: string) => `fitfuel_profile_extras_${userId}`;

export function getProfileExtras(userId: string): ProfileExtras | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(profileExtrasKey(userId));
    if (!raw) return null;
    return JSON.parse(raw) as ProfileExtras;
  } catch {
    return null;
  }
}

export function saveProfileExtras(userId: string, data: ProfileExtras) {
  if (typeof window === "undefined") return;
  localStorage.setItem(profileExtrasKey(userId), JSON.stringify(data));
}

export function updateUserProfile(
  userId: string,
  patch: Partial<Pick<StoredUser, "displayName" | "avatarDataUrl">>
): boolean {
  const users = readUsers();
  const i = users.findIndex((u) => u.id === userId);
  if (i === -1) return false;
  users[i] = { ...users[i], ...patch };
  writeUsers(users);
  return true;
}

/** Feet + inches → cm */
export function ftInToCm(ft: number, inch: number) {
  return Math.round((ft * 12 + inch) * 2.54 * 10) / 10;
}
