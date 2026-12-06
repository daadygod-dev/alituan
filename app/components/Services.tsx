"use client";

import { useRef, useLayoutEffect, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Chip } from "@heroui/react";
import {
    CircleNumber1Fill,
    CircleNumber2Fill,
    CircleNumber3Fill,
    CircleNumber4Fill,
    CircleNumber5Fill,
    CircleNumber6Fill,
    CircleNumber7Fill,
} from "@gravity-ui/icons";

import Link from "next/link";
import { Button } from "@heroui/react";
import { ArrowDownRight } from '@gravity-ui/icons';
gsap.registerPlugin(ScrollTrigger);

interface Service {
    id: number;
    category: string;
    title: string;
    description: string;
    image: string;
    NumberIcon: React.ComponentType<{ className?: string }>;
}

const services: Service[] = [
    { id: 1, category: "WEB & SOFTWARE", title: "Web & App Development", description: "Responsive, production-ready web apps with clean UI, auth, and the business logic your users rely on.", image: "/assets/services/web-app.webp", NumberIcon: CircleNumber1Fill },
    { id: 2, category: "OPERATIONS", title: "Dashboards", description: "Data-rich dashboards with charts, roles, and workflows that help teams run day-to-day operations.", image: "/assets/services/dashboard.webp", NumberIcon: CircleNumber2Fill },
    { id: 3, category: "INTEGRATIONS", title: "APIs & Payments", description: "REST API design and third-party integrations — payments, video calls, delivery and messaging.", image: "/assets/services/api.webp", NumberIcon: CircleNumber3Fill },
    { id: 4, category: "AI & CONTENT", title: "AI-Powered Content & Video Production", description: "Marketing videos, UGC-style content, ads using AI tooling.", image: "/assets/services/video.webp", NumberIcon: CircleNumber4Fill },
    { id: 5, category: "IT & SUPPORT", title: "IT Infrastructure & Technical Support", description: "CCTV setup, network configuration, business systems businesses run on daily.", image: "/assets/services/network.webp", NumberIcon: CircleNumber5Fill },
    { id: 6, category: "AI & PRODUCT", title: "AI-Assisted Product Development", description: "AI integration into existing or new software products.", image: "/assets/services/assistant.webp", NumberIcon: CircleNumber6Fill },
    { id: 7, category: "SUPPORT", title: "Virtual Assistant / Remote Technical Support", description: "Ongoing technical support work for businesses and teams.", image: "/assets/services/virtual.webp", NumberIcon: CircleNumber7Fill },
];

const END_GAP = 32;

