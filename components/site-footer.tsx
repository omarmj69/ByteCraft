"use client";

import { usePathname } from "next/navigation";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/social-icons";

const COLUMNS = {
  en: [
    {
      title: "Navigation",
      links: [
        { label: "Home", href: "#" },
        { label: "Services", href: "#services" },
        { label: "Calculator", href: "#calculator" },
        { label: "Portfolio", href: "#portfolio" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Web Development", href: "#services" },
        { label: "Mobile Apps", href: "#services" },
        { label: "UI/UX Design", href: "#services" },
        { label: "AI Integrations", href: "#services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Process", href: "#process" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
        { label: "Careers", href: "#" },
      ],
    },
  ],
  ar: [
    {
      title: "التنقل",
      links: [
        { label: "الرئيسية", href: "#" },
        { label: "الخدمات", href: "#services" },
        { label: "الحاسبة", href: "#calculator" },
        { label: "الأعمال", href: "#portfolio" },
      ],
    },
    {
      title: "الخدمات",
      links: [
        { label: "تطوير الويب", href: "#services" },
        { label: "تطبيقات الجوال", href: "#services" },
        { label: "تصميم واجهة وتجربة", href: "#services" },
        { label: "تكاملات الذكاء", href: "#services" },
      ],
    },
    {
      title: "الشركة",
      links: [
        { label: "العملية", href: "#process" },
        { label: "الأسئلة", href: "#faq" },
        { label: "تواصل", href: "#contact" },
        { label: "الوظائف", href: "#" },
      ],
    },
  ],
};

const SOCIALS = [
  { icon: XIcon, label: "X", href: "#" },
  { icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { icon: GitHubIcon, label: "GitHub", href: "#" },
];

export function SiteFooter() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const columns = COLUMNS[locale];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_2fr]">
          <div>
            <a
              href="#"
              className="flex items-center gap-2"
              aria-label="ByteCraft home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent-2 text-sm font-bold text-primary-foreground">
                B
              </span>
              <span className="text-lg font-semibold tracking-tight">
                ByteCraft
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {locale === "ar"
                ? "استوديو برمجيات مصمم بعناية يبني منتجات ويب وجوال وذكاء اصطناعي للشركات الناشئة والمؤسسات حول العالم."
                : "A design-led software studio building modern web, mobile, and AI products for startups and enterprises worldwide."}
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            {locale === "ar"
              ? `© ${new Date().getFullYear()} ByteCraft. جميع الحقوق محفوظة.`
              : `© ${new Date().getFullYear()} ByteCraft. All rights reserved.`}
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="transition-colors hover:text-foreground">
              {locale === "ar" ? "الخصوصية" : "Privacy"}
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              {locale === "ar" ? "الشروط" : "Terms"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
