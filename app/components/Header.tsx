import Image from "next/image";
import Link from "next/link";
import { Button, Tooltip } from "@heroui/react";
import { CircleArrowDownFill, LayoutSideContent } from '@gravity-ui/icons';
import { Sun } from '@gravity-ui/icons';
import Placements from "./Model";
import { useState } from "react";





export default function Header() {

    const [isOpen, setIsOpen] = useState(false);




    return (
        <header className="flex items-center justify-between p-2 md:p-4 bg-white dark:bg-[#1B1F23] place-items-center-safe  w-full md:w-4/5 rounded-full justify-self-center sticky top-0 z-30">
            <div className="justify-center items-baseline p-1.5 flex gap-1.5">
                <Image
                    src="/assets/header-icon.png"
                    alt="Logo"
                    width={160}  // match your file's actual aspect ratio
                    height={40}  // adjust proportionally to the real file
                    className="h-10 w-auto"
                    priority
                />

            </div>
            <div className="p-1.5 space-y-1 hidden md:flex">
                <nav className="flex-1 gap-6  ">
                    <ul className="flex flex-row font-semibold text-zinc-800 text-[12px] gap-8 p-2.5">
                        <li className="">
                            <Link href={"#about"}>
                                ABOUT

                            </Link>
                        </li>
                        <li>
                            <Link href={"#services"}>
                                SERVICES

                            </Link>
                        </li>
                        <li>
                            <Link href={"#work"}>
                                WORKS

                            </Link>
                        </li>
                        <li>
                            <Link href={"skills"}>
                                SKILLS

                            </Link>
                        </li>
                        <li>
                            <Link href={"contact"}>
                                CONTACTS

                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
            <div className="flex gap-2.5 p-1.5 ">
                <Tooltip delay={0}>
                    <Button className={'border-neutral-300 border hidden md:flex gap-1.5 justify-center items-center text-black hover:bg:text-zinc-200  '} variant="secondary" >
                        <Link href={'/samuel_CV.pdf'} download={'/samuel_CV.pdf'} >
                            <CircleArrowDownFill />

                        </Link>
                        Download CV
                    </Button>
                    <Tooltip.Content showArrow placement="top">
                        <Tooltip.Arrow />
                        <p className="text-background-inverse">Download resume</p>
                    </Tooltip.Content>
                </Tooltip>

                {/* <Tooltip delay={0}>
                    <Button className={'border-neutral-300 border-none hidden  gap-1.5 justify-center items-center text-black hover:bg:text-zinc-200  '} variant="secondary" isIconOnly >
                        <Link href={'/samuel_CV.pdf'} download={'/samuel_CV.pdf'} >
                            <CircleArrowDownFill />

                        </Link>

                    </Button>
                    <Tooltip.Content showArrow placement="top">
                        <Tooltip.Arrow />
                        <p className="text-background-inverse">Download resume</p>
                    </Tooltip.Content>
                </Tooltip> */}

                <Tooltip delay={0} >
                    <Button className={'border-neutral-300 border-none flex gap-1.5 justify-center items-center text-black hover:bg:text-zinc-200 '} variant="secondary" isIconOnly>
                        <Sun className="hover:animate-spin" />

                    </Button>
                    <Tooltip.Content showArrow placement="bottom">
                        <Tooltip.Arrow />
                        <p className="text-amber-600">
                            Toggle theme
                        </p>
                    </Tooltip.Content>
                </Tooltip>

                <Tooltip delay={0}>
                    <Button
                       
                        className={'flex md:hidden'}
                        variant="primary" isIconOnly
                        onClick={() => setIsOpen(true)}
                    >
                        <LayoutSideContent />
                    </Button>

                    {/* render once, outside the icon button */}
                    <Placements isOpen={isOpen} onOpenChange={setIsOpen} />
                    <Tooltip.Content showArrow placement="top">
                        <Tooltip.Arrow />
                        <p className="text-background-inverse">Left Sidebar</p>
                    </Tooltip.Content>
                </Tooltip>
            </div>

        </header>

    );
}