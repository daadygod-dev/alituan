"use client";
import Image from "next/image";
import { Button, ButtonGroup } from "@heroui/react";
import Link from "next/link";
import { ArrowDownRight, Plus } from '@gravity-ui/icons';
import { Codeac, Firebase, Git, Javascript, Laravel, Mongodb, Mysql, TailwindCss } from '@thesvg/react';
import Marque from "./Marque";
import { motion, useMotionValue, useSpring, useTransform, type Variants } from "framer-motion";

import {
  Nextdotjs,
  React as ReactIcon,
  Postgresql,
  ClaudeCode,
  Arduino,
  Kling,
  React,
  Supabase,
  Neon,
  Docker,
  Typescript,
  Php,
} from "@thesvg/react";

const technologies = [
  { id: 1, name: "Next.js", Icon: Nextdotjs },
  { id: 2, name: "React", Icon: ReactIcon },
  { id: 3, name: "PostgreSQL", Icon: Postgresql },
  { id: 4, name: "Claude Code", Icon: ClaudeCode },
  { id: 5, name: "Arduino IoT", Icon: Arduino },
  { id: 6, name: "Arduino IoT", Icon: Kling },
  { id: 7, name: "Plus More..", Icon: Plus },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const iconContainerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.4 },
  },
};

const iconVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6, y: 10 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: "backOut" },
  },
};

