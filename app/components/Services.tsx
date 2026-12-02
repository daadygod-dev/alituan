"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Chip } from "@heroui/react";
import { CircleNumber2Fill } from '@gravity-ui/icons';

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
    { id: 4, title: "AI-Powered Content & Video Productiont", description: "marketing videos, UGC-style content, ads using AI tooling", image: "/assets/services/video.webp" },
    { id: 5, title: "IT Infrastructure & Technical Support", description: "CCTV setup, network configuration, business systems businesses run on daily", image: "/assets/services/network.webp" },
    { id: 6, title: "AI-Assisted Product Development", description: "AI integration into existing or new software products", image: "/assets/services/assistant.webp" },
    { id: 7, title: "Virtual Assistant / Remote Technical Support", description: "ongoing technical support work, mentioned once but not elaborated", image: "/assets/services/virtual.webp" },
];

export default function Services() {
    const containerRef = useRef<HTMLDivElement>(null);
    const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];

            // Scroll distance per service — tune this; longer = slower reveal
            const scrollDistancePerService = 100; // vh units

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: `+=${scrollDistancePerService * (services.length - 1)}%`,
                    scrub: 1, // tie animation directly to scroll position
                    pin: true,
                    anticipatePin: 1,
                },
            });

            panels.forEach((panel, i) => {
                if (i === 0) return; // first panel starts visible, no entrance needed

                // Outgoing panel slides up and fades
                tl.to(
                    panels[i - 1],
                    {
                        yPercent: -100,
                        opacity: 0,
                        ease: "power2.inOut",
                        duration: 1,
                    },
                    i - 1
                );

                // Incoming panel slides up from below into place
                tl.fromTo(
                    panel,
                    { yPercent: 100, opacity: 0 },
                    { yPercent: 0, opacity: 1, ease: "power2.inOut", duration: 1 },
                    i - 1
                );
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full overflow-hidden my-12 space-y-12 space-x-10 p-5 md:p-8"
            style={{ height: "100vh" }}
            id="services"
            
        >
            <div className="p-3 flex justify-center my-2">
                <Chip color="warning" variant="soft" className="bg-amber-600/35 flex gap-1.5 items-center">
                    <CircleNumber2Fill />
                    Services
                </Chip>
            </div>
            {services.map((service, i) => (
                <div
                    key={service.id}
                    ref={(el) => { panelRefs.current[i] = el; }}
                    className="absolute inset-0 w-full h-full flex items-center justify-center"
                    style={{ zIndex: services.length - i }}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto px-8 items-center">
                        <div className="relative w-full h-[50vh] rounded-3xl overflow-hidden bg-zinc-200">
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-full object-cover mask-b-from-20% mask-b-to-90% "
                            />
                            <div className="absolute bottom-6 left-6 dark:text-white text-zinc-800 text-xl font-semibold drop-shadow-lg">
                                {service.title}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
                                {service.title}
                            </h3>
                            <p className="text-zinc-700 text-lg">{service.description}</p>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}