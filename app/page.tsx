"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
// import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Projects from "./components/Projects";



export default function Home() {
  return (
    <div className=" gap-10 spacey-12 ">
      {/* <Header /> */}
      <Hero />
      <About />
      <Services />
      <Projects />
      <Pricing />
  
    </div>
  );
}
