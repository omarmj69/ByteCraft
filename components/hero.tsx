"use client";

import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Hero3D } from "@/components/hero-3d";

export function Hero() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      {/* animated 3D background */}
      <Hero3D />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal
          direction="up"
          className="max-w-2xl text-center lg:mx-0 lg:text-left"
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {isArabic
              ? "استوديو هندسة مصمم بعناية"
              : "Design-led engineering studio"}
          </span>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {isArabic ? (
              <>
                نبني حلولاً <span className="text-gradient">ويب وجوال</span>{" "}
                حديثة
              </>
            ) : (
              <>
                We Build Modern{" "}
                <span className="text-gradient">Web &amp; Mobile</span>{" "}
                Solutions
              </>
            )}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground lg:mx-0 sm:text-lg">
            {isArabic
              ? "تُبني نكسورا مواقع إلكترونية وتطبيقات ويب وجوال وواجهات برمجة وحلولاً مدعومة بالذكاء الاصطناعي تساعد الشركات الناشئة والمؤسسات على التوسع بثقة."
              : "ByteCraft crafts high-performance websites, web apps, mobile apps, APIs, and AI-powered products that help startups and enterprises scale with confidence."}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#calculator"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-accent-2 px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
            >
              {isArabic ? "احصل على عرض مجاني" : "Get a Free Quote"}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex w-full items-center justify-center rounded-full border border-border bg-transparent px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary sm:w-auto"
            >
              {isArabic ? "شاهد أعمالنا" : "View Our Work"}
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 text-xs text-muted-foreground lg:justify-start">
            <span>
              {isArabic
                ? "موثوق من فرق حول العالم"
                : "Trusted by teams worldwide"}
            </span>
            <span className="h-4 w-px bg-border" />
            <span>
              {isArabic ? "متوسط تقييم 4.9/5" : "Avg. 4.9/5 client rating"}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
