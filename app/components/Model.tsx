// Placements.tsx
"use client";

import { Rocket } from "@gravity-ui/icons";
import { Button, Modal } from "@heroui/react";
import Link from "next/link";
import { CircleArrowDownFill } from "@gravity-ui/icons";

export default function Placements({
    isOpen,
    onOpenChange,
}: {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    return (
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
            <Modal.Backdrop>
                <Modal.Container placement="bottom">
                    <Modal.Dialog className="sm:max-w-90 block md:hidden">
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Icon className="bg-default text-foreground">
                                <Rocket className="size-5" />
                            </Modal.Icon>
                            <Modal.Heading className="text-lg">Menu</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <nav className="flex flex-col gap-1">
                                <Link
                                    href="#about"
                                    className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm py-3 px-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    ABOUT
                                </Link>
                                <Link
                                    href="#services"
                                    className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm py-3 px-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    SERVICES
                                </Link>
                                <Link
                                    href="#work"
                                    className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm py-3 px-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    WORKS
                                </Link>
                                <Link
                                    href="skills"
                                    className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm py-3 px-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    SKILLS
                                </Link>
                                <Link
                                    href="contact"
                                    className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm py-3 px-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    CONTACTS
                                </Link>

                                <Link
                                    href="/samuel_CV.pdf"
                                    download="/samuel_CV.pdf"
                                    className="border-amber-700/50 border rounded-full flex gap-1.5 justify-center items-center text-black dark:text-zinc-100 mt-3 py-2 px-4 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    <CircleArrowDownFill />
                                    Download CV
                                </Link>
                            </nav>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button className="w-full" slot="close">
                                Close
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}