// import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Reuters, Tiktok, TiktokBadge, X } from "@thesvg/react";
import { Button, Chip, Tooltip, ButtonGroup } from "@heroui/react";
import { ArrowRightArrowLeft, CircleQuestionFill, Globe, TrashBin, Plus } from '@gravity-ui/icons';
import FloatingBadge from "./FloatingBadge";



export default function About() {

    return (

        <section className="h-dvh min-h-fit my-12 space-y-12 space-x-10 p-5 md:p-8  " id="about">

            <div className="mx-auto justify-center items-center w-full max-w-[80dvw] md:max-w-[50dvw] ">
                <div className="p-3 mx-auto md:mx-auto text-center my-2">
                    <Chip color="warning" variant="soft" className="bg-amber-600/35 flex gap-1.5 text-center  ">
                        <CircleQuestionFill />
                        About
                    </Chip>
                </div>
                <h2 className="text-2xl md:text-4xl font-abold text-zinc-800 text-center align-super">
                    From product to pixels — I ship software and I make the videos that market it.
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 w-full  justify-center items-center max-w-[90dvw] md:max-w-8/10 p-5 md:p-8 space-y-6 ">
                <div>
                    <FloatingBadge
                        src="/assets/portraint/portrait.webp"
                        name="ALITUAN DEV."
                        mode="drift"
                        text="AI Engineer & Developer"
                        cordLength={100}
                    />
                </div>

                <div className=" text-wrap whitespace-wrap flex flex-col gap-3 w-full max-w-full  md:max-w-[45dvw] ">
                    <div className="">
                        <Chip
                            color="default"
                            variant="soft"
                            className="bg-amber-600/25"
                        >
                            IT - Karongi College
                        </Chip>

                    </div>
                    <div className="flex flex-col gap-2 space-y-2 mt-4 ">
                        <p className="text-zinc-800">
                            I'm Umuhoza Samuel — Full-Stack Developer, AI Builder, Virtual Assistant
                            and Creator based in Kigali, Rwanda.
                        </p>

                        <p className="text-zinc-700">
                            My background blends web and app development with hands-on technical
                            support. I build web platforms, dashboards, and offline-first systems
                            like POS software — and I set up and configure the business systems
                            (CCTV, software, networks) that companies rely on every day.
                        </p>

                        <p className="text-zinc-600 flex ">

                            My journey as an engineer started in 2023 at Lycée de Muhura, where I
                            began building simple static websites



                            and grew year by year into interactive websites and full business
                            software.

                        </p>

                        <p className="text-zinc-500">
                            As AI started reshaping how content gets made — including marketing
                            videos — I began working with different AI tools to create videos for
                            ads and for other content creators.
                        </p>
                        <p className="text-zinc-800 flex gap-1">

                        </p>

                        <div>

                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col items-start gap-2">

                                    <ButtonGroup variant="primary" className={"border border-zinc-300 rounded-full"}>
                                        <Button>
                                            <Link href={"https://github.com/daadygod-dev"} >
                                                <Github className="w-6 h-6" />

                                            </Link>
                                        </Button>
                                        <Button>
                                            <Link href={"https://x.com/GoDaddy35729"} >
                                                <ButtonGroup.Separator />
                                                <X className="w-6 h-6" />

                                            </Link>
                                        </Button>
                                        <Button>
                                            <Link href={"/"} >
                                                <ButtonGroup.Separator />
                                                <Linkedin className="w-6 h-6" />

                                            </Link>
                                        </Button>
                                        <Button>
                                            <Link href={"/"} >
                                                <ButtonGroup.Separator />

                                                <TiktokBadge className="w-6 h-6" />

                                            </Link>
                                        </Button>
                                    </ButtonGroup>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </div>

        </section>

    )

}