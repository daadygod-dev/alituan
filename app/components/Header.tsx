"use client";

import Image from "next/image";
import Link from "next/link";
import { Button, Tooltip } from "@heroui/react";
import {
    CircleArrowDownFill,
    LayoutSideContent,
    Moon,
    Sun,
} from "@gravity-ui/icons";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "../providers";
import Placements from "./Model";

const navItems = [
    { label: "ABOUT", href: "#about" },
    { label: "SERVICES", href: "#services" },
    { label: "WORKS", href: "#work" },
    { label: "SKILLS", href: "/skills" },
    { label: "CONTACTS", href: "/contact" },
];

const navLinkClass =
    "relative inline-block py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-foreground/60 transition-colors duration-300 hover:text-foreground after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-amber-500 after:transition-all after:duration-300 hover:after:w-full";

const iconButtonClass =
    "flex h-10 w-10 items-center justify-center rounded-full bg-transparent text-zinc-600 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white";

const MotionButton = motion.create(Button);

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { resolvedTheme, setTheme } = useTheme();

    // The icon depends on the resolved theme, which is unknown during SSR.
    // Render the light icon until mounted so hydration matches the server.
    useEffect(() => setMounted(true), []);
    const isDark = mounted && resolvedTheme === "dark";

    const toggleTheme = () =>
        setTheme(resolvedTheme === "dark" ? "light" : "dark");

    return (
        <header className="sticky top-0 z-30 w-full border-b border-black/5 bg-background/80 backdrop-blur-xl dark:border-white/10">
            <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-4 md:px-8 lg:px-12">
                <Link
                    href="/"
                    aria-label="Home"
                    className="flex shrink-0 items-center p-1.5 transition-transform duration-300 hover:scale-105"
                >
                    <Image
                        src="/assets/header-icon.png"
                        alt="Logo"
                        width={160} // match your file's actual aspect ratio
                        height={40} // adjust proportionally to the real file
                        className="h-10 w-auto"
                        priority
                    />
                </Link>

                <nav className="hidden md:flex">
                    <ul className="flex flex-row items-center gap-8">
                        {navItems.map(({ label, href }) => (
                            <li key={label}>
                                <Link href={href} className={navLinkClass}>
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-2 md:gap-3">
                    <Tooltip delay={0}>
                        <Button
                            className={
                                "hidden h-10 items-center justify-center gap-2 rounded-full bg-transparent px-5 text-[13px] font-semibold text-amber-700 transition-all duration-300 will-change-transform hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-zinc-100 hover:text-amber-800 active:scale-95 md:flex dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                            }
                            variant="secondary"
                        >
                            <Link
                                href={"/samuel_CV.pdf"}
                                download={"/samuel_CV.pdf"}
                                className="flex items-center gap-2"
                            >
                                <CircleArrowDownFill />
                                Download CV
                            </Link>
                        </Button>
                        <Tooltip.Content showArrow placement="top">
                            <Tooltip.Arrow />
                            <p className="text-background-inverse">Download resume</p>
                        </Tooltip.Content>
                    </Tooltip>

                    <Tooltip delay={0}>
                        <MotionButton
                            onClick={toggleTheme}
                            aria-label={
                                isDark ? "Switch to light theme" : "Switch to dark theme"
                            }
                            whileHover={{ scale: 1.06, rotate: 8 }}
                            whileTap={{ scale: 0.9, rotate: -8 }}
                            className={iconButtonClass}
                            variant="secondary"
                            isIconOnly
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={isDark ? "moon" : "sun"}
                                    initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                                    exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                                    transition={{ duration: 0.2, ease: "easeOut" }}
                                    className="flex items-center justify-center"
                                >
                                    {isDark ? <Moon /> : <Sun className="hover:animate-spin" />}
                                </motion.span>
                            </AnimatePresence>
                        </MotionButton>
                        <Tooltip.Content showArrow placement="bottom">
                            <Tooltip.Arrow />
                            <p className="text-amber-600">
                                {isDark ? "Switch to light" : "Switch to dark"}
                            </p>
                        </Tooltip.Content>
                    </Tooltip>

                    <Tooltip delay={0}>
                        <MotionButton
                            whileHover={{ scale: 1.06 }}
                            whileTap={{ scale: 0.9 }}
                            className={"flex h-10 w-10 items-center justify-center rounded-full md:hidden"}
                            variant="primary"
                            isIconOnly
                            onClick={() => setIsOpen(true)}
                        >
                            <LayoutSideContent />
                        </MotionButton>

                        {/* render once, outside the icon button */}
                        <Placements isOpen={isOpen} onOpenChange={setIsOpen} />
                        <Tooltip.Content showArrow placement="top">
                            <Tooltip.Arrow />
                            <p className="text-background-inverse">Left Sidebar</p>
                        </Tooltip.Content>
                    </Tooltip>
                </div>
            </div>
        </header>
    );
}
