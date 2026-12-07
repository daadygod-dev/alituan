"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Button,
    ButtonGroup,
    Chip,
    Modal,
    Toast,
    Tooltip,
    TooltipArrow,
    toast,
} from "@heroui/react";
import { Envelope, MapPin, PinFill } from "@gravity-ui/icons";
import { FiPhone } from "react-icons/fi";
import { Github, Linkedin, TiktokBadge, X } from "@thesvg/react";
import PriceEstimator from "./price-estimator";
import ServiceRequestForm from "./service-request-form";
import {
    calculateEstimateRange,
    projectTypes,
    resolveProjectTypeFromService,
    type CurrencyCode,
} from "./pricing";

const MotionButton = motion.create(Button);

function useIsMobile() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mql = window.matchMedia("(max-width: 767px)");
        setIsMobile(mql.matches);
        const handler = (event: MediaQueryListEvent) =>
            setIsMobile(event.matches);
        mql.addEventListener("change", handler);
        return () => mql.removeEventListener("change", handler);
    }, []);

    return isMobile;
}

// Contact values come from lib/resume-context.md (email, phone) and
// About.tsx (Kigali, Rwanda).
const contactRows = [
    {
        
        value: "famousalituan@gmail.com",
        href: "mailto:famousalituan@gmail.com",
        Icon: Envelope,
    },
    {
       
        value: "+250 792 514 536",
        href: "tel:+250792514536",
        Icon: FiPhone,
    },
    {
        // TODO: add a street address here if you want one shown.
        
        value: "Kigali, Rwanda",
        Icon: PinFill,
    },
];

// Icons and URLs copied from About.tsx. LinkedIn and TikTok are still
// placeholders there (href="/"), so they stay placeholders here too.
const socials = [
    {
        label: "Github",
        href: "https://github.com/daadygod-dev",
        icon: (
            <Github
                variant="mono"
                className="h-6 w-6 text-zinc-800 dark:text-zinc-200"
            />
        ),
    },
    {
        label: "X (Twitter)",
        href: "https://x.com/GoDaddy35729",
        icon: <X variant="mono" className="h-6 w-6 text-zinc-800 dark:text-zinc-200" />,
    },
    { label: "LinkedIn", href: "/", icon: <Linkedin className="h-6 w-6" /> },
    { label: "TikTok", href: "/", icon: <TiktokBadge className="h-6 w-6" /> },
];

interface ContactClientProps {
    initialService?: string;
}