function ServicesDesktop() {
    const sectionRef = useRef<HTMLElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const section = sectionRef.current;
            const viewport = viewportRef.current;
            const track = trackRef.current;
            const bar = barRef.current;
            if (!section || !viewport || !track || !bar) return;

            const getDistance = () => {
                const last = track.lastElementChild as HTMLElement | null;
                if (!last) return 1;
                const lastRightEdge = last.offsetLeft + last.offsetWidth;
                return Math.max(1, lastRightEdge + END_GAP - viewport.clientWidth);
            };

            // One-time reveal as the section locks into its pinned state —
            // not re-triggered per card, not tied to the horizontal scrub.
            gsap.fromTo(
                track.children,
                { opacity: 0, y: 24 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.06,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top top+=1",
                        toggleActions: "play none none reverse",
                    },
                }
            );

            const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: () => `+=${getDistance()}`,
                    pin: true,
                    scrub: 0.8,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            tl.to(track, { x: () => -getDistance() }, 0);
            tl.to(bar, { scaleX: 1 }, 0);
        }, sectionRef);

        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener("load", onLoad);

        return () => {
            window.removeEventListener("load", onLoad);
            ctx.revert();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            id="services"
            className="relative w-full h-dvh overflow-hidden"
        >
            <div className="flex h-full items-center">
                <div className="hidden lg:flex flex-col justify-center shrink-0 w-[30vw] pl-[clamp(1.5rem,6vw,6rem)] pr-8">
                    <Chip
                        color="warning"
                        variant="soft"
                        className="bg-amber-600/35 w-fit flex gap-1.5 items-center mb-6"
                    >
                        + SERVICES
                    </Chip>
                    <h2 className="text-3xl xl:text-4xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                        Software, content, and systems — built to actually work for your business.
                    </h2>
                </div>

                <div ref={viewportRef} className="overflow-hidden flex-1 h-full flex items-center">
                    <div
                        ref={trackRef}
                        className="relative flex w-max gap-6 pl-[clamp(1.5rem,6vw,6rem)] lg:pl-0 will-change-transform"
                    >
                        {services.map(({ id, category, title, description, image, NumberIcon }) => (
                            <article
                                key={id}
                                className="group relative shrink-0 w-[clamp(300px,36vw,460px)] h-[clamp(380px,62vh,620px)] rounded-[2.5rem] overflow-hidden bg-zinc-900"
                            >
                                <img
                                    src={image}
                                    alt={title}
                                    className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-black/10" />

                                <div className="relative h-full flex flex-col justify-between p-6 lg:p-8">
                                    <div className="flex items-center gap-2 text-white/80">
                                        <NumberIcon className="w-5 h-5" />
                                        <span className="text-xs font-semibold tracking-widest uppercase">
                                            {category}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 leading-snug">
                                            {title}
                                        </h3>
                                        <p className="text-sm lg:text-base text-white/80 max-w-[90%]">
                                            {description}
                                        </p>
                                    </div>
                                </div>

                                <Link
                                    href={`/contact?service=${encodeURIComponent(title)}`}
                                    className="absolute top-6 right-6 z-10 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    <Button
                                        isIconOnly
                                        className="
            bg-white/10
            backdrop-blur-xl
            border border-white/20
            shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_4px_16px_rgba(0,0,0,0.25)]
            rounded-full
            text-white
            hover:bg-white/20
            hover:scale-110
            active:scale-95
            transition-all
            duration-300
        "
                                    >
                                        <ArrowDownRight />
                                    </Button>
                                </Link>
                            </article>

                        ))}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-6 left-[clamp(1.5rem,6vw,6rem)] right-[clamp(1.5rem,6vw,6rem)] h-[2px] bg-zinc-300/40 dark:bg-zinc-700/40">
                <div ref={barRef} className="h-full origin-left scale-x-0 bg-amber-600" />
            </div>
        </section >
    );
}

const mobileContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};

const mobileCard = {
    hidden: { opacity: 0, y: 28, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

function ServicesMobile() {
    return (
        <section className="w-full pt-4 pb-12 px-5 space-x-4" id="services-mobile">
            <div className="px-0 mb-6">
                <Chip color="warning" variant="soft" className="bg-amber-600/35 w-fit flex gap-1.5 items-center mb-4">
                    + SERVICES
                </Chip>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                    Software, content, and systems — built to actually work for your business.
                </h2>
            </div>

            <motion.div
                variants={mobileContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-5 px-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
                {services.map(({ id, category, title, description, image, NumberIcon }) => (
                    <motion.div
                        key={id}
                        variants={mobileCard}
                        className="relative snap-center shrink-0 w-[85vw] h-[clamp(300px,40dvh,400px)] max-h-145 rounded-[2.5rem] overflow-hidden bg-zinc-900 focus-within:ring-2 focus-within:ring-amber-600 focus-within:ring-offset-2"
                    >
                        <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-70" />
                        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-black/10" />

                        <div className="relative h-full flex flex-col justify-between p-5">
                            <div className="flex items-center gap-2 text-white/80">
                                <NumberIcon className="w-4 h-4" />
                                <span className="text-xs font-semibold tracking-widest uppercase">{category}</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                                <p className="text-sm text-white/80">{description}</p>
                            </div>
                        </div>

                        <Link
                            href={`/contact?service=${encodeURIComponent(title)}`}
                            className="absolute top-5 right-5 z-10 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            <Button
                                isIconOnly
                                className="
                bg-white/10
                backdrop-blur-xl
                border border-white/20
                shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_4px_16px_rgba(0,0,0,0.25)]
                rounded-full
                text-white
                active:bg-white/25
                active:scale-90
                transition-all
                duration-200
            "
                            >
                                <ArrowDownRight />
                            </Button>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}

export default function Services() {
    const [isMobile, setIsMobile] = useState<boolean | null>(null);

    useEffect(() => {
        const mql = window.matchMedia("(max-width: 1023px)");
        setIsMobile(mql.matches);
        const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mql.addEventListener("change", handler);
        return () => mql.removeEventListener("change", handler);
    }, []);

    if (isMobile === null) return null;

    return isMobile ? <ServicesMobile /> : <ServicesDesktop />;
}