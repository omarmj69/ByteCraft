"use client";

import {
  Search,
  ClipboardList,
  PenTool,
  Code2,
  TestTube,
  Rocket,
  LifeBuoy,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const STEPS = {
  en: [
    {
      icon: Search,
      title: "Discovery",
      desc: "We learn your goals, users, and constraints.",
    },
    {
      icon: ClipboardList,
      title: "Planning",
      desc: "Scope, architecture, and a clear roadmap.",
    },
    {
      icon: PenTool,
      title: "Design",
      desc: "Wireframes and polished, on-brand interfaces.",
    },
    {
      icon: Code2,
      title: "Development",
      desc: "Clean, tested code shipped in fast iterations.",
    },
    {
      icon: TestTube,
      title: "Testing",
      desc: "QA, performance, and security hardening.",
    },
    {
      icon: Rocket,
      title: "Deployment",
      desc: "Smooth launch with CI/CD and monitoring.",
    },
    {
      icon: LifeBuoy,
      title: "Support",
      desc: "Ongoing maintenance and improvements.",
    },
  ],
  ar: [
    {
      icon: Search,
      title: "الاكتشاف",
      desc: "نتعرف على أهدافك والمستخدمين والقيود.",
    },
    {
      icon: ClipboardList,
      title: "التخطيط",
      desc: "النطاق، المعمارية، وخريطة طريق واضحة.",
    },
    {
      icon: PenTool,
      title: "التصميم",
      desc: "رسومات أولية وواجهات نهائية متقنة.",
    },
    {
      icon: Code2,
      title: "التطوير",
      desc: "كود نظيف ومختبر يُسحب في تكرارات سريعة.",
    },
    { icon: TestTube, title: "الاختبار", desc: "ضمان الجودة والأداء والأمان." },
    {
      icon: Rocket,
      title: "الإطلاق",
      desc: "إطلاق سلس مع CI/CD ومراقبة مستمرة.",
    },
    {
      icon: LifeBuoy,
      title: "الدعم",
      desc: "صيانة وتحسينات مستمرة بعد الإطلاق.",
    },
  ],
};

export function Process() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const steps = STEPS[locale];

  return (
    <section
      id="process"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={locale === "ar" ? "العملية" : "Process"}
        title={
          locale === "ar"
            ? "مسار موثوق من الفكرة إلى الإطلاق"
            : "A proven path from idea to launch"
        }
        description={
          locale === "ar"
            ? "تدفق شفاف وتعاوني يتيح لك متابعة كل مرحلة بشكل كامل."
            : "A transparent, collaborative workflow that keeps you in the loop at every stage."
        }
      />

      <div className="relative mt-16">
        {/* connecting line (desktop) */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
        />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-7 lg:gap-4">
          {steps.map((step, i) => (
            <Reveal
              key={step.title}
              as="li"
              direction="up"
              delay={i * 70}
              className="relative flex flex-col items-start lg:items-center lg:text-center"
            >
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent-2 text-primary-foreground shadow-lg shadow-primary/20">
                <step.icon className="h-5 w-5" />
              </div>
              <span className="mt-4 text-xs font-medium uppercase tracking-wider text-primary">
                Step {i + 1}
              </span>
              <h3 className="mt-1 text-sm font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground lg:px-1">
                {step.desc}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
