import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

interface ValuIntroVisualProps {
  size?: number;
  className?: string;
  dark?: boolean;
  field?: boolean;
}

/** Large overlapping-sphere intro visual ported from the live Valu Groceries landing timeline. */
export default function ValuIntroVisual({ size = 520, className = "", dark = false, field = false }: ValuIntroVisualProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spheresGroupRef = useRef<HTMLDivElement>(null);
  const sphereOneRef = useRef<HTMLDivElement>(null);
  const sphereTwoRef = useRef<HTMLDivElement>(null);
  const sphereThreeRef = useRef<HTMLDivElement>(null);
  const groupSize: string | number = field ? "20vw" : size * 0.2;
  const sphereSize: string | number = field ? "8vw" : size * 0.08;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const group = spheresGroupRef.current;
    const s1 = sphereOneRef.current;
    const s2 = sphereTwoRef.current;
    const s3 = sphereThreeRef.current;
    if (!root || !group || !s1 || !s2 || !s3) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const sphereTimeline = gsap.timeline();
      sphereTimeline
        .set([s1, s2, s3], { transformOrigin: "center center", scale: 1 })
        .to(group, { duration: 1, opacity: 1 })
        .to(group, { duration: 1, repeat: -1, rotation: 360, ease: "none" }, -1)
        .to(s3, { duration: 1, scale: 2.4, ease: "quad.inOut", repeat: -1, yoyo: true })
        .to(s1, { duration: 1, scale: 3, ease: "quad.inOut", repeat: -1, yoyo: true }, "-=0.55")
        .to(s2, { duration: 1, scale: 2.6, ease: "quad.inOut", repeat: -1, yoyo: true }, "-=0.60");

      gsap.fromTo(sphereTimeline, { timeScale: 2 }, { duration: 2, timeScale: 0.05 });
      gsap.fromTo(sphereTimeline, { timeScale: 0.05 }, { duration: 10, timeScale: 0.005, delay: 2, repeat: -1, yoyo: true });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className={`valu-intro-visual ${className}`} style={{ width: field ? "100%" : size, height: field ? "100%" : size, position: "relative" }} aria-hidden="true">
      <div className="valu-intro-spheres" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <div ref={spheresGroupRef} className="spheres-group" style={{ position: "absolute", width: groupSize, height: groupSize, top: "50%", left: "50%", opacity: 0, transform: "translate(-50%, -50%) scale(6)", transformOrigin: "50% 50%" }}>
          <div ref={sphereOneRef} style={{ position: "absolute", width: sphereSize, height: sphereSize, top: "calc(50% - 16.6667%)", left: "calc(50% - 33.3333%)", borderRadius: "50%", background: "#729c9c", opacity: 0.4, mixBlendMode: dark ? "screen" : "multiply", transform: "translate(-50%, -50%)" }} />
          <div ref={sphereTwoRef} style={{ position: "absolute", width: sphereSize, height: sphereSize, top: "calc(50% - 16.6667%)", left: "calc(50% + 33.3333%)", borderRadius: "50%", background: "#ad4b20", opacity: 0.2, mixBlendMode: dark ? "screen" : "multiply", transform: "translate(-50%, -50%)" }} />
          <div ref={sphereThreeRef} style={{ position: "absolute", width: sphereSize, height: sphereSize, top: "calc(50% + 33.3333%)", left: "50%", borderRadius: "50%", background: dark ? "#d5d0cc" : "#4f4f4f", opacity: 0.2, mixBlendMode: dark ? "screen" : "multiply", transform: "translate(-50%, -50%)" }} />
        </div>
      </div>
    </div>
  );
}
