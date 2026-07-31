"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";

const NAV_LINKS = {
  en: [
    { label: "Services", href: "#services" },
    { label: "Calculator", href: "#calculator" },
    { label: "Work", href: "#portfolio" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ],
  ar: [
    { label: "الخدمات", href: "#services" },
    { label: "الحاسبة", href: "#calculator" },
    { label: "الأعمال", href: "#portfolio" },
    { label: "العملية", href: "#process" },
    { label: "الأسئلة", href: "#faq" },
  ],
};

export function SiteHeader() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!mounted) {
    return (
      <header className="fixed inset-x-0 top-0 z-50 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between rounded-2xl px-4 py-3 bg-transparent">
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
            <div className="h-9 w-9" />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300",
            scrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent",
          )}
        >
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

          <nav
            className="hidden items-center gap-8 md:flex"
            aria-label="Primary"
          >
            {NAV_LINKS[locale].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageSwitcher />
            <ThemeToggle />
            <a
              href="#contact"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {locale === "ar" ? "تواصل" : "Contact"}
            </a>
            <a
              href="#calculator"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-primary to-accent-2 px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              {locale === "ar" ? "احصل على عرض مجاني" : "Get a Free Quote"}
            </a>
          </div>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="glass mt-2 rounded-2xl p-4 md:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS[locale].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-2 py-2">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-primary to-accent-2 px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                {locale === "ar" ? "احصل على عرض مجاني" : "Get a Free Quote"}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
