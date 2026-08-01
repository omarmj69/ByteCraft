"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "zoom"
  | "blur"
  | "fade";

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  /** delay in ms */
  delay?: number;
  /** duration in ms */
  duration?: number;
  as?: ElementType;
  /** 0-1 fraction of element that must be visible */
  threshold?: number;
  /** replay the animation when it leaves the viewport */
  once?: boolean;
}

const HIDDEN_TRANSFORMS: Record<RevealDirection, string> = {
  up: "translateY(48px)",
  down: "translateY(-48px)",
  left: "translateX(-48px)",
  right: "translateX(48px)",
  zoom: "scale(0.92)",
  blur: "scale(1.04) blur(14px)",
  fade: "none",
};

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 700,
  as = "div",
  threshold = 0.15,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, threshold]);

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : HIDDEN_TRANSFORMS[direction],
    filter: visible ? "none" : direction === "blur" ? "blur(14px)" : "none",
    transitionProperty: "opacity, transform, filter",
    transitionDuration: `${duration}ms`,
    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
    transitionDelay: `${delay}ms`,
    willChange: "opacity, transform",
  };

  const Tag = as as ElementType;

  return (
    <Tag ref={ref} className={cn(className)} style={style}>
      {children}
    </Tag>
  );
}
