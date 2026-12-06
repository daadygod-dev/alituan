"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "@gravity-ui/icons";

type Project = {
    id: number;
    name: string;
    company: string;
    year: string;
    description: string;
    image: string;
    href: string;
};

const projects: Project[] = [
    { id: 1, name: "Bravn POS", company: "Bravn Tech", year: "2026", description: "Point-of-sale system for sales, inventory and reporting.", image: "/assets/services/api.webp", href: "/projects/bravn-pos" },
    { id: 2, name: "Bravn Apps Website", company: "Bravn Tech", year: "2026", description: "Marketing website showcasing the Bravn app suite.", image: "/assets/services/video.webp", href: "/projects/bravn-apps" },
    { id: 3, name: "Smart Round Clinic", company: "Miniroot", year: "2026", description: "Clinic management with patient records and appointments.", image: "/assets/projects/smart-round-clinic.png", href: "/projects/smart-round-clinic" },
    { id: 4, name: "UremboHub", company: "Miniroot", year: "2026", description: "Platform for finding and requesting everyday services.", image: "/assets/projects/urembohub.png", href: "/projects/urembohub" },
    { id: 5, name: "Tujyane Travels", company: "Tujyane", year: "2025", description: "Travel booking experience built for easy trip planning.", image: "/assets/projects/tujyane.png", href: "/projects/tujyane" },
    { id: 6, name: "Orvantis Digital", company: "Orvantis Digital", year: "2026", description: "Company website for a digital services studio.", image: "/assets/projects/orvantis.png", href: "/projects/orvantis" },
];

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
        <section className="mx-2 md:mx-6 my-8 md:my-12 py-6 md:py-10">
            <div className="flex items-end justify-between gap-6 mb-8 md:mb-10 px-3 md:px-4">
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
                        className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                    >
                        ‹
                    </button>
                    <button
                        onClick={() => scrollBy(1)}
                        aria-label="Scroll right"
                        className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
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
                className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 px-3 md:px-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {projects.map(({ id, name, company, description, image, href }) => (
                    <motion.article
                        key={id}
                        variants={cardVariant}
                        className="group relative snap-start shrink-0 w-[clamp(360px,38vw,580px)] md:w-[clamp(300px,36vw,460px)] md:h-[clamp(380px,62vh,620px)] aspect-[1/1] max-h-[580px] rounded-[2.5rem] overflow-hidden bg-zinc-900 h-[clamp(300px,40dvh,400px)] "
                    >
                        {/* Full-bleed image */}
                        <img
                            src={image}
                            alt={name}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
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
                            href={href}
                            aria-label={`View ${name}`}
                            className="absolute inset-0 z-10 rounded-[2.5rem] focus-visible:outline-none"
                        >
                            <span className="absolute top-5 right-5 flex items-center justify-center w-11 h-11 rounded-full bg-white/25 backdrop-blur-md border border-white/50 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-zinc-900">
                                <ArrowDownRight className="w-5 h-5" />
                            </span>
                        </Link>
                    </motion.article>
                ))}
            </motion.div>
        </section>
    );
}