"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CUBE_FACES = [
  "rotateY(0deg) translateZ(56px)",
  "rotateY(90deg) translateZ(56px)",
  "rotateY(180deg) translateZ(56px)",
  "rotateY(270deg) translateZ(56px)",
  "rotateX(90deg) translateZ(56px)",
  "rotateX(-90deg) translateZ(56px)",
];

const FACE_STYLE: CSSProperties = {
  background:
    "linear-gradient(135deg, color-mix(in oklch, var(--primary) 30%, transparent), color-mix(in oklch, var(--accent-2) 22%, transparent))",
  backdropFilter: "blur(2px)",
  boxShadow: "0 0 36px color-mix(in oklch, var(--primary) 22%, transparent)",
};

export function Hero3D() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const tilt = tiltRef.current;
    const cube = cubeRef.current;
    if (!scene || !tilt || !cube) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // spinning cube
      gsap.to(cube, {
        rotationX: 360,
        rotationY: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      // rotating rings
      gsap.to(".hero3d-ring", {
        rotationX: 360,
        rotationY: -360,
        duration: 30,
        stagger: 5,
        repeat: -1,
        ease: "none",
      });

      // gentle floating shapes
      gsap.utils.toArray<HTMLElement>(".hero3d-float").forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -28 : 24,
          x: i % 3 === 0 ? 14 : -10,
          rotation: i % 2 === 0 ? 10 : -8,
          duration: 3.4 + (i % 4) * 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.25,
        });
      });

      // scroll parallax + fade of the whole scene
      gsap.to(scene, {
        yPercent: 28,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, tilt);

    return () => ctx.revert();
  }, []);

  // mouse-reactive 3D tilt
  useEffect(() => {
    const tilt = tiltRef.current;
    if (!tilt) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      gsap.to(tilt, {
        rotationY: x * 10,
        rotationX: -y * 8,
        duration: 1.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={sceneRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      {/* ambient glows */}
      <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 animate-glow-pulse rounded-full bg-primary/15 blur-[140px]" />
      <div className="absolute right-0 top-16 h-[360px] w-[360px] animate-glow-pulse rounded-full bg-accent-2/15 blur-[130px] [animation-delay:2s]" />
      <div className="absolute bottom-0 left-0 h-[320px] w-[420px] animate-glow-pulse rounded-full bg-primary/10 blur-[120px] [animation-delay:4s]" />

      <div
        ref={tiltRef}
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* 3D cube */}
        <div
          className="absolute right-[12%] top-[24%] hidden lg:block"
          style={{ perspective: "900px" }}
        >
          <div
            ref={cubeRef}
            className="relative h-28 w-28"
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(-18deg) rotateY(24deg)",
            }}
          >
            {CUBE_FACES.map((transform) => (
              <div
                key={transform}
                className="absolute inset-0 rounded-xl border border-primary/40"
                style={{ transform, ...FACE_STYLE }}
              />
            ))}
          </div>
        </div>

        {/* rotating rings */}
        <div
          className="absolute left-[5%] top-[26%] hidden md:block"
          style={{ perspective: "800px" }}
        >
          <div
            className="hero3d-ring h-40 w-40 rounded-full border-2 border-primary/30"
            style={{
              transformStyle: "preserve-3d",
              boxShadow:
                "inset 0 0 44px color-mix(in oklch, var(--primary) 16%, transparent)",
            }}
          />
        </div>
        <div
          className="absolute bottom-[12%] right-[8%] hidden md:block"
          style={{ perspective: "800px" }}
        >
          <div
            className="hero3d-ring h-52 w-52 rounded-full border border-accent-2/30"
            style={{
              transformStyle: "preserve-3d",
              boxShadow:
                "inset 0 0 60px color-mix(in oklch, var(--accent-2) 12%, transparent)",
            }}
          />
        </div>

        {/* floating glass shards */}
        <div className="hero3d-float glass absolute left-[14%] top-[16%] hidden h-20 w-20 rounded-3xl sm:block" />
        <div className="hero3d-float glass absolute bottom-[18%] left-[32%] hidden h-14 w-14 rounded-2xl sm:block" />
        <div className="hero3d-float glass absolute right-[26%] top-[64%] hidden h-16 w-16 rounded-2xl sm:block" />
        <div className="hero3d-float glass absolute right-[38%] top-[20%] hidden h-10 w-10 rounded-xl sm:block" />

        {/* perspective floor grid */}
        <div
          className="absolute left-1/2 top-[74%] h-[440px] w-[900px] -translate-x-1/2 animate-grid-drift"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in oklch, var(--primary) 24%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--primary) 24%, transparent) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            transformOrigin: "center top",
            maskImage:
              "radial-gradient(ellipse at center, black 15%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 15%, transparent 72%)",
          }}
        />
      </div>
    </div>
  );
}
