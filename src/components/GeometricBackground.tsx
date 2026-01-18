"use client";

type PatternVariant = "rhombus" | "isometric" | "diagonal" | "grid" | "hexagon";

interface GeometricBackgroundProps {
  variant?: PatternVariant;
  opacity?: number;
  className?: string;
  children?: React.ReactNode;
}

const patterns: Record<PatternVariant, string> = {
  // Rhombus/Diamond pattern - based on your reference
  rhombus: `
    linear-gradient(135deg, rgba(62, 207, 142, 0.08) 25%, transparent 25%) -10px 0/ 20px 20px,
    linear-gradient(225deg, rgba(62, 207, 142, 0.04) 25%, transparent 25%) -10px 0/ 20px 20px,
    linear-gradient(315deg, rgba(62, 207, 142, 0.08) 25%, transparent 25%) 0px 0/ 20px 20px,
    linear-gradient(45deg, rgba(62, 207, 142, 0.04) 25%, transparent 25%) 0px 0/ 20px 20px
  `,

  // Isometric dot grid - minimal and sophisticated
  isometric: `
    radial-gradient(rgba(62, 207, 142, 0.15) 1px, transparent 1px)
  `,

  // Diagonal lines - clean and structured
  diagonal: `
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 10px,
      rgba(62, 207, 142, 0.05) 10px,
      rgba(62, 207, 142, 0.05) 11px
    )
  `,

  // Subtle grid - corporate and organized
  grid: `
    linear-gradient(rgba(62, 207, 142, 0.05) 1px, transparent 1px),
    linear-gradient(to right, rgba(62, 207, 142, 0.05) 1px, transparent 1px)
  `,

  // Hexagon pattern - geometric and modern
  hexagon: `
    linear-gradient(30deg, rgba(62, 207, 142, 0.06) 12%, transparent 12.5%, transparent 87%, rgba(62, 207, 142, 0.06) 87.5%),
    linear-gradient(150deg, rgba(62, 207, 142, 0.06) 12%, transparent 12.5%, transparent 87%, rgba(62, 207, 142, 0.06) 87.5%),
    linear-gradient(30deg, rgba(62, 207, 142, 0.06) 12%, transparent 12.5%, transparent 87%, rgba(62, 207, 142, 0.06) 87.5%),
    linear-gradient(150deg, rgba(62, 207, 142, 0.06) 12%, transparent 12.5%, transparent 87%, rgba(62, 207, 142, 0.06) 87.5%),
    linear-gradient(60deg, rgba(62, 207, 142, 0.04) 25%, transparent 25.5%, transparent 75%, rgba(62, 207, 142, 0.04) 75%),
    linear-gradient(60deg, rgba(62, 207, 142, 0.04) 25%, transparent 25.5%, transparent 75%, rgba(62, 207, 142, 0.04) 75%)
  `,
};

const patternSizes: Record<PatternVariant, string> = {
  rhombus: "20px 20px",
  isometric: "16px 16px",
  diagonal: "auto",
  grid: "40px 40px",
  hexagon: "50px 87px, 50px 87px, 50px 87px, 50px 87px, 50px 87px, 50px 87px",
};

const patternPositions: Record<PatternVariant, string> = {
  rhombus: "0 0",
  isometric: "0 0",
  diagonal: "0 0",
  grid: "0 0",
  hexagon: "0 0, 0 0, 25px 44px, 25px 44px, 0 0, 25px 44px",
};

export default function GeometricBackground({
  variant = "rhombus",
  opacity = 1,
  className = "",
  children,
}: GeometricBackgroundProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        background: patterns[variant],
        backgroundSize: patternSizes[variant],
        backgroundPosition: patternPositions[variant],
        opacity,
      }}
    >
      {children}
    </div>
  );
}

// Alternative: inline style generator for use in sections
export function getPatternStyle(
  variant: PatternVariant = "rhombus",
  opacity: number = 1
) {
  return {
    background: patterns[variant],
    backgroundSize: patternSizes[variant],
    backgroundPosition: patternPositions[variant],
    opacity,
  };
}
