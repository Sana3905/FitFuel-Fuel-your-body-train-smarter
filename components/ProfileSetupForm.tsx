"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { saveOnboarding, type OnboardingData } from "@/lib/auth-storage";

const GOALS: OnboardingData["goal"][] = ["Weight Loss", "Maintain Weight", "Weight Gain"];

export function ProfileSetupForm() {
  const { user } = useAuth();
  const router = useRouter();
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [goal, setGoal] = useState<OnboardingData["goal"]>("Maintain Weight");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const ft = parseInt(heightFt, 10);
    const inch = parseInt(heightIn, 10);
    const kg = parseFloat(weightKg);
    if (!Number.isFinite(ft) || ft < 0 || !Number.isFinite(inch) || inch < 0 || inch > 11) return;
    if (!Number.isFinite(kg) || kg <= 0) return;

    saveOnboarding(user.id, {
      heightFt: ft,
      heightIn: inch,
      weightKg: kg,
      goal,
    });
    router.push("/dashboard");
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-[var(--fit-deep)]">Let&apos;s personalize your FitFuel experience.</h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">All fields are required for this prototype.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">Height</label>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-1 items-center gap-2">
                <input
                  type="number"
                  required
                  min={0}
                  max={8}
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  className="w-full rounded-xl border border-input px-3 py-2 text-sm"
                  placeholder="5"
                />
                <span className="text-sm text-muted-foreground">ft</span>
              </div>
              <div className="flex flex-1 items-center gap-2">
                <input
                  type="number"
                  required
                  min={0}
                  max={11}
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  className="w-full rounded-xl border border-input px-3 py-2 text-sm"
                  placeholder="10"
                />
                <span className="text-sm text-muted-foreground">in</span>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="weight" className="mb-2 block text-sm font-medium text-foreground">
              Weight (kg)
            </label>
            <input
              id="weight"
              type="number"
              required
              min={1}
              step={0.1}
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="w-full rounded-xl border border-input px-4 py-3 text-sm"
              placeholder="70"
            />
          </div>

          <div>
            <label htmlFor="goal" className="mb-2 block text-sm font-medium text-foreground">
              Goal
            </label>
            <select
              id="goal"
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value as OnboardingData["goal"])}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm"
            >
              {GOALS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--fit-deep)] py-4 text-base font-bold text-white transition-colors hover:bg-[var(--fit-lilac)] hover:text-[var(--fit-deep)]"
          >
            Calculate Macros & Continue to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
