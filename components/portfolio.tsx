"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const PROJECTS = {
  en: [
    {
      title: "Fintrail Analytics",
      category: "Web App",
      image: "/portfolio-fintech.png",
      tech: ["Next.js", "TypeScript", "PostgreSQL"],
    },
    {
      title: "Lumen Commerce",
      category: "E-commerce",
      image: "/portfolio-ecommerce.png",
      tech: ["React Native", "Stripe", "Node"],
    },
    {
      title: "Aria AI Assistant",
      category: "AI Product",
      image: "/portfolio-ai.png",
      tech: ["AI SDK", "Next.js", "Vercel"],
    },
    {
      title: "Pulse Metrics",
      category: "SaaS Dashboard",
      image: "/portfolio-saas.png",
      tech: ["React", "GraphQL", "AWS"],
    },
    {
      title: "CareSync",
      category: "Mobile App",
      image: "/portfolio-health.png",
      tech: ["Flutter", "Firebase", "Node"],
    },
    {
      title: "Estately",
      category: "Web Platform",
      image: "/portfolio-realestate.png",
      tech: ["Next.js", "Mapbox", "Supabase"],
    },
  ],
  ar: [
    {
      title: "Fintrail Analytics",
      category: "تطبيق ويب",
      image: "/portfolio-fintech.png",
      tech: ["Next.js", "TypeScript", "PostgreSQL"],
    },
    {
      title: "Lumen Commerce",
      category: "تجارة إلكترونية",
      image: "/portfolio-ecommerce.png",
      tech: ["React Native", "Stripe", "Node"],
    },
    {
      title: "Aria AI Assistant",
      category: "منتج ذكاء اصطناعي",
      image: "/portfolio-ai.png",
      tech: ["AI SDK", "Next.js", "Vercel"],
    },
    {
      title: "Pulse Metrics",
      category: "لوحة تحكم SaaS",
      image: "/portfolio-saas.png",
      tech: ["React", "GraphQL", "AWS"],
    },
    {
      title: "CareSync",
      category: "تطبيق جوال",
      image: "/portfolio-health.png",
      tech: ["Flutter", "Firebase", "Node"],
    },
    {
      title: "Estately",
      category: "منصة ويب",
      image: "/portfolio-realestate.png",
      tech: ["Next.js", "Mapbox", "Supabase"],
    },
  ],
};

export function Portfolio() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/ar") ? "ar" : "en";
  const projects = PROJECTS[locale];

  return (
    <section
      id="portfolio"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow={locale === "ar" ? "الأعمال" : "Portfolio"}
        title={
          locale === "ar"
            ? "أعمال مختارة نفخر بها"
            : "Selected work we're proud of"
        }
        description={
          locale === "ar"
            ? "لمحة عن المنتجات الرقمية التي صممناها وطورناها لعملاء في مختلف القطاعات."
            : "A glimpse of the digital products we've designed and engineered for clients across industries."
        }
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal
            key={project.title}
            direction={i % 3 === 1 ? "zoom" : "up"}
            delay={(i % 3) * 100}
          >
            <article className="group glass h-full overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={`${project.title} — ${project.category}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs font-medium">
                  {project.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">{project.title}</h3>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
