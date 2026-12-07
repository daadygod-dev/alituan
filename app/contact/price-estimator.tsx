"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Button, Chip, Label, ListBox, Select } from "@heroui/react";
import {
    ArrowUpRight,
    Check,
    Globe,
    GraduationCap,
    House,
    Minus,
    Plus,
    ShoppingCart,
    Sparkles,
    Wallet,
    Sack
} from "@gravity-ui/icons";
import AnimatedNumber from "./animated-number";
import {
    exchangeRates,
    projectTypes,
    type CurrencyCode,
    type ProjectType,
} from "./pricing";
import { cn } from "@/lib/utils";

const projectIcons: Record<
    string,
    React.ComponentType<{ className?: string }>
> = {
    Sack,
    Wallet,
    GraduationCap,
    House,
    ShoppingCart,
    Sparkles,
    
};

interface PriceEstimatorProps {
    projectType: ProjectType;
    onProjectTypeChange: (id: string) => void;
    selectedFeatureIds: string[];
    onToggleFeature: (id: string) => void;
    pageCount: number;
    onPageCountChange: (count: number) => void;
    currency: CurrencyCode;
    onCurrencyChange: (currency: CurrencyCode) => void;
    estimate: { min: number; max: number };
    onRequestProject: () => void;
}

const labelClass =
    "text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400";

