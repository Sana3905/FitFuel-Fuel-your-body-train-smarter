"use client";

import { useMemo, useState } from "react";
import { Check, Pencil, RefreshCw, Sparkles, Leaf } from "lucide-react";
import { sumMealCalories } from "@/lib/meal-calories";

const MEAL_EMOJI: Record<string, string> = {
  Breakfast: "🌅",
  Lunch: "🍛",
  Snack: "🥜",
  Dinner: "🌙",
};

const PLANS = [
  {
    label: "Weight Loss",
    meals: [
      { time: "Breakfast", name: "Veg Poha", kcal: 320 },
      { time: "Lunch", name: "2 Missi Rotis, Moong Dal", kcal: 510 },
      { time: "Snack", name: "Roasted Makhana", kcal: 120 },
      { time: "Dinner", name: "Grilled Paneer & Broccoli", kcal: 400 },
    ],
  },
  {
    label: "Muscle Building",
    meals: [
      { time: "Breakfast", name: "Oatmeal & Almonds", kcal: 450 },
      { time: "Lunch", name: "Paneer/Chicken Curry & Brown Rice", kcal: 650 },
      { time: "Snack", name: "Boiled Eggs / Protein Shake", kcal: 180 },
      { time: "Dinner", name: "Soya Chunks Stir-fry", kcal: 500 },
    ],
  },
  {
    label: "Balanced",
    meals: [
      { time: "Breakfast", name: "Paneer Paratha & Chutney", kcal: 380 },
      { time: "Lunch", name: "Rajma Chawal", kcal: 580 },
      { time: "Snack", name: "Apple & Walnuts", kcal: 160 },
      { time: "Dinner", name: "Mixed Veg, Rotis, Yellow Dal", kcal: 480 },
    ],
  },
] as const;

type MealRow = { id: string; time: string; name: string; kcal: number };

function rowsFromPlan(planIndex: number): MealRow[] {
  return PLANS[planIndex].meals.map((m, i) => ({
    id: `${planIndex}-${i}-${m.time}`,
    time: m.time,
    name: m.name,
    kcal: m.kcal,
  }));
}

export function AIMealGen() {
  const [planIndex, setPlanIndex] = useState(0);
  const [meals, setMeals] = useState<MealRow[]>(() => rowsFromPlan(0));
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState("");
  const [draftKcal, setDraftKcal] = useState("");

  const plan = PLANS[planIndex];
  const total = useMemo(() => sumMealCalories(meals), [meals]);

  const regenerate = () => {
    const next = (planIndex + 1) % PLANS.length;
    setPlanIndex(next);
    setMeals(rowsFromPlan(next));
    setEditingId(null);
  };

  const startEdit = (m: MealRow) => {
    setEditingId(m.id);
    setDraftName(m.name);
    setDraftKcal(String(m.kcal));
  };

  const saveEdit = (id: string) => {
    const parsed = parseInt(draftKcal.replace(/\D/g, ""), 10);
    setMeals((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              name: draftName.trim() || row.name,
              kcal: Number.isFinite(parsed) && parsed > 0 ? parsed : row.kcal,
            }
          : row
      )
    );
    setEditingId(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--fit-deep)]">AI Meal Generator</h1>
        <p className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4 shrink-0" />
          AI Model: Gemini 3 Flash • Tailored for Indian Dietary Preferences
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-6">
          <div className="flex items-center gap-3">
            <Leaf className="h-5 w-5 text-[var(--fit-lilac)]" />
            <div>
              <h2 className="font-semibold text-foreground">{plan.label} Plan</h2>
              <p className="text-sm text-muted-foreground">Adjust meals below — total updates automatically.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={regenerate}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-sm font-medium text-[var(--fit-deep)] transition-colors hover:bg-[var(--fit-lilac)]/40"
          >
            <RefreshCw className="h-4 w-4" />
            Regenerate AI Plan
          </button>
        </div>

        <div className="divide-y divide-border/60">
          {meals.map((meal, i) => {
            const isEditing = editingId === meal.id;
            return (
              <div
                key={meal.id}
                className="flex flex-col gap-3 p-6 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:justify-between"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <span className="mr-2 text-base" aria-hidden>
                      {MEAL_EMOJI[meal.time] ?? "🍽️"}
                    </span>
                    {meal.time}
                  </p>
                  {isEditing ? (
                    <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                        aria-label="Food name"
                      />
                      <input
                        type="number"
                        min={1}
                        value={draftKcal}
                        onChange={(e) => setDraftKcal(e.target.value)}
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm sm:w-28"
                        aria-label="Calories"
                      />
                      <button
                        type="button"
                        onClick={() => saveEdit(meal.id)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-[var(--fit-deep)] px-3 py-2 text-sm font-medium text-white hover:bg-[var(--fit-lilac)] hover:text-[var(--fit-deep)]"
                      >
                        <Check className="h-4 w-4" />
                        Save
                      </button>
                    </div>
                  ) : (
                    <p className="mt-0.5 font-medium text-foreground">{meal.name}</p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {!isEditing && (
                    <>
                      <span className="text-sm font-semibold tabular-nums text-[var(--fit-deep)]">{meal.kcal} kcal</span>
                      <button
                        type="button"
                        onClick={() => startEdit(meal)}
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-[var(--fit-lilac)]/40 hover:text-[var(--fit-deep)]"
                        aria-label="Customize meal"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-border bg-[var(--fit-lilac)]/15 px-6 py-5">
          <p className="text-center text-lg font-bold text-[var(--fit-deep)]">
            Total Daily Calories: <span className="tabular-nums">{total}</span> kcal
          </p>
        </div>
      </div>
    </div>
  );
}
