import React from "react";
import SplitText from "@/blocks/TextAnimations/SplitText/SplitText";
import AnimatedContent from "@/blocks/Animations/AnimatedContent/AnimatedContent";
import TextType from "@/blocks/TextAnimations/TextType/TextType";
import ShinyText from "@/blocks/TextAnimations/ShinyText/ShinyText";

const HeroLeft = () => {
  return (
    <section className=" w-full flex items-center justify centerw-full float-left text-foreground px-4 sm:px-6 md:px-20 lg:px-40">
      <div className="w-full md:text-left flex flex-col justify-center h-full">
        <div className=" ">
          <AnimatedContent
            distance={100}
            direction="horizontal"
            reverse={true}
            duration={1.5}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1.1}
            threshold={0.2}
            delay={0.2}
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight accent mb-6 text-center md:text-left">
              Build <span className="text-accent">apps.</span> Build{" "}
              <span className="text-accent">AI.&nbsp;</span>
              <br /> Build <span className="text-accent">impact.</span>
            </h1>
          </AnimatedContent>
          <AnimatedContent
            distance={100}
            direction="horizontal"
            reverse={true}
            duration={1.5}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            scale={1.1}
            threshold={0.2}
            delay={0.2 + 0.4}
          >
            <ShinyText
              className="xs:w-full lg:w-2/3 text-lg sm:text-xl md:text-2xl lg:text-xl font-normal tracking-tight text-center md:text-left "
              speed={3}
              disabled={false}
              text="Full-stack development, AI-powered solutions, and product web pages—crafted to deliver reliable, scalable, and high-impact software for your business."
            ></ShinyText>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};

export default HeroLeft;
