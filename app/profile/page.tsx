"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calculator, Camera, Pencil, Save, X } from "lucide-react";
import { RequireAuth } from "@/components/RequireAuth";
import { useAuth } from "@/contexts/AuthContext";
import {
  ftInToCm,
  getOnboarding,
  getProfileExtras,
  saveOnboarding,
  saveProfileExtras,
  type OnboardingData,
  type ProfileExtras,
} from "@/lib/auth-storage";
import { compressImageFile } from "@/lib/compress-image";

function ProfileContent() {
  const { user, saveUserProfile } = useAuth();
  const fileRef = useRef<HTMLInputElement>(null);

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [goal, setGoal] = useState<OnboardingData["goal"]>("Maintain Weight");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [heightCmManual, setHeightCmManual] = useState("");

  const [ageCalc, setAgeCalc] = useState("");
  const [weightCalc, setWeightCalc] = useState("");
  const [heightCalc, setHeightCalc] = useState("");
  const [genderCalc, setGenderCalc] = useState<"male" | "female">("male");
  const [result, setResult] = useState<{ bmr: number; tdee: number } | null>(null);

  const load = useCallback(() => {
    if (!user) return;
    setDisplayName(user.displayName);
    const ob = getOnboarding(user.id);
    if (ob) {
      setHeightFt(String(ob.heightFt));
      setHeightIn(String(ob.heightIn));
      setWeightKg(String(ob.weightKg));
      setGoal(ob.goal);
    }
    const ex = getProfileExtras(user.id);
    if (ex?.age != null) setAge(String(ex.age));
    if (ex?.gender) setGender(ex.gender);
    if (ex?.heightCm != null) setHeightCmManual(String(ex.heightCm));

    const raw = localStorage.getItem(`fitfuel_profile_calc_${user.id}`);
    if (raw) {
      try {
        const p = JSON.parse(raw) as { age: string; weight: string; height: string; gender: "male" | "female" };
        setAgeCalc(p.age);
        setWeightCalc(p.weight);
        setHeightCalc(p.height);
        setGenderCalc(p.gender);
      } catch {
        /* ignore */
      }
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const onboardingCm = () => {
    const ft = parseInt(heightFt, 10);
    const inch = parseInt(heightIn, 10);
    if (!Number.isFinite(ft) || !Number.isFinite(inch)) return null;
    return ftInToCm(ft, inch);
  };

  const saveProfile = () => {
    if (!user) return;
    const ft = parseInt(heightFt, 10);
    const inch = parseInt(heightIn, 10);
    const w = parseFloat(weightKg);
    if (!Number.isFinite(ft) || ft < 0 || !Number.isFinite(inch) || inch < 0 || inch > 11) return;
    if (!Number.isFinite(w) || w <= 0) return;

    saveOnboarding(user.id, {
      heightFt: ft,
      heightIn: inch,
      weightKg: w,
      goal,
    });

    const ageN = age.trim() ? parseInt(age, 10) : null;
    const cmManual = heightCmManual.trim() ? parseFloat(heightCmManual) : null;
    const extras: ProfileExtras = {
      age: Number.isFinite(ageN) ? ageN : null,
      gender,
      heightCm: Number.isFinite(cmManual) ? cmManual : onboardingCm(),
    };
    saveProfileExtras(user.id, extras);
    saveUserProfile({ displayName: displayName.trim() || user.displayName });
    setEditing(false);
    load();
  };

  const onAvatarPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f || !user || !f.type.startsWith("image/")) return;
    try {
      const dataUrl = await compressImageFile(f, 400, 0.88);
      saveUserProfile({ avatarDataUrl: dataUrl });
    } catch {
      /* ignore */
    }
  };

  const calculate = () => {
    const a = parseFloat(ageCalc);
    const w = parseFloat(weightCalc);
    const h = parseFloat(heightCalc);
    if (!a || !w || !h) return;
    const s = genderCalc === "male" ? 5 : -161;
    const bmr = 10 * w + 6.25 * h - 5 * a + s;
    const tdee = bmr * 1.55;
    setResult({ bmr: Math.round(bmr), tdee: Math.round(tdee) });
    if (user) {
      localStorage.setItem(
        `fitfuel_profile_calc_${user.id}`,
        JSON.stringify({ age: ageCalc, weight: weightCalc, height: heightCalc, gender: genderCalc })
      );
    }
  };

  const ob = user ? getOnboarding(user.id) : null;
  const ex = user ? getProfileExtras(user.id) : null;
  const heightDisplayCm = ex?.heightCm ?? (ob ? ftInToCm(ob.heightFt, ob.heightIn) : null);

  if (!user) return null;

  const accountName = user.displayName?.trim() || user.email.split("@")[0] || "Member";

  return (
    <div className="mx-auto max-w-xl space-y-8 px-4 py-12">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Signed in as</p>
          <h1 className="text-3xl font-bold text-[var(--fit-deep)]">{accountName}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
          <p className="mt-2 text-xs text-muted-foreground">Name comes from sign up or your saved display name below.</p>
        </div>
        {!editing ? (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-[var(--fit-deep)] hover:bg-[var(--fit-lilac)]/30"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                load();
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-border px-3 py-2 text-sm"
            >
              <X className="h-4 w-4" />
              Cancel
            </button>
            <button
              type="button"
              onClick={saveProfile}
              className="inline-flex items-center gap-1 rounded-xl bg-[var(--fit-deep)] px-3 py-2 text-sm font-medium text-white"
            >
              <Save className="h-4 w-4" />
              Save
            </button>
          </div>
        )}
      </div>

      <div className="space-y-6 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-2 border-[var(--fit-lilac)] bg-muted">
            {user.avatarDataUrl ? (
              <Image src={user.avatarDataUrl} alt="" fill className="object-cover" unoptimized />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-[var(--fit-deep)]">
                {user.displayName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2 text-center sm:text-left">
            <p className="text-sm text-muted-foreground">Profile photo</p>
            <input ref={fileRef} type="file" accept="image/*" capture="user" className="hidden" onChange={onAvatarPick} />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-medium text-[var(--fit-deep)] hover:bg-[var(--fit-lilac)]/30"
            >
              <Camera className="h-4 w-4" />
              Change avatar
            </button>
            <p className="text-xs text-muted-foreground">Camera or gallery — allow access when prompted.</p>
          </div>
        </div>

        {editing ? (
          <>
            <div>
              <label className="mb-2 block text-sm font-medium">Display name</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-xl border border-input px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Gender</label>
              <div className="flex gap-1 rounded-xl bg-muted p-1">
                {(["male", "female"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`flex-1 rounded-lg py-2 text-sm font-medium capitalize ${
                      gender === g ? "bg-[var(--fit-deep)] text-white" : "text-muted-foreground"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Age (years)</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-xl border border-input px-4 py-3 text-sm"
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Height</label>
              <div className="flex gap-3">
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="number"
                    value={heightFt}
                    onChange={(e) => setHeightFt(e.target.value)}
                    className="w-full rounded-xl border border-input px-3 py-2 text-sm"
                    min={0}
                  />
                  <span className="text-sm text-muted-foreground">ft</span>
                </div>
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="number"
                    value={heightIn}
                    onChange={(e) => setHeightIn(e.target.value)}
                    className="w-full rounded-xl border border-input px-3 py-2 text-sm"
                    min={0}
                    max={11}
                  />
                  <span className="text-sm text-muted-foreground">in</span>
                </div>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Height override (cm, optional)</label>
              <input
                type="number"
                value={heightCmManual}
                onChange={(e) => setHeightCmManual(e.target.value)}
                className="w-full rounded-xl border border-input px-4 py-3 text-sm"
                placeholder="Leave blank to use ft/in"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Weight (kg)</label>
              <input
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full rounded-xl border border-input px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Goal</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value as OnboardingData["goal"])}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm"
              >
                {(["Weight Loss", "Maintain Weight", "Weight Gain"] as const).map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <div className="space-y-3 text-sm">
            <p>
              <span className="text-muted-foreground">Display name:</span>{" "}
              <span className="font-medium text-foreground">{accountName}</span>
            </p>
            <p>
              <span className="text-muted-foreground">Email (login):</span>{" "}
              <span className="font-medium text-foreground">{user.email}</span>
            </p>
            {ob ? (
              <>
                <p>
                  <span className="text-muted-foreground">Height:</span>{" "}
                  <span className="font-medium">
                    {ob.heightFt}&apos; {ob.heightIn}&quot;
                    {heightDisplayCm != null && ` (~${heightDisplayCm} cm)`}
                  </span>
                </p>
                <p>
                  <span className="text-muted-foreground">Weight:</span>{" "}
                  <span className="font-medium">{ob.weightKg} kg</span>
                </p>
                <p>
                  <span className="text-muted-foreground">Goal:</span>{" "}
                  <span className="font-medium">{ob.goal}</span>
                </p>
              </>
            ) : (
              <p className="text-amber-800">
                Complete onboarding:{" "}
                <Link href="/profile-setup" className="font-medium underline">
                  Profile setup
                </Link>
              </p>
            )}
            {ex?.age != null && (
              <p>
                <span className="text-muted-foreground">Age:</span>{" "}
                <span className="font-medium">{ex.age}</span>
              </p>
            )}
            {ex?.gender && (
              <p>
                <span className="text-muted-foreground">Gender (profile):</span>{" "}
                <span className="font-medium capitalize">{ex.gender}</span>
              </p>
            )}
          </div>
        )}
      </div>

      <div className="space-y-4 rounded-2xl border border-border bg-card p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-[var(--fit-deep)]">Calorie engine</h2>
        <p className="text-xs text-muted-foreground">Mifflin–St Jeor BMR × 1.55 activity. Uses values below (separate from onboarding card).</p>
        <div>
          <p className="mb-2 text-sm font-medium">Gender</p>
          <div className="flex gap-1 rounded-xl bg-muted p-1">
            {(["male", "female"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenderCalc(g)}
                className={`flex-1 rounded-lg py-2 text-sm font-medium capitalize ${
                  genderCalc === g ? "bg-[var(--fit-deep)] text-white" : "text-muted-foreground"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        {[
          { label: "Age (years)", value: ageCalc, set: setAgeCalc, ph: "25" },
          { label: "Weight (kg)", value: weightCalc, set: setWeightCalc, ph: "70" },
          { label: "Height (cm)", value: heightCalc, set: setHeightCalc, ph: "175" },
        ].map((f) => (
          <div key={f.label}>
            <label className="mb-2 block text-sm font-medium">{f.label}</label>
            <input
              type="number"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              placeholder={f.ph}
              className="w-full rounded-xl border border-input px-4 py-3 text-sm"
            />
          </div>
        ))}
        <button
          type="button"
          onClick={calculate}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--fit-deep)] py-3 text-base font-semibold text-white hover:bg-[var(--fit-lilac)] hover:text-[var(--fit-deep)]"
        >
          <Calculator className="h-4 w-4" />
          Calculate BMR / TDEE
        </button>
        {result && (
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl bg-[var(--fit-lilac)]/25 p-5 text-center">
              <p className="text-sm text-muted-foreground">BMR</p>
              <p className="text-2xl font-bold tabular-nums text-[var(--fit-deep)]">{result.bmr}</p>
              <p className="text-xs text-muted-foreground">kcal/day</p>
            </div>
            <div className="rounded-xl bg-[var(--fit-lilac)]/25 p-5 text-center">
              <p className="text-sm text-muted-foreground">TDEE</p>
              <p className="text-2xl font-bold tabular-nums text-[var(--fit-deep)]">{result.tdee}</p>
              <p className="text-xs text-muted-foreground">kcal/day</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <RequireAuth>
      <ProfileContent />
    </RequireAuth>
  );
}
