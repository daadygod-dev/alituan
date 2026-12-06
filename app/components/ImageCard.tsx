"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
    ArrowDownRight,
    CircleNumber1Fill,
    CircleNumber2Fill,
    CircleNumber3Fill,
    CircleNumber4Fill,
    CircleNumber5Fill,
    CircleNumber6Fill,
    CircleNumber7Fill,
} from "@gravity-ui/icons";

const NUMBER_ICONS = [
    CircleNumber1Fill,
    CircleNumber2Fill,
    CircleNumber3Fill,
    CircleNumber4Fill,
    CircleNumber5Fill,
    CircleNumber6Fill,
    CircleNumber7Fill,
];

type ImageCardProps = {
    number: number; // 1–7
    label: string;
    title: string;
    description: string;
    image: string;
    href: string;
    className?: string; // e.g. "snap-start" / "snap-center" from the parent scroller
    variants?: Variants; // optional framer-motion entrance variants
};

/**
 * One card, one size, everywhere.
 * - Ratio is fixed (4:5), so shape never changes between breakpoints
 * - Width is the only thing that changes: 85vw (max 420px) below lg, clamp above lg
 * - lg matches the JS breakpoint used by Services (max-width: 1023px)
 */
export default function ImageCard({
    number,
    label,
    title,
    description,
    image,
    href,
    className = "",
    variants,
}: ImageCardProps) {
    const NumberIcon = NUMBER_ICONS[number - 1];

    return (
        <motion.article
            variants={variants}
            className={`group relative shrink-0 aspect-[4/5] w-[min(85vw,420px)] lg:w-[clamp(340px,34vw,460px)] rounded-[2.5rem] overflow-hidden bg-zinc-900 ${className}`}
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-black/10" />

            <div className="relative h-full flex flex-col justify-between p-6 lg:p-8">
                <div className="flex items-center gap-2 text-white/80 pr-14">
                    {NumberIcon && <NumberIcon className="w-5 h-5 shrink-0" />}
                    <span className="text-xs font-semibold tracking-widest uppercase truncate">
                        {label}
                    </span>
                </div>

                <div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 leading-snug">
                        {title}
                    </h3>
                    <p className="text-sm lg:text-base text-white/80 max-w-[90%] line-clamp-3">
                        {description}
                    </p>
                </div>
            </div>

            {/* Whole card is the link; the glass circle is just the visual cue */}
            <Link
                href={href}
                aria-label={title}
                className="absolute inset-0 z-10 rounded-[2.5rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
                <span className="absolute top-5 right-5 lg:top-6 lg:right-6 flex items-center justify-center w-10 h-10 rounded-full text-white bg-white/10 backdrop-blur-xl border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_4px_16px_rgba(0,0,0,0.25)] transition-colors duration-300 group-hover:bg-white/25">
                    <ArrowDownRight />
                </span>
            </Link>
        </motion.article>
    );
}