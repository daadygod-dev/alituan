"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button, Chip } from "@heroui/react";
import { ArrowUpRight, Check, CrownDiamond, Sparkles, Dots9 } from "@gravity-ui/icons";
import { cn } from "@/lib/utils";

interface Plan {
    id: number;
    name: string;
    badge: string;
    Icon: React.ComponentType<{ className?: string }>;
    priceLabel: string;
    price: string;
    description: string;
    features: string[];
    cta: string;
    href: string;
    featured?: boolean;
}

const plans: Plan[] = [
    {
        id: 1,
        name: "Starter",
        badge: "Fixed scope",
        Icon: Sparkles,
        priceLabel: "Starting at",
        price: "195,000",
        description:
            "A complete, production-ready website to get your business online properly.",
        features: [
            "Web & app development",
            "Up to 5 pages",
            "Responsive layout",
            "Basic SEO setup",
            "Deployment & hosting setup",
            "Launch support",
        ],
        cta: "Get Starter Plan",
        href: "/contact?plan=starter",
    },
    {
        id: 2,
        name: "Custom",
        badge: "Based on requirements",
        Icon: CrownDiamond,
        priceLabel: "Starts From",
        price: "395,000",
        description:
            "For products that need more than a website — scoped around your workflows.",
        features: [
            "Everything in Starter",
            "Dashboards & admin panels",
            "APIs & payment integrations",
            "AI-assisted product development",
            "AI content & video production",
            "IT infrastructure & technical support",
            "Virtual assistant / ongoing support",
            "Weekly progress reviews",
        ],
        cta: "Schedule call",
        href: "/contact?plan=custom",
        featured: true,
    },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, ease: EASE },
};

