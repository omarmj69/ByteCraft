"use client";

import { usePathname } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { Parallax } from "@/components/parallax";

const STATS = {
  en: [
    { value: "250+", label: "Projects completed" },
    { value: "120+", label: "Happy clients" },
    { value: "9", label: "Years of experience" },
    { value: "40+", label: "Technologies mastered" },
  ],
  ar: [
    { value: "250+", label: "مشاريع منجزة" },
    { value: "120+", label: "عملاء سعداء" },
    { value: "9", label: "سنوات خبرة" },
    { value: "40+", label: "تقنيات متقنة" },
  ],
};

export function Stats() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const stats = STATS[locale];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Parallax
        from={30}
        to={-30}
        className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 sm:p-10 lg:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <Reveal key={stat.label} direction="zoom" delay={i * 120}>
            <div className="text-center">
              <p className="text-3xl font-semibold tracking-tight text-gradient sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </Parallax>
    </section>
  );
}
