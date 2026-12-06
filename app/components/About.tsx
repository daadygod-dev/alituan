"use client";

import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Reuters, Tiktok, TiktokBadge, X } from "@thesvg/react";
import { Button, Chip, Tooltip, ButtonGroup, TooltipArrow } from "@heroui/react";
import { ArrowRightArrowLeft, CircleQuestionFill, Globe, TrashBin, Plus } from '@gravity-ui/icons';
import FloatingBadge from "./FloatingBadge";
import { motion, type Variants } from "framer-motion";


const MotionButton = motion.create(Button);

const containerVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.15, delayChildren: 0.1 },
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

const socialContainerVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.08, delayChildren: 0.6 },
    },
};

const socialIconVariants: Variants = {
    hidden: { opacity: 0, scale: 0.6, y: 10 },
    show: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.4, ease: "backOut" },
    },
};

export default function About() {
    return (
        <section className="h-dvh min-h-fit my-12 space-y-12 space-x-10 p-5 md:p-8" id="about">

            <motion.div
                className="mx-auto justify-center items-center w-full max-w-[80dvw] md:max-w-[50dvw]"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="p-3 mx-auto md:mx-auto text-center my-2">
                    <Chip color="warning" variant="soft" className="bg-amber-600/35 flex gap-1.5 text-center">
                        <CircleQuestionFill />
                        About
                    </Chip>
                </motion.div>
                <motion.h2
                    variants={itemVariants}
                    className="text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.08] text-neutral-900 dark:text-zinc-100"
                >
                    From product to pixels — I ship software and I make the videos that market it.
                </motion.h2>
            </motion.div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 w-full justify-center items-center max-w-[90dvw] md:max-w-8/10 p-5 md:p-8 space-y-6"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants}>
                    <FloatingBadge
                        src="/assets/portraint/portrait.webp"
                        name="ALITUAN DEV."
                        mode="drift"
                        text="AI Engineer & Developer"
                        cordLength={100}
                    />
                </motion.div>

                <div className="text-wrap whitespace-wrap flex flex-col gap-3 w-full max-w-full md:max-w-[45dvw]">
                    <motion.div variants={itemVariants}>
                        <Chip color="default" variant="soft" className="bg-amber-600/25">
                            IT - Karongi College
                        </Chip>
                    </motion.div>

                    <div className="flex flex-col gap-2 space-y-2 mt-4">
                        <motion.p variants={itemVariants} className="text-zinc-800 dark:text-zinc-200">
                            I'm Umuhoza Samuel — Full-Stack Developer, AI Builder, Virtual Assistant
                            and Creator based in Kigali, Rwanda.
                        </motion.p>

                        <motion.p variants={itemVariants} className="text-zinc-700 dark:text-zinc-300">
                            My background blends web and app development with hands-on technical
                            support. I build web platforms, dashboards, and offline-first systems
                            like POS software — and I set up and configure the business systems
                            (CCTV, software, networks) that companies rely on every day.
                        </motion.p>

                        <motion.p variants={itemVariants} className="text-zinc-600 dark:text-zinc-400">
                            My journey as an engineer started in 2023 at Lycée de Muhura, where I
                            began building simple static websites and grew year by year into
                            interactive websites and full business software.
                        </motion.p>

                        <motion.p variants={itemVariants} className="text-zinc-500 dark:text-zinc-400">
                            As AI started reshaping how content gets made — including marketing
                            videos — I began working with different AI tools to create videos for
                            ads and for other content creators.
                        </motion.p>

                        <motion.div
                            className="flex flex-col gap-6"
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.5 }}
                            variants={socialContainerVariants}

                        >
                            <div className="flex flex-col items-start gap-2">
                                <ButtonGroup
                                    variant="tertiary"
                                    className="border border-zinc-800 dark:border-zinc-200 rounded-full  "
                                >
                                    <Tooltip>
                                        <MotionButton variants={socialIconVariants} whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }} className="bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent">
                                            <Link href="https://github.com/daadygod-dev">
                                                <Github variant="mono" className="w-6 h-6 text-zinc-800 dark:text-zinc-200" />
                                            </Link>
                                        </MotionButton>
                                        <Tooltip.Content placement="top" showArrow>
                                            <TooltipArrow />
                                            <p className="text-amber-700 dark:text-amber-400">Github</p>
                                        </Tooltip.Content>
                                    </Tooltip>

                                    <Tooltip>
                                        <MotionButton variants={socialIconVariants} whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }} className="bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent">
                                            <Link href="https://x.com/GoDaddy35729">
                                                <ButtonGroup.Separator />
                                                <X variant="mono" className="w-6 h-6 text-zinc-800 dark:text-zinc-200" />
                                            </Link>
                                        </MotionButton>
                                        <Tooltip.Content placement="top" showArrow>
                                            <TooltipArrow />
                                            <p className="text-amber-700 dark:text-amber-400">X (Twitter)</p>
                                        </Tooltip.Content>
                                    </Tooltip>

                                    <Tooltip>
                                        <MotionButton variants={socialIconVariants} whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }} className="bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent">
                                            <Link href="/">
                                                <ButtonGroup.Separator />
                                                <Linkedin className="w-6 h-6" />
                                            </Link>
                                        </MotionButton>
                                        <Tooltip.Content placement="top" showArrow>
                                            <TooltipArrow />
                                            <p className="text-amber-700 dark:text-amber-400">LinkedIn</p>
                                        </Tooltip.Content>
                                    </Tooltip>

                                    <Tooltip>
                                        <MotionButton variants={socialIconVariants} whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }} className="bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent">
                                            <Link href="/">
                                                <ButtonGroup.Separator />
                                                <TiktokBadge className="w-6 h-6" />
                                            </Link>
                                        </MotionButton>
                                        <Tooltip.Content placement="top" showArrow>
                                            <TooltipArrow />
                                            <p className="text-amber-700 dark:text-amber-400">TikTok</p>
                                        </Tooltip.Content>
                                    </Tooltip>
                                </ButtonGroup>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

        </section>
    );
}