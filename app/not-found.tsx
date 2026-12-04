"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import Image from "next/image";

export default function NotFound() {
    return (
        <section className="relative w-full h-dvh flex flex-col items-center justify-center gap-8 px-5">
            <Image
                src="/assets/error_404.svg"
                alt="404 — page not found"
                width={200}
                height={200}
                className="w-48 h-48"
                priority
            />

            <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-100 text-center">
                This page doesn't compile.
            </h1>

            <Button


                className="bg-amber-600 text-black px-6"
                size="lg"
            >
                <Link href="/contact">
                    Contact me
                </Link>

            </Button>
        </section>
    );
}