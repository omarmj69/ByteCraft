"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Mail, MapPin, MessageCircle, Send, Check } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/social-icons";
import { Reveal } from "@/components/reveal";

const CONTACT_DETAILS = {
  en: [
    {
      icon: Mail,
      label: "Email",
      value: "hello@nexora.studio",
      href: "mailto:hello@nexora.studio",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+1 (555) 012-3456",
      href: "https://wa.me/15550123456",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Remote · Worldwide",
      href: undefined,
    },
  ],
  ar: [
    {
      icon: Mail,
      label: "البريد الإلكتروني",
      value: "hello@nexora.studio",
      href: "mailto:hello@nexora.studio",
    },
    {
      icon: MessageCircle,
      label: "واتساب",
      value: "+1 (555) 012-3456",
      href: "https://wa.me/15550123456",
    },
    { icon: MapPin, label: "الموقع", value: "عن بعد · عالمي", href: undefined },
  ],
};

const SOCIALS = [
  { icon: XIcon, label: "X", href: "#" },
  { icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { icon: GitHubIcon, label: "GitHub", href: "#" },
];

export function Contact() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const contactDetails = CONTACT_DETAILS[locale];
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    e.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={locale === "ar" ? "تواصل" : "Contact"}
        title={
          locale === "ar"
            ? "لنُنشئ شيئًا رائعًا معًا"
            : "Let's build something great"
        }
        description={
          locale === "ar"
            ? "أخبرنا عن مشروعك وسنعود إليك خلال 24 ساعة مع الخطوات التالية."
            : "Tell us about your project and we'll get back to you within 24 hours with next steps."
        }
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Details */}
        <Reveal direction="right" delay={100} className="min-w-0">
        <div className="space-y-4">
          {contactDetails.map((item) => {
            const content = (
              <div className="glass flex items-center gap-4 rounded-2xl p-5 transition-colors hover:border-primary/40">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-medium">{item.value}</p>
                </div>
              </div>
            );
            return item.href ? (
              <a key={item.label} href={item.href} className="block">
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}

          <div className="glass rounded-2xl p-5">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              {locale === "ar" ? "تابعنا" : "Follow us"}
            </p>
            <div className="mt-3 flex gap-3">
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
        </div>
        </Reveal>

        {/* Form */}
        <Reveal direction="left" delay={200} className="min-w-0">
        <form
          onSubmit={handleSubmit}
          className="glass space-y-5 rounded-3xl p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label={locale === "ar" ? "الاسم الكامل" : "Full name"}
              htmlFor="name"
            >
              <input
                id="name"
                name="name"
                required
                placeholder={locale === "ar" ? "سارة علي" : "Jane Doe"}
                className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
            </Field>
            <Field
              label={locale === "ar" ? "البريد الإلكتروني" : "Email"}
              htmlFor="email"
            >
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder={
                  locale === "ar" ? "sara@company.com" : "jane@company.com"
                }
                className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
            </Field>
          </div>

          <Field
            label={locale === "ar" ? "نوع المشروع" : "Project type"}
            htmlFor="type"
          >
            <input
              id="type"
              name="type"
              placeholder={
                locale === "ar"
                  ? "تطبيق ويب، تطبيق جوال، منتج ذكاء اصطناعي..."
                  : "Web app, mobile app, AI product..."
              }
              className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
            />
          </Field>

          <Field
            label={locale === "ar" ? "تفاصيل المشروع" : "Project details"}
            htmlFor="message"
          >
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder={
                locale === "ar"
                  ? "أخبرنا عن أهدافك وجدولك الزمني وميزانيتك..."
                  : "Tell us about your goals, timeline, and budget..."
              }
              className="w-full resize-none rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
            />
          </Field>

          <button
            type="submit"
            disabled={sent}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-accent-2 px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
          >
            {sent ? (
              <>
                <Check className="h-4 w-4" />
                {locale === "ar" ? "تم إرسال الرسالة!" : "Message sent!"}
              </>
            ) : (
              <>
                {locale === "ar" ? "إرسال الرسالة" : "Send message"}
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}
