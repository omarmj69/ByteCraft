"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Check,
  Clock,
  LayoutTemplate,
  Globe,
  ShoppingCart,
  LayoutDashboard,
  Smartphone,
  Boxes,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Parallax } from "@/components/parallax";

type ProjectType = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  base: number;
  weeks: number;
  perPage: number;
  pageLabel: string;
};

const PROJECT_TYPES: Record<"en" | "ar", ProjectType[]> = {
  en: [
    {
      id: "landing",
      label: "Landing Page",
      icon: LayoutTemplate,
      base: 1200,
      weeks: 2,
      perPage: 300,
      pageLabel: "sections",
    },
    {
      id: "business",
      label: "Business Website",
      icon: Globe,
      base: 2500,
      weeks: 3,
      perPage: 350,
      pageLabel: "pages",
    },
    {
      id: "ecommerce",
      label: "E-commerce",
      icon: ShoppingCart,
      base: 6000,
      weeks: 6,
      perPage: 400,
      pageLabel: "pages",
    },
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      base: 5000,
      weeks: 5,
      perPage: 500,
      pageLabel: "screens",
    },
    {
      id: "mobile",
      label: "Mobile App",
      icon: Smartphone,
      base: 9000,
      weeks: 8,
      perPage: 700,
      pageLabel: "screens",
    },
    {
      id: "custom",
      label: "Custom System",
      icon: Boxes,
      base: 12000,
      weeks: 10,
      perPage: 800,
      pageLabel: "modules",
    },
  ],
  ar: [
    {
      id: "landing",
      label: "صفحة هبوط",
      icon: LayoutTemplate,
      base: 1200,
      weeks: 2,
      perPage: 300,
      pageLabel: "أقسام",
    },
    {
      id: "business",
      label: "موقع أعمال",
      icon: Globe,
      base: 2500,
      weeks: 3,
      perPage: 350,
      pageLabel: "صفحات",
    },
    {
      id: "ecommerce",
      label: "متجر إلكتروني",
      icon: ShoppingCart,
      base: 6000,
      weeks: 6,
      perPage: 400,
      pageLabel: "صفحات",
    },
    {
      id: "dashboard",
      label: "لوحة تحكم",
      icon: LayoutDashboard,
      base: 5000,
      weeks: 5,
      perPage: 500,
      pageLabel: "شاشات",
    },
    {
      id: "mobile",
      label: "تطبيق جوال",
      icon: Smartphone,
      base: 9000,
      weeks: 8,
      perPage: 700,
      pageLabel: "شاشات",
    },
    {
      id: "custom",
      label: "نظام مخصص",
      icon: Boxes,
      base: 12000,
      weeks: 10,
      perPage: 800,
      pageLabel: "وحدات",
    },
  ],
};

const UI_QUALITY: Record<
  "en" | "ar",
  { id: string; label: string; mult: number }[]
> = {
  en: [
    { id: "standard", label: "Standard", mult: 1 },
    { id: "premium", label: "Premium", mult: 1.28 },
    { id: "custom", label: "Custom", mult: 1.6 },
  ],
  ar: [
    { id: "standard", label: "قياسي", mult: 1 },
    { id: "premium", label: "مميز", mult: 1.28 },
    { id: "custom", label: "مخصص", mult: 1.6 },
  ],
};

const DELIVERY: Record<
  "en" | "ar",
  { id: string; label: string; priceMult: number; timeMult: number }[]
> = {
  en: [
    { id: "standard", label: "Standard", priceMult: 1, timeMult: 1 },
    { id: "fast", label: "Fast", priceMult: 1.25, timeMult: 0.75 },
    { id: "rush", label: "Rush", priceMult: 1.5, timeMult: 0.55 },
  ],
  ar: [
    { id: "standard", label: "قياسي", priceMult: 1, timeMult: 1 },
    { id: "fast", label: "سريع", priceMult: 1.25, timeMult: 0.75 },
    { id: "rush", label: "عاجل", priceMult: 1.5, timeMult: 0.55 },
  ],
};

const FEATURES: Record<
  "en" | "ar",
  { id: string; label: string; cost: number; weeks: number }[]
