"use client";

import { usePathname } from "next/navigation";
import {
  Code2,
  Gauge,
  Search,
  ShieldCheck,
  Cpu,
  HeartHandshake,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const REASONS = {
  en: [
    {
      icon: Code2,
      title: "Clean Code",
      desc: "Maintainable, well-documented codebases built to last and easy to extend.",
    },
    {
      icon: Gauge,
      title: "Fast Performance",
      desc: "Optimized for speed with Core Web Vitals in mind on every build.",
    },
    {
      icon: Search,
      title: "SEO Optimized",
      desc: "Search-friendly architecture that helps you rank and get discovered.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Architecture",
      desc: "Security best practices baked into every layer of your product.",
    },
    {
      icon: Cpu,
      title: "Modern Technologies",
      desc: "A future-proof stack using the latest, battle-tested frameworks.",
    },
    {
      icon: HeartHandshake,
      title: "Long-term Support",
      desc: "A reliable partner beyond launch, invested in your growth.",
    },
  ],
  ar: [
    {
      icon: Code2,
      title: "كود نظيف",
      desc: "قواعد برمجية قابلة للصيانة ومكتوبة بشكل جيد ومصممة للبقاء وقابلة للتوسعة.",
    },
    {
      icon: Gauge,
      title: "أداء سريع",
      desc: "محسن للسرعة مع مراعاة مؤشرات الأداء الأساسية في كل بناء.",
    },
    {
      icon: Search,
      title: "محسن SEO",
      desc: "بنية صديقة لمحركات البحث تساعدك على الترتيب والاكتشاف.",
    },
    {
      icon: ShieldCheck,
      title: "بنية آمنة",
      desc: "أفضل ممارسات الأمان مُدمجة في كل طبقة من منتجك.",
    },
    {
      icon: Cpu,
      title: "تقنيات حديثة",
      desc: "مكدس مستقبلي يستخدم أحدث الأطر المختبرة.",
    },
    {
      icon: HeartHandshake,
      title: "دعم طويل الأمد",
      desc: "شريك موثوق بعد الإطلاق ومستثمر في نموك.",
    },
  ],
};

export function WhyChooseUs() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const reasons = REASONS[locale];

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow={locale === "ar" ? "لماذا نكسورا" : "Why Nexora"}
        title={
          locale === "ar"
            ? "مصمم ليكون الشريك الذي تظل معه"
            : "Built to be the partner you keep"
        }
        description={
          locale === "ar"
            ? "نمزج الحرفية والسرعة والموثوقية لتقديم برمجيات تدفع أعمالك إلى الأمام."
            : "We combine craftsmanship, speed, and reliability to deliver software that moves your business forward."
        }
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, i) => (
          <Reveal
            key={reason.title}
            direction={i % 2 === 0 ? "up" : "right"}
            delay={(i % 3) * 90}
          >
            <div className="glass flex h-full gap-4 rounded-2xl p-6 transition-colors hover:border-primary/40">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <reason.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold">{reason.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {reason.desc}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
