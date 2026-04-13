"use client";

import Link from "next/link";
import { Dumbbell, Sparkles, Target, Zap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <section className="relative overflow-hidden bg-[#faf9fc]">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--fit-lilac)]/15 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4 py-24 text-center md:py-32">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[var(--fit-lilac)]/30 px-4 py-1.5 text-sm font-medium text-[var(--fit-deep)]">
            <Sparkles className="h-4 w-4" />
            AI-Powered Fitness Platform
          </div>
          <h1 className="mt-8 text-4xl font-bold leading-tight text-balance text-[var(--fit-deep)] md:text-5xl lg:text-6xl">
            Master Your Fitness with FitFuel
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
            AI-Powered Nutrition & Interactive Training
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/dashboard"
              className="rounded-xl bg-[var(--fit-deep)] px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[var(--fit-lilac)] hover:text-[var(--fit-deep)]"
            >
              Go to Dashboard
            </Link>
            {user ? (
              <Link
                href="/training"
                className="rounded-xl border-2 border-[var(--fit-deep)] bg-white px-8 py-3 text-base font-semibold text-[var(--fit-deep)] transition-colors hover:bg-[var(--fit-lilac)]/40"
              >
                View Muscle Map
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Smart Streak Tracking",
              desc: "Daily streaks for training and diet consistency.",
            },
            {
              icon: Dumbbell,
              title: "Interactive Muscle Map",
              desc: "Tap muscle groups for exercises and form guides.",
            },
            {
              icon: Zap,
              title: "AI Meal Generator",
              desc: "Indian meal plans tailored to your goals.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--fit-lilac)]/40">
                <f.icon className="h-6 w-6 text-[var(--fit-deep)]" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
