"use client";

import { AIMealGen } from "@/components/AIMealGen";
import { RequireAuth } from "@/components/RequireAuth";

export default function MealPlanPage() {
  return (
    <RequireAuth>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <AIMealGen />
      </div>
    </RequireAuth>
  );
}
