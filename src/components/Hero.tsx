// src/components/Hero.tsx
"use client";
import TextType from "@/blocks/TextAnimations/TextType/TextType";
import HeroLeft from "./Hero/HeroLeft";
import HeroRight from "./Hero/HeroRight";
import AnimatedContent from "@/blocks/Animations/AnimatedContent/AnimatedContent";

export default function Hero() {
  return (
    <>
      <div className="flex items-center justify-center mt-40">
        <HeroLeft />
        <HeroRight />
      </div>

      <div className="flex justify-center items-center">
        <AnimatedContent
          distance={100} // how far it moves
          direction="vertical"
          reverse={false} // comes from bottom
          duration={1.5}
          ease="power3.out" // smoother entrance
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.05} // lower threshold to trigger earlier
          delay={2}
        >
          <TextType
            text={[
              "Ship software faster, smarter, better.",
              "Turn ideas into impactful products.",
              "Build AI that works for your business.",
              "Websites that engage and convert.",
            ]}
            typingSpeed={20}
            pauseDuration={1000}
            showCursor={true}
            cursorCharacter="_"
            initialDelay={1500}
            className="sm:text-xl md:text-2xl lg:text-xl font-normal tracking-tight text-center md:text-left"
          />
        </AnimatedContent>
      </div>
    </>
  );
}