> = {
  en: [
    { id: "auth", label: "Authentication", cost: 800, weeks: 0.5 },
    { id: "admin", label: "Admin Dashboard", cost: 2000, weeks: 1.5 },
    { id: "payments", label: "Payment Integration", cost: 1200, weeks: 1 },
    { id: "i18n", label: "Multi-language", cost: 900, weeks: 0.7 },
    { id: "ai", label: "AI Features", cost: 3000, weeks: 2 },
    { id: "api", label: "API Integration", cost: 1500, weeks: 1 },
  ],
  ar: [
    { id: "auth", label: "المصادقة", cost: 800, weeks: 0.5 },
    { id: "admin", label: "لوحة إدارة", cost: 2000, weeks: 1.5 },
    { id: "payments", label: "تكامل الدفع", cost: 1200, weeks: 1 },
    { id: "i18n", label: "متعدد اللغات", cost: 900, weeks: 0.7 },
    { id: "ai", label: "ميزات الذكاء الاصطناعي", cost: 3000, weeks: 2 },
    { id: "api", label: "تكامل واجهة برمجة", cost: 1500, weeks: 1 },
  ],
};

function formatUSD(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function CostCalculator() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const [typeId, setTypeId] = useState("business");
  const [pages, setPages] = useState(6);
  const [uiId, setUiId] = useState("premium");
  const [deliveryId, setDeliveryId] = useState("standard");
  const [features, setFeatures] = useState<Record<string, boolean>>({
    auth: true,
    admin: false,
    payments: false,
    i18n: false,
    ai: false,
    api: true,
  });

  const projectTypes = PROJECT_TYPES[locale];
  const uiQuality = UI_QUALITY[locale];
  const deliveryOptions = DELIVERY[locale];
  const featureOptions = FEATURES[locale];

  const type = projectTypes.find((t) => t.id === typeId)!;
  const ui = uiQuality.find((u) => u.id === uiId)!;
  const delivery = deliveryOptions.find((d) => d.id === deliveryId)!;

  const { low, high, weeks, selectedFeatures } = useMemo(() => {
    const selected = featureOptions.filter((f) => features[f.id]);
    const featureCost = selected.reduce((sum, f) => sum + f.cost, 0);
    const featureWeeks = selected.reduce((sum, f) => sum + f.weeks, 0);

    const baseCost = (type.base + pages * type.perPage) * ui.mult + featureCost;
    const total = baseCost * delivery.priceMult;

    const totalWeeks =
      (type.weeks + pages * 0.15 + featureWeeks) * delivery.timeMult;

    return {
      low: Math.round((total * 0.9) / 100) * 100,
      high: Math.round((total * 1.15) / 100) * 100,
      weeks: Math.max(1, Math.round(totalWeeks)),
      selectedFeatures: selected,
    };
  }, [type, pages, ui, delivery, features]);

  const toggleFeature = (id: string) =>
    setFeatures((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section
      id="calculator"
      className="relative scroll-mt-24 overflow-hidden py-24"
    >
      <Parallax
        from={-90}
        to={50}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          aria-hidden="true"
          className="h-[500px] w-[700px] animate-glow-pulse rounded-full bg-primary/10 blur-[160px]"
        />
      </Parallax>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={locale === "ar" ? "حاسبة التكلفة" : "Cost Calculator"}
          title={
            locale === "ar"
              ? "قدّر مشروعك خلال ثوانٍ"
              : "Estimate your project in seconds"
          }
          description={
            locale === "ar"
              ? "قم بضبط مشروعك أدناه واحصل على نطاق سعر وتوقيت فوري. يتم تخصيص العروض النهائية بعد مكالمة اكتشاف."
              : "Configure your project below and get an instant price range and timeline. Final quotes are tailored after a discovery call."
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Controls */}
          <Reveal direction="up" delay={100} className="min-w-0">
          <div className="glass space-y-8 rounded-3xl p-6 sm:p-8">
            {/* Project type */}
            <div>
              <label className="text-sm font-medium">
                {locale === "ar" ? "نوع المشروع" : "Project type"}
              </label>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {projectTypes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTypeId(t.id)}
                    className={cn(
                      "flex items-center gap-2 rounded-xl border px-3 py-3 text-left text-sm transition-all",
                      typeId === t.id
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                    )}
                  >
                    <t.icon className="h-4 w-4 shrink-0 text-primary" />
                    <span className="truncate">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pages */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="pages" className="text-sm font-medium">
                  {locale === "ar"
                    ? `عدد ${type.pageLabel}`
                    : `Number of ${type.pageLabel}`}
                </label>
                <span className="rounded-md bg-secondary px-2.5 py-1 text-sm font-semibold text-foreground">
                  {pages}
                </span>
              </div>
              <input
                id="pages"
                type="range"
                min={1}
                max={30}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="mt-4 w-full accent-[var(--primary)]"
              />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                <span>1</span>
                <span>30</span>
              </div>
            </div>

            {/* UI quality + delivery */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">
                  {locale === "ar" ? "جودة التصميم" : "UI design quality"}
                </label>
                <div className="mt-3 flex rounded-xl border border-border p-1">
                  {uiQuality.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setUiId(u.id)}
                      className={cn(
                        "flex-1 rounded-lg px-2 py-2 text-xs font-medium transition-all",
                        uiId === u.id
                          ? "bg-gradient-to-r from-primary to-accent-2 text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">
                  {locale === "ar" ? "سرعة التسليم" : "Delivery speed"}
                </label>
                <div className="mt-3 flex rounded-xl border border-border p-1">
                  {deliveryOptions.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDeliveryId(d.id)}
                      className={cn(
                        "flex-1 rounded-lg px-2 py-2 text-xs font-medium transition-all",
                        deliveryId === d.id
                          ? "bg-gradient-to-r from-primary to-accent-2 text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <label className="text-sm font-medium">
                {locale === "ar" ? "ميزات إضافية" : "Additional features"}
              </label>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {featureOptions.map((f) => {
                  const active = features[f.id];
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggleFeature(f.id)}
                      aria-pressed={active}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition-all",
                        active
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                      )}
                    >
                      <span>{f.label}</span>
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-md border transition-all",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border",
                        )}
                      >
                        {active && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          </Reveal>

          {/* Summary */}
          <Reveal direction="up" delay={220} className="lg:sticky lg:top-24 lg:self-start">
            <div className="glass overflow-hidden rounded-3xl">
              <div className="bg-gradient-to-br from-primary/15 to-accent-2/15 p-6 sm:p-8">
                <p className="text-sm text-muted-foreground">
                  {locale === "ar"
                    ? "نطاق السعر المقدر"
                    : "Estimated price range"}
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-gradient sm:text-4xl">
                  {formatUSD(low)} – {formatUSD(high)}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  {locale === "ar"
                    ? "الإطار الزمني المتوقع:"
                    : "Estimated timeline:"}{" "}
                  <span className="font-medium text-foreground">
                    ~{weeks} {locale === "ar" ? "أسبوع" : "weeks"}
                  </span>
                </div>
              </div>

              <div className="space-y-4 p-6 sm:p-8">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {locale === "ar"
                      ? "التكوين المحدد"
                      : "Selected configuration"}
                  </p>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li className="flex justify-between gap-4">
                      <span className="text-muted-foreground">
                        {locale === "ar" ? "المشروع" : "Project"}
                      </span>
                      <span className="text-right font-medium">
                        {type.label}
                      </span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span className="text-muted-foreground">
                        {type.pageLabel}
                      </span>
                      <span className="font-medium">{pages}</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span className="text-muted-foreground">
                        {locale === "ar" ? "جودة الواجهة" : "UI quality"}
                      </span>
                      <span className="font-medium">{ui.label}</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span className="text-muted-foreground">
                        {locale === "ar" ? "التسليم" : "Delivery"}
                      </span>
                      <span className="font-medium">{delivery.label}</span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {locale === "ar" ? "الميزات" : "Features"}
                  </p>
                  {selectedFeatures.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedFeatures.map((f) => (
                        <span
                          key={f.id}
                          className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-foreground"
                        >
                          {f.label}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-muted-foreground">
                      {locale === "ar"
                        ? "لم يتم اختيار إضافات"
                        : "No add-ons selected"}
                    </p>
                  )}
                </div>

                <a
                  href="#contact"
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-accent-2 px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {locale === "ar"
                    ? "اطلب هذا المشروع"
                    : "Request This Project"}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="text-center text-xs text-muted-foreground">
                  {locale === "ar"
                    ? "بدون التزام — احصل على عرض تفصيلي خلال 24 ساعة."
                    : "No commitment — get a detailed proposal within 24 hours."}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
