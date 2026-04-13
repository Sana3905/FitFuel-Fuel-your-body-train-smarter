"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { MuscleGroup } from "@/lib/exerciseData";
import { getBodyHotspots } from "@/lib/exerciseData";

/** Matches files in /public: 4-male-front, 3-male-back, 2-female-front, 1-female-back (.jpeg first). */
/** Last entry is a guaranteed public fallback when anatomy assets are not in /public. */
const bodyImages = {
  male: {
    front: ["/4-male-front.jpeg", "/4-male-front.jpg", "/4-male-front.png", "/placeholder.svg"],
    back: ["/3-male-back.jpeg", "/3-male-back.jpg", "/3-male-back.png", "/placeholder.svg"],
  },
  female: {
    front: ["/2-female-front.jpeg", "/2-female-front.jpg", "/2-female-front.png", "/placeholder.svg"],
    back: ["/1-female-back.jpeg", "/1-female-back.jpg", "/1-female-back.png", "/placeholder.svg"],
  },
};

type BodyMapProps = {
  gender: "male" | "female";
  view: "front" | "back";
  selected: MuscleGroup | null;
  onSelect: (muscle: MuscleGroup) => void;
};

export function BodyMap({ gender, view, selected, onSelect }: BodyMapProps) {
  const hotspots = getBodyHotspots(gender, view);
  const candidates = bodyImages[gender][view];
  const [srcIndex, setSrcIndex] = useState(0);
  const imageSrc = candidates[Math.min(srcIndex, candidates.length - 1)] ?? candidates[0];

  useEffect(() => {
    setSrcIndex(0);
  }, [gender, view]);

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="relative aspect-[3/5] overflow-hidden rounded-2xl bg-black">
        <Image
          src={imageSrc}
          alt={`${gender} ${view} anatomy`}
          fill
          className="object-contain object-center"
          sizes="384px"
          priority
          onError={() => setSrcIndex((i) => (i + 1 < candidates.length ? i + 1 : i))}
        />
        {hotspots.map((hs, i) => (
          <button
            key={`${hs.muscle}-${i}`}
            type="button"
            aria-label={hs.label}
            title={hs.label}
            onClick={() => onSelect(hs.muscle)}
            className={`absolute rounded-xl border-2 transition-all duration-200 hover:bg-[var(--fit-lilac)]/35 hover:border-[var(--fit-deep)]/60 ${
              selected === hs.muscle
                ? "border-[var(--fit-deep)] bg-[var(--fit-lilac)]/45 shadow-md"
                : "border-white/25 bg-white/5"
            }`}
            style={{ top: hs.top, left: hs.left, width: hs.width, height: hs.height }}
          />
        ))}
      </div>
    </div>
  );
}
