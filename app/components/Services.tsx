"use client";

import { useRef, useLayoutEffect, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Chip } from "@heroui/react";
import { CircleNumber2Fill } from "@gravity-ui/icons";

gsap.registerPlugin(ScrollTrigger);

interface Service {
    id: number;
    title: string;
    description: string;
    image: string;
}

const services: Service[] = [
    { id: 1, title: "Web & App development", description: "Responsive, production-ready web apps with clean UI, auth, and the business logic your users rely on.", image: "/assets/services/web-app.webp" },
    { id: 2, title: "Dashboards", description: "Data-rich dashboards with charts, roles, and workflows that help teams run day-to-day operations.", image: "/assets/services/dashboard.webp" },
    { id: 3, title: "APIs & Payments", description: "REST API design and third-party integrations — payments, video calls, delivery and messaging.", image: "/assets/services/api.webp" },
    { id: 4, title: "AI-Powered Content & Video Production", description: "Marketing videos, UGC-style content, ads using AI tooling.", image: "/assets/services/video.webp" },
    { id: 5, title: "IT Infrastructure & Technical Support", description: "CCTV setup, network configuration, business systems businesses run on daily.", image: "/assets/services/network.webp" },
    { id: 6, title: "AI-Assisted Product Development", description: "AI integration into existing or new software products.", image: "/assets/services/assistant.webp" },
    { id: 7, title: "Virtual Assistant / Remote Technical Support", description: "Ongoing technical support work for businesses and teams.", image: "/assets/services/virtual.webp" },
];

// Space left between the last card and the right edge of the screen (px)
const END_GAP = 32;

function ServicesChip() {
    return (
        <div className="p-3 flex justify-center my-2">
            <Chip color="warning" variant="soft" className="bg-amber-600/35 flex gap-1.5 items-center">
                <CircleNumber2Fill />
                Services
            </Chip>
        </div>
    );
}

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

            // Distance to the right edge of the LAST CARD (not the whole track),
            // so no extra padding is counted at the end
            const getDistance = () => {
                const last = track.lastElementChild as HTMLElement | null;
                if (!last) return 1;
                const lastRightEdge = last.offsetLeft + last.offsetWidth;
                return Math.max(1, lastRightEdge + END_GAP - viewport.clientWidth);
            };

            const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                    trigger: section,
                    start: "top top",
                    end: () => `+=${getDistance()}`,
                    pin: true,
                    scrub: 0.8,
                    anticipatePin: 1,
                    invalidateOnRefresh: true, // re-measures on resize
                },
            });

            tl.to(track, { x: () => -getDistance() }, 0);
            tl.to(bar, { scaleX: 1 }, 0);
        }, sectionRef);

        // Images can change the layout once loaded, so measure again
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
            className="relative w-full h-dvh flex flex-col justify-center overflow-hidden mask-l-from-70% mask-r-from-70%"
        >
            <ServicesChip />
            

            <div ref={viewportRef} className="overflow-hidden">
                {/* "relative" makes offsetLeft measure from the track; no right padding on purpose */}
              
                <div
                    ref={trackRef}
                    className="relative flex w-max gap-[clamp(1rem,2vw,2rem)] pl-[clamp(1.5rem,8vw,8rem)] py-4 will-change-transform"
                >
                    
                    {services.map((service) => (
                        <article
                            key={service.id}
                            className="shrink-0 w-[clamp(260px,28vw,360px)]"
                        >
                            <div className="relative w-full h-[clamp(150px,26vh,280px)] rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover mask-b-from-20% mask-b-to-90%"
                                />
                            </div>
                            <div className="mt-3">
                                <h3 className="text-base lg:text-lg xl:text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1 line-clamp-2">
                                    {service.title}
                                </h3>
                                <p className="text-xs lg:text-sm text-zinc-700 dark:text-zinc-300 line-clamp-3">
                                    {service.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* Progress bar */}
            <div className="mx-[clamp(1.5rem,8vw,8rem)] mt-4 h-[2px] bg-zinc-300/50 dark:bg-zinc-700/50">
                <div ref={barRef} className="h-full origin-left scale-x-0 bg-amber-600" />
            </div>
        </section>
    );
}

function ServicesMobile() {
    return (
        <section className="w-full py-12 px-5" id="services-mobile">
            <ServicesChip />
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-5 px-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {services.map((service) => (
                    <div
                        key={service.id}
                        className="snap-center shrink-0 w-[clamp(240px,78vw,360px)]"
                    >
                        <div className="relative w-full h-[clamp(160px,30vh,260px)] rounded-2xl overflow-hidden bg-zinc-200">
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-4 left-4 text-white text-base font-semibold drop-shadow-lg">
                                {service.title}
                            </div>
                        </div>
                        <div className="mt-3">
                            <h3 className="text-lg font-bold text-zinc-900 mb-1">{service.title}</h3>
                            <p className="text-zinc-700 text-sm">{service.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default function Services() {
    const [isMobile, setIsMobile] = useState<boolean | null>(null);

    useEffect(() => {
        const mql = window.matchMedia("(max-width: 767px)");
        setIsMobile(mql.matches);

        const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mql.addEventListener("change", handler);
        return () => mql.removeEventListener("change", handler);
    }, []);

    if (isMobile === null) return null;

    return isMobile ? <ServicesMobile /> : <ServicesDesktop />;
}