export default function Hero() {
  // Spring-based mouse tracking for the portrait tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20, mass: 0.5 });

  const translateX = useTransform(springX, (v) => v * 15);
  const translateY = useTransform(springY, (v) => v * 15);

  // Wordmark drifts opposite to the portrait for a layered, parallax feel
  const brandX = useTransform(springX, (v) => v * -10);
  const brandY = useTransform(springY, (v) => v * -10);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const MotionButton = motion.create(Button);

  return (
    <>
      <section className="w-full max-w-[95%] md:max-w-[80%] mx-auto py-3 grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-8 lg:gap-12 items-center mb-12 space-y-12 p-0 md:p-8">

        {/* Portrait */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full h-[50vh] sm:h-[60vh] lg:h-[65vh] min-h-[320px] sm:min-h-[380px] lg:min-h-[430px] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
          <motion.div
            className="absolute inset-0 z-10 mask-b-from-70%"
            style={{ x: translateX, y: translateY, scale: 1.05 }}
          >
            <Image
              src="/assets/portraint/portrait.webp"
              alt="Portrait"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"  // confirm this line is still present
              className="object-cover object-center"
            />
          </motion.div>

          <div className="absolute top-6 left-2 md:left-4 z-10 w-24 md:w-28 h-24 md:h-28 text-zinc-800 dark:text-white">
            <svg
              viewBox="0 0 112 112"
              className="absolute inset-0 w-full h-full animate-[spin_25s_linear_infinite] motion-reduce:animate-none"
            >
              <defs>
                <path
                  id="badge-circle"
                  d="M 56,56 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                />
              </defs>
              <text fill="currentColor" fontSize="6" fontWeight="600" letterSpacing="2">
                <textPath href="#badge-circle" startOffset="50%" textAnchor="middle">
                  SOFTWARE ENGINEER • AI ENGINEER •
                </textPath>
              </text>
            </svg>

            <div className="absolute inset-4 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-xl border border-black/10 dark:border-white/30 flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.35),0_4px_20px_rgba(0,0,0,0.15)]">
              <span className="text-3xl font-extrabold tracking-wider text-zinc-900 dark:text-white">
                <ClaudeCode className="h-6 md:h-10 w-6 md:w-10" />
              </span>
            </div>
          </div>

          <motion.h2
            aria-label="ALITUAN"
            style={{ x: brandX, y: brandY }}
            className="pointer-events-none absolute inset-x-0 bottom-2 z-0 flex select-none justify-center"
          >
            {"ALITUAN".split("").map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                aria-hidden
                initial={{ opacity: 0, y: 60, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  delay: 0.2 + i * 0.05,
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 bg-clip-text text-[clamp(2.5rem,11vw,8rem)] font-black leading-none tracking-tight text-transparent drop-shadow-[0_0_24px_rgba(217,119,6,0.35)] dark:from-amber-200 dark:via-amber-400 dark:to-amber-600"
                style={{ WebkitTextStroke: "1.5px rgba(217, 119, 6, 0.8)" }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h2>
        </div>

        {/* Hero Content */}
        <motion.div
          className="hero-text w-full h-full py-6 flex flex-col gap-12 px-4"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div
            variants={itemVariants}
            className="flex-col md:flex md:gap-1.5 items-center flex-wrap gap-2"
          >
            <p className="text-[13px] sm:text-[15px] text-black/50 dark:text-zinc-400 capitalize tracking-wide mr-2">
              5+ Shipped Products
            </p>
            <motion.div
              variants={iconContainerVariants}
              initial="hidden"
              animate="show"
              className="flex items-center gap-1"
            >
              <ButtonGroup>
                {technologies.map(({ id, name, Icon }) => (
                  <MotionButton
                    key={id}
                    variants={iconVariants}
                    whileHover={{ scale: 1.1, y: -2 }}
                    variant="outline"
                    className="border border-zinc-800 dark:border-zinc-200"
                  >
                    <Icon className="w-4 h-4" />
                  </MotionButton>
                ))}
              </ButtonGroup>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants} className="w-full mt-4">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.08] text-neutral-900 dark:text-zinc-100">
              I build the software agencies pitch — and the content that sells it.
            </h2>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-2">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Button className="justify-center items-center flex bg-amber-600 text-black" size="lg">
                <Link href={""} className="flex gap-2.5">
                  Schedule Call
                </Link>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.08, rotate: -45 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <Button className="justify-center items-center flex bg-amber-600 text-black" size="lg" isIconOnly>
                <Link href={"/contact"} className="flex gap-2.5">
                  <ArrowDownRight />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      <section className="w-full max-w-9/10 md:max-w-8/10 border border-zinc-300 dark:border-zinc-700 rounded-2xl justify-self-center my-6 space-y-4 md:mask-r-from-90% md:mask-l-from-90%">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 border-b border-zinc-200 dark:border-zinc-800">
          <div className="p-5 md:p-8 flex flex-row items-center justify-baseline border-b md:border-r border-zinc-600/25 dark:border-zinc-700">
            <p className="text-zinc-700 dark:text-zinc-300">
              Building and supporting software & AI for business, AI film making and UGC.
            </p>
          </div>
          <div className="border-b md:border-r border-zinc-300 dark:border-zinc-700 p-5 md:p-8 flex flex-col gap-3">
            <p className="text-zinc-700 dark:text-zinc-300">Shipped products and UGC videos</p>
            <h3 className="text-3xl md:text-5xl font-extrabold antialiased text-balance text-black dark:text-zinc-100">5+</h3>
          </div>
          <div className="border-none p-5 md:p-8 flex flex-col gap-3">
            <p className="text-zinc-700 dark:text-zinc-300">Years Build and creating.</p>
            <h3 className="text-3xl md:text-5xl font-extrabold antialiased text-balance text-black dark:text-zinc-100">2+</h3>
          </div>
        </div>

        <div className="p-6">
          <Marque speed={25}>
            <div><React className="h-6 w-6" /></div>
            <div><Nextdotjs className="h-6 w-6" /></div>
            <div><Supabase className="h-6 w-6" /></div>
            <div><Neon className="h-6 w-6" /></div>
            <div><Docker className="h-6 w-6" /></div>
            <div><Postgresql className="h-6 w-6" /></div>
            <div><Git className="h-6 w-6" /></div>
            <div><Laravel className="h-6 w-6" /></div>
            <div><ClaudeCode className="h-6 w-6" /></div>
            <div><Kling className="h-6 w-6" /></div>
            <div><Typescript className="h-6 w-6" /></div>
            <div><Javascript className="h-6 w-6" /></div>
            <div><Mongodb className="h-6 w-6" /></div>
            <div><Firebase className="h-6 w-6" /></div>
            <div><TailwindCss className="h-6 w-6" /></div>
          </Marque>
        </div>
      </section>
    </>
  );
}