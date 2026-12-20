import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

interface ValuWordmarkProps {
  width?: number;
  color?: string;
  className?: string;
}

/** Exact Valu wordmark geometry from the live app, with its stroke-draw reveal. */
export default function ValuWordmark({ width = 120, color = "currentColor", className = "" }: ValuWordmarkProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const paths = Array.from(svg.querySelectorAll<SVGGeometryElement>("polyline, path"));
    const context = gsap.context(() => {
      paths.forEach((path, index) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: index === 0 ? 0.55 : index === 1 ? 0.7 : 1,
          delay: 0.25 + index * 0.18,
          ease: "power2.inOut",
        });
      });
    }, svg);
    return () => context.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="150 240 990 490"
      aria-label="Valu"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      width={width}
      style={{ display: "block", color }}
      className={className}
    >
      <title>Valu</title>
      <g
        strokeWidth="65"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
      >
        <polyline shapeRendering="geometricPrecision" points="191.2,480 291.2,680 391.2,480" />
        <path shapeRendering="geometricPrecision" d="M889.8,480v100c0,55.2,44.8,100,100,100c55.2,0,100-44.8,100-100V480" />
        <path shapeRendering="geometricPrecision" d="M776.8,280v343.5c0,31.2-25.3,56.5-56.5,56.5s-56.5-25.3-56.5-56.5V580c0-55.2-44.8-100-100-100s-100,44.8-100,100s44.8,100,100,100" />
      </g>
    </svg>
  );
}
