"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Parallax } from "@/components/parallax";

const TESTIMONIALS = {
  en: [
    {
      quote:
        "Nexora rebuilt our platform from the ground up and delivered ahead of schedule. The quality and attention to detail were exceptional.",
      name: "Sarah Chen",
      role: "CEO, Fintrail",
      initials: "SC",
    },
    {
      quote:
        "The team felt like an extension of our own. They understood our vision instantly and turned it into a product our users love.",
      name: "Marcus Reid",
      role: "Founder, Lumen",
      initials: "MR",
    },
    {
      quote:
        "Their AI integration transformed how our customers interact with us. Response times dropped and satisfaction went up dramatically.",
      name: "Priya Nair",
      role: "CPO, Aria",
      initials: "PN",
    },
    {
      quote:
        "Clean code, clear communication, and real business impact. Nexora is the most reliable engineering partner we have worked with.",
      name: "David Okoro",
      role: "CTO, Pulse",
      initials: "DO",
    },
  ],
  ar: [
    {
      quote:
        "أعاد نكسورا منصتنا من الصفر وقدّمها قبل الموعد المحدد. الجودة والاهتمام بالتفاصيل كانت استثنائية.",
      name: "سارة تشن",
      role: "الرئيس التنفيذي، Fintrail",
      initials: "SC",
    },
    {
      quote:
        "شعرنا أن الفريق جزء من فريقنا. فهم رؤيتنا فوراً وحولها إلى منتج يعشقونه مستخدمونا.",
      name: "ماركوس ريد",
      role: "المؤسس، Lumen",
      initials: "MR",
    },
    {
      quote:
        "غيّر تكامل الذكاء الاصطناعي طريقة تفاعل عملائنا معنا. انخفضت أوقات الاستجابة وارتفعت الرضا بشكل ملحوظ.",
      name: "برايا ناير",
      role: "رئيس المنتجات، Aria",
      initials: "PN",
    },
    {
      quote:
        "كود نظيف، تواصل واضح، وأثر فعلي على العمل. نكسورا هو شريك الهندسة الأكثر موثوقية الذي عملنا معه.",
      name: "ديفيد أوكورو",
      role: "الرئيس التقني، Pulse",
      initials: "DO",
    },
  ],
};

export function Testimonials() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const testimonials = TESTIMONIALS[locale];
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const go = (dir: number) =>
    setIndex(
      (prev) => (prev + dir + testimonials.length) % testimonials.length,
    );

  return (
    <section className="relative overflow-hidden py-24">
      <Parallax
        from={-80}
        to={60}
        className="pointer-events-none absolute left-1/2 top-0 -z-10 -translate-x-1/2"
      >
        <div
          aria-hidden="true"
          className="h-[400px] w-[600px] rounded-full bg-accent-2/10 blur-[150px]"
        />
      </Parallax>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={locale === "ar" ? "الشهادات" : "Testimonials"}
          title={
            locale === "ar"
              ? "محبوب من قبل المؤسسين وفرق المنتجات"
              : "Loved by founders & product teams"
          }
        />

        <Reveal direction="zoom" duration={800}>
          <div className="glass mt-14 rounded-3xl p-8 sm:p-12">
          <Quote className="h-10 w-10 text-primary/40" />
          <div className="mt-4 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-primary text-primary" />
            ))}
          </div>
          <blockquote className="mt-5 text-balance text-xl font-medium leading-relaxed sm:text-2xl">
            &ldquo;{active.quote}&rdquo;
          </blockquote>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent-2 text-sm font-semibold text-primary-foreground">
                {active.initials}
              </div>
              <div>
                <p className="text-sm font-semibold">{active.name}</p>
                <p className="text-sm text-muted-foreground">{active.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          </div>
        </Reveal>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index
                  ? "w-6 bg-primary"
                  : "w-1.5 bg-border hover:bg-muted-foreground",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
