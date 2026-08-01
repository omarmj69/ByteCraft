"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const FAQS = {
  en: [
    {
      q: "How much does a typical project cost?",
      a: "It depends on scope and complexity. Use the cost calculator above for an instant estimate — most projects range from a few thousand for a landing page to larger investments for custom systems. We provide a detailed proposal after a discovery call.",
    },
    {
      q: "How long does a project take?",
      a: "Timelines vary by scope. A landing page can take a couple of weeks, while a full web or mobile app typically takes 6–10 weeks. We also offer fast and rush delivery options.",
    },
    {
      q: "Do you work with startups and enterprises?",
      a: "Yes. We partner with early-stage startups building their first MVP as well as established companies modernizing or scaling existing products.",
    },
    {
      q: "What technologies do you use?",
      a: "We work with modern, battle-tested stacks — React, Next.js, TypeScript, React Native, Node, and cloud platforms like Vercel and AWS, plus AI tooling when it adds value.",
    },
    {
      q: "Do you provide ongoing support after launch?",
      a: "Absolutely. We offer maintenance plans covering monitoring, updates, performance tuning, and feature development so your product keeps improving.",
    },
    {
      q: "How do we get started?",
      a: "Request a project through the calculator or contact form. We\u2019ll schedule a discovery call, align on scope, and send a tailored proposal within 24 hours.",
    },
  ],
  ar: [
    {
      q: "كم يبلغ متوسط تكلفة المشروع؟",
      a: "يعتمد ذلك على النطاق والتعقيد. استخدم حاسبة التكلفة أعلاه للحصول على تقدير فوري — تتراوح معظم المشاريع من بضعة آلاف لصفحة هبوط إلى استثمارات أكبر للأنظمة المخصصة. سنقدم لك عرضاً مفصلاً بعد مكالمة اكتشاف.",
    },
    {
      q: "كم يستغرق المشروع من الوقت؟",
      a: "تختلف المدد حسب النطاق. قد تستغرق صفحة الهبوط بضعة أسابيع، بينما يستغرق التطبيق الكامل 6–10 أسابيع عادة. نقدم أيضاً خيارات تسليم سريعة وعاجلة.",
    },
    {
      q: "هل تعمل مع الشركات الناشئة والمؤسسات؟",
      a: "نعم. نعمل مع الشركات الناشئة في مراحلها المبكرة لبناء أول منتج MVP، وكذلك مع الشركات القائمة التي تعمل على تحديث منتجاتها أو توسيعها.",
    },
    {
      q: "ما التقنيات التي تستخدمها؟",
      a: "نستخدم مجموعات حديثة ومختبرة — React وNext.js وTypeScript وReact Native وNode ومنصات سحابية مثل Vercel وAWS، بالإضافة إلى أدوات الذكاء الاصطناعي عند إضافة قيمة.",
    },
    {
      q: "هل تقدم دعمًا مستمرًا بعد الإطلاق؟",
      a: "بالتأكيد. نوفر خطط صيانة تشمل المراقبة والتحديثات وتحسين الأداء وتطوير الميزات بحيث يستمر منتجك في التحسن.",
    },
    {
      q: "كيف نبدأ؟",
      a: "اطلب مشروعك عبر الحاسبة أو نموذج التواصل. سنحدد مكالمة اكتشاف ونُبْلِغك بالنطاق ثم نرسل لك عرضاً مخصصاً خلال 24 ساعة.",
    },
  ],
};

export function Faq() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const faqs = FAQS[locale];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-3xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={locale === "ar" ? "الأسئلة" : "FAQ"}
        title={
          locale === "ar" ? "الأسئلة الشائعة" : "Frequently asked questions"
        }
      />

      <div className="mt-12 space-y-3">
        {faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={item.q} direction="up" delay={i * 70}>
              <div className="glass overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-medium sm:text-base">
                    {item.q}
                  </span>
                  <Plus
                    className={cn(
                      "h-4 w-4 shrink-0 text-primary transition-transform duration-300",
                      isOpen && "rotate-45",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
