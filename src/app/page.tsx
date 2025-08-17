"use client";
import LightRays from "@/blocks/Backgrounds/LightRays/LightRays";
import Hero from "@/components/Hero";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";
import Image from "next/image";

export default function Home() {
  return (
    <main className=" ">
      <div className="z-10">
        <Hero />
      </div>
    </main>
  );
}
