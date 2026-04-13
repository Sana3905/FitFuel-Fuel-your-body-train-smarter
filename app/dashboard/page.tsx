"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, Dumbbell, Flame, Sparkles } from "lucide-react";
import { RequireAuth } from "@/components/RequireAuth";
import { useAuth } from "@/contexts/AuthContext";

function DashboardContent() {
  const { user } = useAuth();
  const [streak, setStreak] = useState(0);
  const [trainingDone, setTrainingDone] = useState(false);
  const [dietFollowed, setDietFollowed] = useState(false);
  const [streakIncremented, setStreakIncremented] = useState(false);

  const displayName = user?.displayName?.trim() || user?.email?.split("@")[0] || "there";

  const handleCheck = (type: "training" | "diet") => {
    const newTraining = type === "training" ? !trainingDone : trainingDone;
    const newDiet = type === "diet" ? !dietFollowed : dietFollowed;

    if (type === "training") setTrainingDone(!trainingDone);
    if (type === "diet") setDietFollowed(!dietFollowed);

    if (newTraining && newDiet && !streakIncremented) {
      setStreak((s) => s + 1);
      setStreakIncremented(true);
    }
    if ((!newTraining || !newDiet) && streakIncremented) {
      setStreak((s) => Math.max(0, s - 1));
      setStreakIncremented(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <div>
        <h1 className="text-3xl font-bold text-[var(--fit-deep)]">
          Welcome back{displayName !== "there" ? `, ${displayName}` : ""}! Ready to crush your goals today?
        </h1>
      </div>

      <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="text-5xl font-bold tabular-nums text-[var(--fit-deep)]">{streak}</div>
            {streak > 0 && <Flame className="h-8 w-8 animate-pulse text-orange-500" />}
          </div>
          <div>
            <p className="font-semibold text-foreground">Day Streak</p>
            <p className="text-sm text-muted-foreground">Complete both tasks to keep it going</p>
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted">
            <input
              type="checkbox"
              checked={trainingDone}
              onChange={() => handleCheck("training")}
              className="sr-only"
            />
            <div
              className={`flex h-6 w-6 items-center justify-center rounded-lg border-2 transition-colors ${
                trainingDone ? "border-[var(--fit-deep)] bg-[var(--fit-deep)]" : "border-input"
              }`}
            >
              {trainingDone && <CheckCircle2 className="h-4 w-4 text-white" />}
            </div>
            <span className="font-medium">Today&apos;s Training Done</span>
          </label>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-muted/50 p-4 transition-colors hover:bg-muted">
            <input type="checkbox" checked={dietFollowed} onChange={() => handleCheck("diet")} className="sr-only" />
            <div
              className={`flex h-6 w-6 items-center justify-center rounded-lg border-2 transition-colors ${
                dietFollowed ? "border-[var(--fit-deep)] bg-[var(--fit-deep)]" : "border-input"
              }`}
            >
              {dietFollowed && <CheckCircle2 className="h-4 w-4 text-white" />}
            </div>
            <span className="font-medium">Diet Plan Followed</span>
          </label>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-[var(--fit-deep)]">Quick links</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/training"
            className="group rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-teal-50/90 p-8 shadow-sm transition-all hover:shadow-md dark:border-emerald-900/40 dark:from-emerald-950/40 dark:to-teal-950/30"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-inner">
              <Dumbbell className="h-7 w-7" aria-hidden />
            </div>
            <h3 className="mb-1 text-xl font-semibold text-emerald-950 dark:text-emerald-100">Muscle Training</h3>
            <p className="text-sm text-emerald-900/80 dark:text-emerald-200/80">Tap the body map & exercises</p>
          </Link>
          <Link
            href="/meal-plan"
            className="group rounded-2xl border border-violet-200/80 bg-gradient-to-br from-violet-50 to-fuchsia-50/90 p-8 shadow-sm transition-all hover:shadow-md dark:border-violet-900/40 dark:from-violet-950/40 dark:to-fuchsia-950/30"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-white shadow-inner">
              <Sparkles className="h-7 w-7" aria-hidden />
            </div>
            <h3 className="mb-1 text-xl font-semibold text-violet-950 dark:text-violet-100">AI Meal Generator</h3>
            <p className="text-sm text-violet-900/80 dark:text-violet-200/80">Smart plans & calories</p>
          </Link>
          <Link
            href="/journal"
            className="group rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50/90 p-8 shadow-sm transition-all hover:shadow-md dark:border-amber-900/40 dark:from-amber-950/40 dark:to-orange-950/30"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-600 text-white shadow-inner">
              <BookOpen className="h-7 w-7" aria-hidden />
            </div>
            <h3 className="mb-1 text-xl font-semibold text-amber-950 dark:text-amber-100">Fitness Journal</h3>
            <p className="text-sm text-amber-900/80 dark:text-amber-200/80">Log workouts & meals</p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <RequireAuth>
      <DashboardContent />
    </RequireAuth>
  );
}
