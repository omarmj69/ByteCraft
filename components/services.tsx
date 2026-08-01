"use client";

import {
  Code2,
  Smartphone,
  Palette,
  Server,
  Sparkles,
  ShoppingCart,
  Wrench,
  Cloud,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const SERVICES = {
  en: [
    {
      icon: Code2,
      title: "Custom Web Development",
      description:
        "Fast, scalable web platforms built with modern frameworks and clean architecture.",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Native and cross-platform iOS & Android apps with delightful UX.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Research-driven, pixel-perfect interfaces that convert and retain users.",
    },
    {
      icon: Server,
      title: "Backend & APIs",
      description:
        "Robust, secure APIs and services engineered for scale and reliability.",
    },
    {
      icon: Sparkles,
      title: "AI Integrations",
      description:
        "LLMs, automation, and intelligent features embedded into your product.",
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Solutions",
      description:
        "High-converting storefronts with seamless checkout and payments.",
    },
    {
      icon: Wrench,
      title: "Website Maintenance",
      description:
        "Ongoing monitoring, updates, and optimization to keep you shipping.",
    },
    {
      icon: Cloud,
      title: "Cloud Deployment",
      description:
        "CI/CD pipelines and cloud infrastructure that scale on demand.",
    },
  ],
  ar: [
    {
      icon: Code2,
      title: "تطوير الويب المخصص",
      description:
        "منصات ويب سريعة وقابلة للتطوير مبنية بأطر حديثة وبنية نظيفة.",
    },
    {
      icon: Smartphone,
      title: "تطوير تطبيقات الجوال",
      description:
        "تطبيقات iOS وAndroid أصلية ومتعددة المنصات مع تجربة مستخدم رائعة.",
    },
    {
      icon: Palette,
      title: "تصميم واجهات وتجربة مستخدم",
      description:
        "واجهات مدروسة بصرياً ومبنية على أبحاث لتحويل الزوار إلى عملاء.",
    },
    {
      icon: Server,
      title: "الواجهة الخلفية والواجهات البرمجية",
      description: "واجهات برمجية قوية وآمنة وخدمات مصممة للتوسع والموثوقية.",
    },
    {
      icon: Sparkles,
      title: "تكاملات الذكاء الاصطناعي",
      description: "نماذج لغوية كبيرة، أتمتة، وميزات ذكية مدمجة داخل منتجك.",
    },
    {
      icon: ShoppingCart,
      title: "حلول التجارة الإلكترونية",
      description: "متاجر عالية التحويل مع إجراءات دفع سلسة ودفع آمن.",
    },
    {
      icon: Wrench,
      title: "صيانة المواقع",
      description: "مراقبة مستمرة وتحديثات وتحسينات للحفاظ على سرعة التقديم.",
    },
    {
      icon: Cloud,
      title: "النشر السحابي",
      description: "خطوط CI/CD وبنية سحابية تتوسع حسب الطلب.",
    },
  ],
};

export function Services() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const items = SERVICES[locale];

  return (
    <section
      id="services"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={locale === "ar" ? "الخدمات" : "Services"}
        title={
          locale === "ar"
            ? "كل ما تحتاجه لبناء منتجك وتوسيع نطاقه"
            : "Everything you need to build & scale"
        }
        description={
          locale === "ar"
            ? "من أول نموذج أولي إلى الإنتاج وما بعده — شريك تقني كامل لك عبر رحلة منتجك."
            : "From first prototype to production and beyond — a full-stack partner for your product journey."
        }
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((service, i) => (
          <Reveal key={service.title} direction="up" delay={(i % 4) * 90}>
            <div className="group glass h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent-2/20 text-primary transition-colors group-hover:from-primary group-hover:to-accent-2 group-hover:text-primary-foreground">
                <service.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
