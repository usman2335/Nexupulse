import Lottie from "lottie-react";
import animationData from "@/lotties/globe2.json";

import React from "react";
import AnimatedContent from "@/blocks/Animations/AnimatedContent/AnimatedContent";

const HeroRight = () => {
  return (
    <div className="w-1/2">
      <AnimatedContent
        distance={100}
        direction="horizontal"
        reverse={false}
        duration={1.5}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1.1}
        threshold={0.2}
        delay={1}
      >
        <Lottie
          animationData={animationData}
          loop={true}
          style={{ width: "100%", maxWidth: "500px" }}
        />
      </AnimatedContent>
    </div>
  );
};

export default HeroRight;
