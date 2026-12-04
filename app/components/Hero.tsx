"use client";
import Image from "next/image";
import { Button, ButtonGroup, } from "@heroui/react";
import Link from "next/link";
import { ArrowDownRight, Plus } from '@gravity-ui/icons';
import { Codeac, Firebase, Git, Javascript, Laravel, Mongodb, Mysql, TailwindCss } from '@thesvg/react';
import { useState, useRef, type MouseEvent } from "react";
import Marque from "./Marque";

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
  {
    id: 1,
    name: "Next.js",
    Icon: Nextdotjs,
  },
  {
    id: 2,
    name: "React",
    Icon: ReactIcon,
  },
  {
    id: 3,
    name: "PostgreSQL",
    Icon: Postgresql,
  },
  {
    id: 4,
    name: "Claude Code",
    Icon: ClaudeCode,
  },
  {
    id: 5,
    name: "Arduino IoT",
    Icon: Arduino,
  },
  {
    id: 6,
    name: "Arduino IoT",
    Icon: Kling,
  },
  {
    id: 7,
    name: "Plus More..",
    Icon: Plus,
  },
];

export default function Hero() {

  const imageRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPosition({
      x: x * 15,
      y: y * 15,
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <>
      <section className="w-full max-w-[95%] md:max-w-[80%] mx-auto py-3 grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-8 lg:gap-12 items-center mb-12 space-y-12 p-0 md:p-8">

        {/* Portrait */}
        <div
          ref={imageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full h-[65vh] min-h-[430px] rounded-[2rem] overflow-hidden bg-zinc-200 dark:bg-zinc-800 mask-b-from-60% ">
          <Image
            src="/assets/portraint/portrait.webp"
            alt="Portrait"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-center"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(1.05)`,
              transition: "transform 200ms ease-out",
            }}
          />



          <div className="absolute top-6 left-2 md:left-4 z-10  w-24 md:w-28  h-24 md:h-28 text-zinc-800 dark:text-white">

            {/* Rotating curved text */}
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

              <text
                fill="currentColor"
                fontSize="6"
                fontWeight="600"
                letterSpacing="2"
              >
                <textPath
                  href="#badge-circle"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  SOFTWARE ENGINEER • AI ENGINEER •
                </textPath>
              </text>
            </svg>

            {/* Liquid glass center */}
            <div className="
    absolute inset-4 rounded-full
    bg-white/20 dark:bg-black/20
    backdrop-blur-xl
    border border-black/10 dark:border-white/30
    flex items-center justify-center
    shadow-[inset_0_1px_2px_rgba(255,255,255,0.35),0_4px_20px_rgba(0,0,0,0.15)]
  ">
              <span className="text-3xl font-extrabold tracking-wider text-zinc-900 dark:text-white">
                <ClaudeCode className=" h-6 md:h-10 w-6  md:w-10" />
              </span>
            </div>

          </div>
          <div className="absolute bottom-2 left-20 ">
            <h2 className="font-bold text-5xl md:text-8xl  antialiased text-center  text-amber-600/10  ">
              ALITUAN
            </h2>
          </div>


        </div>

        {/* Hero Content */}
        <div className="hero-text w-full h-full py-6 flex flex-col gap-12 px-4  ">

          {/* Technologies */}
          <div className="flex-col md:flex md:gap-1.5 items-center flex-wrap gap-2">
            <p className="text-[13px] sm:text-[15px] text-black/50 capitalize tracking-wide mr-2">
              5+ Shipped Products
            </p>


            <div className="flex items-center gap-1">

              <ButtonGroup>
                {technologies.map(({ id, name, Icon }) => (
                  <Button
                    variant="outline"
                    className={"border border-amber-600/30"}
                    key={id}

                  >
                    <Icon className="w-4 h-4" />
                  </Button>
                ))}

              </ButtonGroup>



            </div>
          </div>

          {/* Heading */}
          <div className="w-full mt-4 ">
            <h2 className="text-2xl sm:text-4xl  font-semibold tracking-tight leading-[1.08] text-neutral-900">
              I build the software agencies pitch — and the content that sells it.
            </h2>
          </div>
          <div className="flex gap-2  ">
            <Button className={"justify-center items-center flex bg-amber-600 text-black "} size="lg" >
              <Link href={""} className="flex gap-2.5 ">
                Schedule Call


              </Link>
            </Button>


            <Button className={"justify-center items-center flex bg-amber-600 text-black "} size="lg" isIconOnly >
              <Link href={"/contact"} className="flex gap-2.5 hover:rotate-[-45] transition-all duration-100 ">

                <ArrowDownRight />

              </Link>


            </Button>

          </div>


        </div>
      </section>
      <section className="w-full max-w-9/10 md:max-w-8/10 border border-zinc-300 rounded-2xl justify-self-center my-6 space-y-4 md:mask-r-from-90% md:mask-l-from-90%">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 border-b border-zinc-200 ">
          <div className="p-5 md:p-8 flex flex-row items-center justify-baseline  border-b md:border-r border-zinc-600/25">
            <p className="text-zinc-700 dark:text-zinc-300">
              Building and supporting software & AI for business, AI film making and UGC.
            </p>

          </div>
          <div className="border-b md:border-r border-zinc-300 p-5 md:p-8 flex flex-col gap-3 ">
            <p className="text-zinc-700 dark:text-zinc-300">
              Shipped products and UGC videos
            </p>
            <h3 className="text-3xl md:text-5xl font-extrabold antialiased text-balance text-black">
              5+

            </h3>


          </div>

          <div className="border-none p-5 md:p-8 flex flex-col gap-3 ">
            <p className="text-zinc-700 dark:text-zinc-300">
              Years Build and creating.
            </p>
            <h3 className="text-3xl md:text-5xl font-extrabold antialiased text-balance text-black">
              2+

            </h3>


          </div>

        </div>
        <div className="p-6 ">
          <Marque speed={25} >
            <div>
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

          </Marque>
        </div>


      </section>
    </>
  );
}