export default function PriceEstimator({
    projectType,
    onProjectTypeChange,
    selectedFeatureIds,
    onToggleFeature,
    pageCount,
    onPageCountChange,
    currency,
    onCurrencyChange,
    estimate,
    onRequestProject,
}: PriceEstimatorProps) {
    const { symbol, rate } = exchangeRates[currency];
    const fractionDigits = currency === "RWF" ? 0 : 2;

    // Display choice: midpoint of the range as the headline "best estimate",
    // with the min-max range kept as supporting context.
    const bestEstimate = Math.round((estimate.min + estimate.max) / 2);
    const convertedBest = bestEstimate * rate;

    const money = (value: number, maximumFractionDigits = 0) =>
        value.toLocaleString("en-US", { maximumFractionDigits });

    const compactRange = (min: number, max: number) =>
        symbol === "$"
            ? `$${money(min * rate)} – $${money(max * rate)}`
            : `${money(min)} – ${money(max)} RWF`;

    return (
        <section
            id="estimator"
            aria-labelledby="estimator-heading"
            className="rounded-[2.5rem] bg-zinc-200 p-6 ring-0 ring-zinc-300 md:p-9 dark:bg-transparent dark:ring-zinc-800"
        >
            <div className="flex flex-col gap-3">
                <Chip
                    color="warning"
                    variant="soft"
                    className="bg-amber-600/35 w-fit flex gap-1.5 items-center"
                >
                    ESTIMATOR
                </Chip>
                <h2
                    id="estimator-heading"
                    className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl dark:text-zinc-100"
                >
                    Estimate your project.
                </h2>
                <p className="max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
                    Pick a category, choose the features you need, and get a
                    working range in RWF or USD.
                </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="flex flex-col gap-7">
                    <fieldset>
                        <legend className={labelClass}>Project type</legend>
                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {projectTypes.map((type) => {
                                const Icon = projectIcons[type.icon] ?? Sack;
                                const isSelected = type.id === projectType.id;

                                return (
                                    <motion.button
                                        key={type.id}
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={() => onProjectTypeChange(type.id)}
                                        whileHover={{ y: -4, scale: 1.02 }}
                                        whileTap={{ scale: 0.97, y: 0 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 320,
                                            damping: 22,
                                        }}
                                        className={cn(
                                            "relative flex flex-col rounded-2xl border-none p-4 text-left transition-colors cursor-pointer",
                                            isSelected
                                                ? "border-amber-600 bg-amber-600/20 dark:border-none dark:bg-amber-600/15"
                                                : "border-zinc-200 bg-white hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-500"
                                        )}
                                    >
                                        <motion.span
                                            aria-hidden="true"
                                            initial={false}
                                            animate={{
                                                opacity: isSelected ? 1 : 0,
                                            }}
                                            transition={{ duration: 0.2 }}
                                            className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-none dark:border-none"
                                        />
                                        <span className="flex items-start  flex-col gap-3 mb-2">
                                            <Icon
                                                className={cn(
                                                    "h-4 w-4 shrink-0",
                                                    isSelected
                                                        ? "text-amber-600 dark:text-amber-500"
                                                        : "text-zinc-500 dark:text-zinc-400"
                                                )}
                                            />
                                            <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                                                {type.name}
                                            </span>
                                        </span>
                                        <span className="mt-1 text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                                            {compactRange(type.priceMin, type.priceMax)}
                                        </span>
                                    </motion.button>
                                );
                            })}
                        </div>
                        <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">
                            {projectType.description}
                        </p>
                    </fieldset>

                    <div>
                        <p className={labelClass}>Features</p>
                        <motion.div layout className="mt-3 flex flex-wrap gap-2">
                            <AnimatePresence mode="popLayout" initial={false}>
                                {projectType.features.map((feature, index) => {
                                    const isSelected = selectedFeatureIds.includes(
                                        feature.id
                                    );

                                    return (
                                        <motion.button
                                            key={feature.id}
                                            layout
                                            type="button"
                                            aria-pressed={isSelected}
                                            onClick={() => onToggleFeature(feature.id)}
                                            initial={{ opacity: 0, scale: 0.9, y: 6 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.9, y: -4 }}
                                            transition={{
                                                duration: 0.22,
                                                delay: index * 0.02,
                                            }}
                                            whileTap={{ scale: 0.94 }}
                                            className={cn(
                                                "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                                                isSelected
                                                    ? "border-amber-600/25 bg-amber-600/5 text-amber-800 dark:border-amber-600/40 dark:text-amber-800"
                                                    : "border-zinc-400 text-zinc-800 hover:border-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-500"
                                            )}
                                        >
                                            {isSelected && <Check className="h-3 w-3" />}
                                            {feature.label}
                                        </motion.button>
                                    );
                                })}
                            </AnimatePresence>
                        </motion.div>
                        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                            Select what you need — each feature nudges the range.
                        </p>
                    </div>

                    <div>
                        <p className={labelClass}>Pages or screens</p>
                        <div className="mt-3 inline-flex items-center gap-1 rounded-full border border-zinc-500 p-1 dark:border-zinc-900">
                            <button
                                type="button"
                                aria-label="Decrease pages"
                                disabled={pageCount <= 1}
                                onClick={() =>
                                    onPageCountChange(Math.max(1, pageCount - 1))
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 disabled:opacity-40 dark:text-zinc-300 dark:hover:bg-zinc-800"
                            >
                                <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span
                                aria-live="polite"
                                className="w-8 text-center text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100"
                            >
                                <AnimatedNumber value={pageCount} />
                            </span>
                            <button
                                type="button"
                                aria-label="Increase pages"
                                disabled={pageCount >= 10}
                                onClick={() =>
                                    onPageCountChange(Math.min(10, pageCount + 1))
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 disabled:opacity-40 dark:text-zinc-300 dark:hover:bg-zinc-800"
                            >
                                <Plus className="h-3.5 w-3.5" />
                            </button>
                        </div>
                        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                            Doesn&apos;t change the estimate yet.
                        </p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-6 rounded-[2rem] bg-zinc-100 p-6 md:p-8 dark:bg-zinc-900"
                >
                    <div>
                        <div className="flex items-start justify-between gap-4">
                            <span className="pt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                                Best estimate
                            </span>

                            <Select
                                aria-label="Display currency"
                                className="w-24"
                                value={currency}
                                onChange={(value) => {
                                    if (value != null) {
                                        onCurrencyChange(String(value) as CurrencyCode);
                                    }
                                }}
                            >
                                <Select.Trigger>
                                    <Select.Value />
                                    <Select.Indicator />
                                </Select.Trigger>
                                <Select.Popover>
                                    <ListBox>
                                        {Object.entries(exchangeRates).map(
                                            ([code]) => (
                                                <ListBox.Item
                                                    key={code}
                                                    id={code}
                                                    textValue={code}
                                                >
                                                    {code}
                                                    <ListBox.ItemIndicator />
                                                </ListBox.Item>
                                            )
                                        )}
                                    </ListBox>
                                </Select.Popover>
                            </Select>
                        </div>

                        <div className="mt-6 flex items-baseline gap-2">
                            {symbol === "$" && (
                                <span className="text-2xl font-extrabold text-zinc-900 md:text-3xl dark:text-zinc-100">
                                    $
                                </span>
                            )}
                            <span className="text-4xl font-extrabold leading-none tracking-tight tabular-nums text-zinc-900 md:text-5xl dark:text-zinc-100">
                                <AnimatedNumber
                                    key={currency}
                                    value={convertedBest}
                                    maximumFractionDigits={fractionDigits}
                                />
                            </span>
                            {symbol !== "$" && (
                                <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                                    RWF
                                </span>
                            )}
                        </div>

                        <p className="mt-2 text-sm tabular-nums text-zinc-500 dark:text-zinc-400">
                            Range: {compactRange(estimate.min, estimate.max)}
                        </p>

                        <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                            Estimate only — the final quote depends on scope.
                            USD uses a placeholder rate (1 USD ≈ 1,300 RWF),
                            not a live quote.
                        </p>
                    </div>

                    <motion.div
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 17,
                        }}
                    >
                        <Button
                            onPress={onRequestProject}
                            className="w-full justify-center gap-2 rounded-full bg-amber-600 font-semibold text-black hover:bg-amber-500"
                        >
                            Request this project
                            <ArrowUpRight className="h-4 w-4" />
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
