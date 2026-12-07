import type { Metadata } from "next";
import ContactClient from "./contact-client";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Contact Samuel Umuhoza for web development, AI services or IT support in Kigali, Rwanda. Estimate a project and send a service request.",
    alternates: {
        canonical: "/contact",
    },
    openGraph: {
        title: "Contact",
        description:
            "Contact Samuel Umuhoza for web development, AI services or IT support in Kigali, Rwanda.",
        type: "website",
    },
};

export default async function ContactPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const rawService = params.service;
    const service = Array.isArray(rawService) ? rawService[0] : rawService;

    return (
        <main className="mx-auto w-full max-w-7xl px-5 py-10 md:px-8 md:py-16">
            <ContactClient
                key={service ?? "default"}
                initialService={service}
            />
        </main>
    );
}
