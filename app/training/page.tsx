"use client";

import { useEffect, useState } from "react";
import { BodyMap } from "@/components/BodyMap";
import { ExerciseCard } from "@/components/ExerciseCard";
import { RequireAuth } from "@/components/RequireAuth";
import { useAuth } from "@/contexts/AuthContext";
import { getProfileExtras } from "@/lib/auth-storage";
import type { MuscleGroup } from "@/lib/exerciseData";

function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex gap-1 rounded-xl bg-muted p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
            value === o.value
              ? "bg-[var(--fit-deep)] text-white shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function TrainingContent() {
  const { user } = useAuth();
  const [gender, setGender] = useState<"male" | "female">("male");
  const [view, setView] = useState<"front" | "back">("front");
  const [selected, setSelected] = useState<MuscleGroup | null>(null);

  useEffect(() => {
    if (!user) return;
    const ex = getProfileExtras(user.id);
    if (ex?.gender === "male" || ex?.gender === "female") setGender(ex.gender);
  }, [user]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12">
      <div>
        <h1 className="text-3xl font-bold text-[var(--fit-deep)]">Interactive Muscle Map</h1>
        <p className="mt-1 text-muted-foreground">
          Tap highlighted regions on your anatomy image. Female view uses female reference photos; back view includes hamstrings and calves.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <ToggleGroup
          options={[
            { value: "male" as const, label: "Male" },
            { value: "female" as const, label: "Female" },
          ]}
          value={gender}
          onChange={setGender}
        />
        <ToggleGroup
          options={[
            { value: "front" as const, label: "Front" },
            { value: "back" as const, label: "Back" },
          ]}
          value={view}
          onChange={setView}
        />
      </div>

      <div className="grid items-start gap-8 md:grid-cols-2">
        <BodyMap gender={gender} view={view} selected={selected} onSelect={setSelected} />
        <div>
          {selected ? (
            <ExerciseCard muscle={selected} onClose={() => setSelected(null)} />
          ) : (
            <div className="rounded-2xl border border-border bg-card p-12 text-center text-muted-foreground">
              Select a muscle group on the map to see exercises
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TrainingPage() {
  return (
    <RequireAuth>
      <TrainingContent />
    </RequireAuth>
  );
}
