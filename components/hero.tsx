"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute top-24 right-0 h-[360px] w-[360px] rounded-full bg-accent-2/20 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-center lg:text-left">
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
          </div>

          <div className="relative">
            <div className="glass relative overflow-hidden rounded-3xl p-2 shadow-2xl shadow-black/40">
              <Image
                src="/hero-abstract.png"
                alt="Abstract 3D render representing Nexora's software craftsmanship"
                width={900}
                height={900}
                priority
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
            <div className="glass absolute -bottom-5 -left-5 hidden rounded-2xl px-5 py-4 sm:block">
              <p className="text-2xl font-semibold text-gradient">99.9%</p>
              <p className="text-xs text-muted-foreground">Uptime delivered</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
