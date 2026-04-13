"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Dumbbell, X } from "lucide-react";
import type { MuscleGroup } from "@/lib/exerciseData";
import { exerciseData } from "@/lib/exerciseData";

type ExerciseCardProps = {
  muscle: MuscleGroup;
  onClose: () => void;
};

export function ExerciseCard({ muscle, onClose }: ExerciseCardProps) {
  const exercises = exerciseData[muscle].exercises;
  const [index, setIndex] = useState(0);
  const [imgBroken, setImgBroken] = useState(false);
  const exercise = exercises[index];

  useEffect(() => {
    setImgBroken(false);
  }, [index, muscle, exercise.image]);

  const prev = () => setIndex((i) => (i === 0 ? exercises.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === exercises.length - 1 ? 0 : i + 1));

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="relative aspect-[4/3] w-full bg-muted">
        {imgBroken ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center text-muted-foreground">
            <Dumbbell className="h-14 w-14 opacity-35" aria-hidden />
            <p className="text-sm font-semibold text-foreground">{exercise.name}</p>
            <p className="text-xs">No preview available — follow the steps below.</p>
          </div>
        ) : (
          <Image
            src={exercise.image}
            alt={exercise.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 480px"
            unoptimized
            onError={() => setImgBroken(true)}
          />
        )}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>
        {exercises.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-card/95 backdrop-blur-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {exercises.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all ${i === index ? "w-4 bg-[var(--fit-deep)]" : "w-2 bg-white/70"}`}
            />
          ))}
        </div>
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">{exercise.name}</h2>
          <span className="text-xs tabular-nums text-muted-foreground">
            {index + 1}/{exercises.length}
          </span>
        </div>
        <div className="space-y-3">
          {exercise.numberedSteps && exercise.numberedSteps.length > 0 ? (
            <>
              {exercise.numberedSteps.map((text, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--fit-lilac)]/50 text-xs font-bold text-[var(--fit-deep)]">
                    {i + 1}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
              <div className="flex gap-3 border-t border-border pt-3">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold text-amber-900">
                  !
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Safety</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{exercise.steps.safety}</p>
                </div>
              </div>
            </>
          ) : (
            (["setup", "execution", "safety"] as const).map((step, i) => (
              <div key={step} className="flex gap-3">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--fit-lilac)]/50 text-xs font-bold text-[var(--fit-deep)]">
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold capitalize text-foreground">{step}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{exercise.steps[step]}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