export default function ContactClient({ initialService }: ContactClientProps) {
    const [projectTypeId, setProjectTypeId] = useState(
        () => resolveProjectTypeFromService(initialService) ?? projectTypes[0].id
    );
    const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([]);
    const [pageCount, setPageCount] = useState(3);
    const [currency, setCurrency] = useState<CurrencyCode>("RWF");
    const [requestOpen, setRequestOpen] = useState(false);
    const isMobile = useIsMobile();

    const projectType =
        projectTypes.find((type) => type.id === projectTypeId) ?? projectTypes[0];
    const estimate = calculateEstimateRange(projectType, selectedFeatureIds);
    const bestEstimate = Math.round((estimate.min + estimate.max) / 2);

    const handleProjectTypeChange = (id: string) => {
        setProjectTypeId(id);
        // Features belong to a project type; drop stale selections.
        setSelectedFeatureIds([]);
        const next = projectTypes.find((type) => type.id === id);
        toast("Project type selected", { description: next?.name ?? id });
    };

    const toggleFeature = (id: string) => {
        const isSelected = selectedFeatureIds.includes(id);
        const label =
            projectType.features.find((feature) => feature.id === id)?.label ??
            id;

        setSelectedFeatureIds(
            isSelected
                ? selectedFeatureIds.filter((item) => item !== id)
                : [...selectedFeatureIds, id]
        );
        toast(isSelected ? "Feature removed" : "Feature added", {
            description: label,
        });
    };

    const handlePageCountChange = (count: number) => {
        setPageCount(count);
        toast("Pages updated", {
            description: `${count} page${count === 1 ? "" : "s"} or screens · estimate unchanged`,
        });
    };

    const handleCurrencyChange = (next: CurrencyCode) => {
        setCurrency(next);
        toast("Currency switched", { description: next });
    };

    return (
        <div className="flex flex-col gap-6 md:gap-8">
            <header className="max-w-3xl">
                <Chip
                    color="warning"
                    variant="soft"
                    className="bg-amber-600/25 dark:bg-amber-600/15 w-fit flex gap-1.5 items-center"
                >
                    + Contact
                </Chip>
                <h1 className="mt-4 text-3xl font-semibold text-neutral-900 md:text-6xl dark:text-neutral-100">
                    Let&apos;s build something Together.
                </h1>
                <p className="mt-4 max-w-2xl text-base text-neutral-600 dark:text-neutral-400">
                    Websites, AI products and IT support from Kigali, Rwanda.
                    Reach out directly or estimate your project below.
                </p>
            </header>

            <section
                aria-labelledby="contact-details-heading"
                className="rounded-[2.5rem] bg-white p-6 ring-1 ring-zinc-300 md:p-8 dark:bg-zinc-900 dark:ring-0"
            >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between  ">
                    <div>
                        <h2
                            id="contact-details-heading"
                            className="text-xl font-semibold text-zinc-900 md:text-2xl dark:text-zinc-100"
                        >
                            Contact
                        </h2>
                        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                            Reach me directly, or find me online.
                        </p>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:items-end px-3">
                        
                        <ButtonGroup
                            variant="tertiary"
                            className="rounded-full border border-zinc-300 dark:border-zinc-800"
                        >
                            {socials.map(({ label, href, icon }, index) => (
                                <Tooltip key={label}>
                                    <MotionButton
                                        whileHover={{ scale: 1.15, y: -2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="bg-transparent hover:bg-transparent data-[hover=true]:bg-transparent"
                                    >
                                        <Link href={href} aria-label={label}>
                                            {index > 0 && <ButtonGroup.Separator />}
                                            {icon}
                                        </Link>
                                    </MotionButton>
                                    <Tooltip.Content placement="top" showArrow>
                                        <TooltipArrow />
                                        <p className="text-amber-700 dark:text-amber-400">
                                            {label}
                                        </p>
                                    </Tooltip.Content>
                                </Tooltip>
                            ))}
                        </ButtonGroup>
                    </div>
                </div>

                <ul className=" grid grid-cols-1  gap-1 md:gap-3 sm:grid-cols-2 lg:grid-cols-3 ">
                    {contactRows.map(({  value, href, Icon }) => (
                        <li
                            
                            className="flex items-center gap-2 rounded-2xl bg-zinc-100 p-4 dark:bg-transparent"
                        >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-600/10  dark:text-amber-500/45">
                                <Icon className="h-5 w-5" />
                            </span>
                            <div className="min-w-0">
                                
                                {href ? (
                                    <Link
                                        href={href}
                                        className="block truncate text-sm font-medium text-zinc-900 transition-colors hover:text-amber-600 dark:text-zinc-100 dark:hover:text-amber-400"
                                    >
                                        {value}
                                    </Link>
                                ) : (
                                    <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                                        {value}
                                    </p>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <PriceEstimator
                projectType={projectType}
                onProjectTypeChange={handleProjectTypeChange}
                selectedFeatureIds={selectedFeatureIds}
                onToggleFeature={toggleFeature}
                pageCount={pageCount}
                onPageCountChange={handlePageCountChange}
                currency={currency}
                onCurrencyChange={handleCurrencyChange}
                estimate={estimate}
                onRequestProject={() => setRequestOpen(true)}
            />

            <Modal.Backdrop
                isOpen={requestOpen}
                onOpenChange={setRequestOpen}
                variant="blur"
            >
                <Modal.Container
                    placement={isMobile ? "bottom" : "center"}
                    size="lg"
                    scroll="inside"
                >
                    <Modal.Dialog
                        aria-labelledby="request-heading"
                        className="p-0 md:max-w-4xl"
                    >
                        <Modal.Header className="flex flex-row items-center justify-between gap-4 px-6 pb-2 pt-5">
                            <Modal.Heading className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                                Request a service
                            </Modal.Heading>
                            <Modal.CloseTrigger className="static" />
                        </Modal.Header>
                        <Modal.Body className="p-0">
                            <div className="[&>section]:rounded-none [&>section]:bg-transparent [&>section]:p-0 [&>section]:ring-0">
                                <ServiceRequestForm
                                    projectTypeId={projectTypeId}
                                    onProjectTypeChange={handleProjectTypeChange}
                                    estimateRwf={bestEstimate}
                                    currency={currency}
                                    selectedAddOnIds={selectedFeatureIds}
                                />
                            </div>
                        </Modal.Body>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>

            <Toast.Provider placement="top end" />
        </div>
    );
}
