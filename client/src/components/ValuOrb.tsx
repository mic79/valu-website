import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

interface ValuOrbProps {
  size?: number;
  className?: string;
  dark?: boolean;
}

/**
 * The Valu orb is shared with the live Groceries app: three overlapping
 * spheres, a continuous rotation, and independent pulse timelines.
 */
export default function ValuOrb({ size = 80, className = "", dark = false }: ValuOrbProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const sphereOneRef = useRef<HTMLDivElement>(null);
  const sphereTwoRef = useRef<HTMLDivElement>(null);
  const sphereThreeRef = useRef<HTMLDivElement>(null);
  const isSmallMark = size <= 40;
  const frameSize = isSmallMark ? 40 : size;
  const viewportSize = isSmallMark ? 70 : size;
  const sphereSize = isSmallMark ? 14 : size * 0.4;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const group = groupRef.current;
    const s1 = sphereOneRef.current;
    const s2 = sphereTwoRef.current;
    const s3 = sphereThreeRef.current;
    if (!root || !group || !s1 || !s2 || !s3) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      gsap.set([group, s1, s2, s3], { clearProps: "all" });
      return;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline();
      const rotationDuration = size > 120 ? 28 : 1;
      const pulseDuration = size > 120 ? 3.2 : 1;

      timeline
        .set([s1, s2, s3], { transformOrigin: "center center", scale: 1 })
        .to(group, { duration: 1, opacity: 1 })
        .to(group, { duration: rotationDuration, repeat: -1, rotation: 360, ease: "none" }, -1)
        .to(s3, { duration: pulseDuration, scale: size > 120 ? 1.35 : 2.4, ease: "quad.inOut", repeat: -1, yoyo: true })
        .to(s1, { duration: pulseDuration, scale: size > 120 ? 1.5 : 3, ease: "quad.inOut", repeat: -1, yoyo: true }, "-=0.55")
        .to(s2, { duration: pulseDuration, scale: size > 120 ? 1.4 : 2.6, ease: "quad.inOut", repeat: -1, yoyo: true }, "-=0.60");

      if (isSmallMark) {
        gsap.to(group, { duration: 1, scale: 1, width: 30, height: 30 });
      }

      if (isSmallMark) {
        gsap.fromTo(timeline, { timeScale: 2 }, { duration: 2, timeScale: 0.05 });
        gsap.fromTo(timeline, { timeScale: 0.05 }, { duration: 10, timeScale: 0.005, delay: 2, repeat: -1, yoyo: true });
      } else {
        gsap.fromTo(timeline, { timeScale: 0.82 }, { duration: 5.5, timeScale: 1.08, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
    }, root);

    return () => context.revert();
  }, [size]);

  return (
    <div ref={rootRef} className={`valu-orb-cluster ${className}`} style={{ width: frameSize, height: frameSize, position: "relative" }} aria-hidden="true">
      <div className="orb-viewport" style={{ position: "absolute", width: viewportSize, height: viewportSize, top: "50%", left: "50%", overflow: isSmallMark ? "hidden" : "visible", transform: "translate(-50%, -50%)" }}>
        <div
          ref={groupRef}
          className="spheres-group"
          style={{
            position: "absolute",
            width: viewportSize,
            height: viewportSize,
            top: "50%",
            left: "50%",
            opacity: 1,
            transform: isSmallMark ? "translate(-50%, -50%) scale(0)" : "translate(-50%, -50%)",
            transformOrigin: "center center",
          }}
        >
        <div
          ref={sphereOneRef}
          className="sphere s1"
          style={{
            width: sphereSize,
            height: sphereSize,
            position: "absolute",
            top: "calc(50% - 16.6667%)",
            left: "calc(50% - 33.3333%)",
            background: "#729c9c",
            opacity: 0.4,
            borderRadius: "50%",
            mixBlendMode: dark ? "screen" : "multiply",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          ref={sphereTwoRef}
          className="sphere s2"
          style={{
            width: sphereSize,
            height: sphereSize,
            position: "absolute",
            top: "calc(50% - 16.6667%)",
            left: "calc(50% + 33.3333%)",
            background: "#ad4b20",
            opacity: 0.2,
            borderRadius: "50%",
            mixBlendMode: dark ? "screen" : "multiply",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          ref={sphereThreeRef}
          className="sphere s3"
          style={{
            width: sphereSize,
            height: sphereSize,
            position: "absolute",
            top: "calc(50% + 33.3333%)",
            left: "50%",
            background: dark ? "#d5d0cc" : "#4f4f4f",
            opacity: 0.2,
            borderRadius: "50%",
            mixBlendMode: dark ? "screen" : "multiply",
            transform: "translate(-50%, -50%)",
          }}
        />
        </div>
      </div>
    </div>
  );
}
