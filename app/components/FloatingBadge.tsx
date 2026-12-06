"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

type FloatMode = "pendulum" | "drift" | "sway";

interface FloatingBadgeProps {
  src: string;
  name: string;
  text: string;
  label?: string; // e.g. "DEV.NDANGA"
  mode?: FloatMode;
  cordLength?: number;
}

const floatAnimation: Record<FloatMode, string> = {
  pendulum: "animate-badge-pendulum",
  drift: "animate-badge-drift",
  sway: "animate-badge-sway",
};

export default function FloatingBadge({
  src,
  name,
  text,
  label,
  mode = "pendulum",
  cordLength = 80,
}: FloatingBadgeProps) {
  const [isDragging, setIsDragging] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      drag
      dragConstraints={{ left: -80, right: 80, top: -80, bottom: 80 }}
      dragElastic={0.25}
      dragMomentum={!reduceMotion}
      dragTransition={{
        bounceStiffness: 180,
        bounceDamping: 22,
        power: 0.3,
        timeConstant: 650,
      }}
      whileDrag={{ scale: 1.04 }}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      className="flex cursor-grab touch-none select-none flex-col items-center active:cursor-grabbing"
    >
      {/* Cord + clip + card, all rotating together */}
      <div
        className={`flex flex-col items-center origin-top ${floatAnimation[mode]}`}
        style={{ animationPlayState: isDragging ? "paused" : "running" }}
      >
        {/* Cord */}
        <div
          className="w-[14px] bg-gradient-to-b from-amber-600/20 to-amber-600/50 rounded-t-full"
          style={{ height: `${cordLength}px` }}
        />

        {/* Clip */}
        <div className="w-10 h-4 rounded-md bg-zinc-300 dark:bg-zinc-600 -mb-2 z-10 shadow-sm" />

        {/* Card */}
        <div className="relative flex flex-col items-center gap-3 bg-gradient-to-b from-amber-50 to-amber-200/60 dark:from-zinc-800 dark:to-zinc-900 rounded-3xl shadow-xl p-6 w-[280px] pt-10">
          {label && (
            <span className="absolute top-5 left-6 text-xs font-mono tracking-wider text-amber-700 dark:text-amber-400">
              {label}
            </span>
          )}

          <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white dark:border-zinc-700 shadow-md mt-4">
            <Image src={src} alt={name} fill className="object-cover" />
          </div>

          <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100 text-center">
            {name}
          </span>

          <span className="text-xs font-mono tracking-widest uppercase text-zinc-500 dark:text-zinc-400 text-center pb-2">
            {text}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
