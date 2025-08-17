"use client";

import React from "react";
import GradientText from "@/blocks/TextAnimations/GradientText/GradientText";

const Logo = () => {
  return (
    <GradientText
      colors={["#111827", "#6B7280", "#F59E0B", "#FBBF24", "#F59E0B"]}
      animationSpeed={3}
      showBorder={false}
      className="text-4xl font-heading font-bold"
    >
      Nexupulse
    </GradientText>
  );
};

export default Logo;