export default function Pricing() {
    return (
        <section
            id="pricing"
            aria-labelledby="pricing-heading"
            className="mx-2 md:mx-6 my-8 md:my-12 py-6 md:py-10 px-5 md:px-8"
        >
            <div className="mx-auto max-w-5xl">
                <motion.div
                    {...reveal}
                    className="mb-8 md:mb-12 flex flex-col items-center text-center gap-4"
                >
                    <Chip color="warning" variant="primary">
                        <p className="text-background-inverse">
                            Pricing
                        </p>
                    </Chip>
                    <h2
                        id="pricing-heading"
                        className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight text-balance"
                    >
                        Pricing that fits what you need.
                    </h2>
                    <p className="max-w-xl text-sm md:text-base text-zinc-600 dark:text-zinc-400">
                        A fixed Starter package, or a Custom build scoped around every
                        service I offer.
                    </p>
                </motion.div>

                {/* Macro reveal — the grid animates in as one unit */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 items-stretch"
                >
                    {plans.map((plan, planIndex) => {
                        const Icon = plan.Icon;

                        return (
                            <motion.article
                                key={plan.id}
                                whileHover={{
                                    y: -6,
                                    transition: { type: "spring", stiffness: 260, damping: 24 },
                                }}
                                className={cn(
                                    "group relative flex h-full flex-col overflow-hidden rounded-[2.5rem] border-none p-5",
                                    plan.featured
                                        ? "border-amber-600/40 dark: ring-0 ring-amber-600/30 md:bg-amber-600/15 bg-amber-600/35  "
                                        : "border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 ring-0 ring-zinc-300"
                                )}
                            >
                                <div className="flex flex-col gap-5 p-6 md:p-8">
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                                        <span className="flex items-center gap-2">
                                            <Icon
                                                className={cn(
                                                    "h-5 w-5 shrink-0",
                                                    plan.featured
                                                        ? "text-amber-600"
                                                        : "text-zinc-900 dark:text-zinc-100"
                                                )}
                                            />
                                            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                                                {plan.name}
                                            </h3>
                                        </span>
                                        <span
                                            className={cn(
                                                "rounded-full border border-dashed px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em]",
                                                plan.featured
                                                    ? "border-amber-600/50 text-amber-700 dark:text-amber-500"
                                                    : "border-zinc-400 text-zinc-500 dark:border-zinc-700 dark:text-zinc-400"
                                            )}
                                        >
                                            {plan.badge}
                                        </span>
                                    </div>

                                    <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm">
                                        {plan.description}
                                    </p>

                                    <div className="flex flex-wrap items-end justify-between gap-4 pt-2">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                                {plan.priceLabel}
                                            </span>
                                            <div className="flex items-baseline gap-1.5">
                                                <span className="text-4xl font-extrabold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
                                                    {plan.price}
                                                </span>
                                                <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                                    Rwf
                                                </span>
                                            </div>
                                        </div>

                                        <Link
                                            href={plan.href}
                                            className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                                        >
                                            {plan.featured ? (
                                                <span className="flex items-center gap-2">
                                                    <motion.div
                                                        whileHover={{ scale: 1.03 }}
                                                        whileTap={{ scale: 0.96 }}
                                                    >
                                                        <Button className="flex items-center gap-2 rounded-full bg-amber-600 pl-2 pr-5 font-semibold text-black hover:bg-amber-500 transition-colors duration-300">
                                                            <Image
                                                                src="/assets/portraint/portrait.webp"
                                                                alt=""
                                                                width={26}
                                                                height={26}
                                                                className="h-6.5 w-6.5 rounded-full object-cover"
                                                            />
                                                            {plan.cta}
                                                        </Button>
                                                    </motion.div>
                                                    <motion.span
                                                        whileHover={{ scale: 1.1, rotate: 8 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-600 text-black"
                                                    >
                                                        <ArrowUpRight className="h-4 w-4" />
                                                    </motion.span>
                                                </span>
                                            ) : (
                                                <motion.div
                                                    whileHover={{ scale: 1.03 }}
                                                    whileTap={{ scale: 0.96 }}
                                                >
                                                    <Button className="flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-3 py-1  text-white hover:bg-zinc-800 transition-colors duration-300 dark:bg-white dark:text-zinc-900">
                                                        {plan.cta}
                                                    </Button>
                                                </motion.div>
                                            )}
                                        </Link>
                                    </div>
                                </div>

                                <ul
                                    className={cn(
                                        "grid flex-1 grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 py-3 px-6  md:p-6 rounded-3xl",
                                        plan.featured
                                            ? "bg-amber-600/10"
                                            : "bg-zinc-100 dark:bg-zinc-800/60 "
                                    )}
                                >
                                    {plan.features.map((feature, featureIndex) => (
                                        <motion.li
                                            key={feature}
                                            initial={{ opacity: 0, x: -8 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, amount: 0.5 }}
                                            transition={{
                                                duration: 0.35,
                                                ease: "easeOut",
                                                delay: featureIndex * 0.05,
                                            }}
                                            className="flex items-start gap-2.5 md:text-sm text-[0.8rem]"
                                        >
                                            <span
                                                className={cn(
                                                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                                                    plan.featured
                                                        ? "bg-amber-600 text-black"
                                                        : "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                                                )}
                                            >
                                                <Check className="h-3 w-3" />
                                            </span>
                                            <span className="text-zinc-700 dark:text-zinc-300">
                                                {feature}
                                            </span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.article>
                        );
                    })}
                </motion.div>

                <motion.p
                    {...reveal}
                    className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-400"
                >
                    Prices are in Rwandan Francs. Custom work is quoted after a short
                    discovery call.
                </motion.p>
                <motion.div className="grid items-center justify-center py-6 ">
                    <Button className={"p-4 border border-zinc-300 dark:border-zinc-800 hover:border-amber-600/50 "} variant="outline">
                    <Link href={"/contact"} className="flex gap-2 justify-center items-center">
                      <Dots9 className="text-amber-600" />
                       Estimate a Budget
                       </Link>
                    </Button>
                    
                </motion.div>

            </div>
        </section>
    );
}