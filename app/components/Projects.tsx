"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@heroui/react";
import { ArrowDownRight } from "@gravity-ui/icons";
import {
    CircleNumber1Fill,
    CircleNumber2Fill,
    CircleNumber3Fill,
    CircleNumber4Fill,
    CircleNumber5Fill,
    CircleNumber6Fill,
} from "@gravity-ui/icons";

type Project = {
    id: number;
    name: string;
    company: string;
    year: string;
    image: string;
    href: string;
    NumberIcon: React.ComponentType<{ className?: string }>;
};

const projects: Project[] = [
    { id: 1, name: "Bravn POS", company: "Bravn Tech", year: "2026", image: "/assets/services/api.webp", href: "/projects/bravn-pos", NumberIcon: CircleNumber1Fill },
    { id: 2, name: "Bravn Apps Website", company: "Bravn Tech", year: "2026", image: "/assets/services/video.webp", href: "/projects/bravn-apps", NumberIcon: CircleNumber2Fill },
    { id: 3, name: "Smart Round Clinic", company: "Miniroot", year: "2026", image: "/assets/projects/smart-round-clinic.png", href: "/projects/smart-round-clinic", NumberIcon: CircleNumber3Fill },
    { id: 4, name: "UremboHub", company: "Miniroot", year: "2026", image: "/assets/projects/urembohub.png", href: "/projects/urembohub", NumberIcon: CircleNumber4Fill },
    { id: 5, name: "Tujyane Travels", company: "Tujyane", year: "2025", image: "/assets/projects/tujyane.png", href: "/projects/tujyane", NumberIcon: CircleNumber5Fill },
    { id: 6, name: "Orvantis Digital", company: "Orvantis Digital", year: "2026", image: "/assets/projects/orvantis.png", href: "/projects/orvantis", NumberIcon: CircleNumber6Fill },
];

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};

const cardVariant = {
    hidden: { opacity: 0, scale: 0.94 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
    const scrollerRef = useRef<HTMLDivElement>(null);

    const scrollBy = (dir: 1 | -1) => {
        scrollerRef.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
    };

    return (
        <section className="bg-[var(--color-amber-600)]/40 mx-2 md:mx-6 rounded-3xl p-5 md:p-10 my-8 md:my-12">
            <div className="flex items-end justify-between gap-6 mb-8 md:mb-10 ">
                <div>
                    <h3 className="text-3xl md:text-5xl font-bold text-zinc-900">
                        Explore projects
                    </h3>
                    <p className="mt-3 text-sm md:text-base text-zinc-600 max-w-md">
                        Platforms, dashboards and tools I&apos;ve designed and built.
                    </p>
                </div>
                <div className="hidden sm:flex gap-2 shrink-0">
                    <button
                        onClick={() => scrollBy(-1)}
                        aria-label="Scroll left"
                        className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber-600)]"
                    >
                        ‹
                    </button>
                    <button
                        onClick={() => scrollBy(1)}
                        aria-label="Scroll right"
                        className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber-600)]"
                    >
                        ›
                    </button>
                </div>
            </div>

            <motion.div
                ref={scrollerRef}
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 md:-mx-10 md:px-10 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {projects.map(({ id, name, company, year, image, href, NumberIcon }) => (
                    <motion.article
                        key={id}
                        variants={cardVariant}
                        className="relative snap-start shrink-0 w-[clamp(300px,36vw,460px)] rounded-3xl overflow-hidden border border-zinc-200 bg-white focus-within:ring-2 focus-within:ring-[var(--color-amber-600)] focus-within:ring-offset-2"
                    >
                        <motion.div
                            className="relative aspect-[16/10] bg-zinc-100 overflow-hidden"
                            whileHover="hover"
                            initial="rest"
                        >
                            <motion.img
                                src={image}
                                alt={name}
                                className="absolute inset-0 w-full h-full object-cover"
                                variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
                                transition={{ duration: 0.45, ease: "easeOut" }}
                            />
                        </motion.div>

                        <div className="flex flex-col justify-between p-6 lg:p-7">
                            <div className="flex items-center gap-2 text-[var(--color-amber-600)] mb-4">
                                <NumberIcon className="w-5 h-5" />
                                <span className="text-xs font-semibold tracking-widest uppercase">
                                    {company}
                                </span>
                            </div>

                            <div>
                                <h4 className="text-xl lg:text-2xl font-bold text-zinc-900 mb-1 leading-snug">
                                    {name}
                                </h4>
                                <p className="text-sm text-zinc-500">{year}</p>
                            </div>
                        </div>

                        <Link
                            href={href}
                            className="absolute top-5 right-5 z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber-600)] rounded-full"
                        >
                            <Button
                                isIconOnly
                                className="bg-white/80 backdrop-blur-xl border border-zinc-200 shadow-[0_4px_16px_rgba(0,0,0,0.12)] rounded-full text-zinc-900 hover:bg-white transition-colors duration-300"
                            >
                                <ArrowDownRight />
                            </Button>
                        </Link>
                    </motion.article>
                ))}
            </motion.div>
        </section>
    );
}