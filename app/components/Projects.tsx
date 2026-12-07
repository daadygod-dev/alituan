"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, CircleChevronLeftFill, CircleChevronRightFill } from "@gravity-ui/icons";
import { projects } from "@/lib/projects-data";


const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};

const cardVariant = {
    hidden: { opacity: 0, scale: 0.96 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Projects() {
    const scrollerRef = useRef<HTMLDivElement>(null);

    const scrollBy = (dir: 1 | -1) => {
        scrollerRef.current?.scrollBy({ left: dir * 520, behavior: "smooth" });
    };

    return (
        <section className="mx-2 md:mx-6 my-8 md:my-12 py-6 md:py-10 px-0 md:px-5" id="work">
            <div className="flex items-end justify-between gap-6 mb-8 md:mb-10 px-3 md:px-4">
                <div>
                    <h3 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100">
                        Explore projects
                    </h3>
                    <p className="mt-3 text-sm md:text-base text-zinc-600 dark:text-zinc-400 max-w-md">
                        Platforms, dashboards and tools I&apos;ve designed and built.
                    </p>
                </div>
                <div className="hidden sm:flex gap-2 shrink-0">
                    <button
                        onClick={() => scrollBy(-1)}
                        aria-label="Scroll left"
                        className="group w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-zinc-200 dark:hover:bg-zinc-700 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
                    >
                        <CircleChevronLeftFill className="transition-transform duration-300 group-hover:-translate-x-0.5" />
                    </button>
                    <button
                        onClick={() => scrollBy(1)}
                        aria-label="Scroll right"
                        className="group w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-zinc-200 dark:hover:bg-zinc-700 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:focus-visible:outline-zinc-100"
                    >
                        <CircleChevronRightFill className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                </div>
            </div>

            <motion.div
                ref={scrollerRef}
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 px-3 md:px-4 scroll-px-3 md:scroll-px-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {projects.map(({ id, name, company, description, image, slug }) => (
                    <motion.article
                        key={id}
                        variants={cardVariant}
                        className="group relative snap-start shrink-0 w-[85vw] sm:w-[clamp(360px,38vw,580px)] md:w-[clamp(300px,36vw,460px)] md:h-[clamp(380px,62vh,580px)] aspect-[1/1] max-h-[580px] rounded-[2.5rem] overflow-hidden bg-zinc-900 h-[clamp(300px,40dvh,400px)] dark:border dark:border-zinc-800 "
                    >
                        {/* Full-bleed image */}
                        <img
                            src={image}
                            alt={name}
                            className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                        />

                        {/* Dark gradient for text legibility */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />

                        {/* Top row: number badge + label */}
                        <div className="absolute top-6 left-6 right-20 flex items-center gap-3 text-white">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white text-zinc-900 text-xs font-bold">
                                {id}
                            </span>
                            <span className="text-sm font-semibold tracking-wide uppercase truncate">
                                {company}
                            </span>
                        </div>

                        {/* Bottom content */}
                        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
                            <h4 className="text-2xl md:text-4xl font-bold leading-tight">
                                {name}
                            </h4>
                            <p className="mt-3 text-sm md:text-lg text-white/80 leading-relaxed line-clamp-3">
                                {description}
                            </p>
                        </div>

                        {/* Circular arrow button; the link covers the whole card */}
                        <Link
                            href={`/projects/${slug}`}
                            aria-label={`View ${name}`}
                            className="absolute inset-0 z-10 rounded-[2.5rem] focus-visible:outline-none"
                        >
                            <span
                                aria-hidden="true"
                                className="absolute top-5 right-5 flex items-center justify-center w-11 h-11 rounded-full bg-white text-zinc-900 shadow-lg shadow-black/20 transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-amber-600 group-hover:text-black active:scale-95"
                            >
                                <ArrowDownRight className="w-5 h-5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                            </span>
                        </Link>
                    </motion.article>
                ))}
            </motion.div>
        </section>
    );
}