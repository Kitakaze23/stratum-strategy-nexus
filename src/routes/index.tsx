import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "@/lib/site";

import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Approach } from "@/components/site/home/Approach";
import { CoreServices } from "@/components/site/home/CoreServices";
import { ExpertiseAreas } from "@/components/site/home/ExpertiseAreas";
import { HomeHero } from "@/components/site/home/HomeHero";
import { IndustryExperience } from "@/components/site/home/IndustryExperience";
import { Faq } from "@/components/site/home/Faq";
import { Principles } from "@/components/site/home/Principles";
import { SampleReport, TrustBlock } from "@/components/site/home/SampleAndTrust";
import { Founder } from "@/components/site/home/Founder";
import { Toaster } from "@/components/ui/sonner";
import { mergeContent } from "@/content/defaults";
import { SiteContentProvider, siteContentQuery, useSiteContent } from "@/content/useSiteContent";

const TITLE = "Независимая технологическая экспертиза | Stratum Consulting";
const DESCRIPTION =
  "Независимая оценка технологических инвестиций, инженерной эффективности и коммерческого потенциала разработок. Аудит IT-проектов, судебная и досудебная экспертиза ПО.";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => ({
    rows: (await context.queryClient.ensureQueryData(siteContentQuery)) ?? {},
  }),
  component: Index,
  head: ({ loaderData }) => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
    scripts: [
      ...(() => {
        const faq = mergeContent(loaderData?.rows as Record<string, unknown> | undefined).homeFaq;
        return faq.enabled && faq.items.length
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faq.items.map((item) => ({
                    "@type": "Question",
                    name: item.q,
                    acceptedAnswer: { "@type": "Answer", text: item.a },
                  })),
                }),
              },
            ]
          : [];
      })(),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: "Stratum Consulting",
              url: absoluteUrl("/"),
              inLanguage: "ru-RU",
            },
            {
              "@type": "Organization",
              name: "Stratum Consulting",
              description: DESCRIPTION,
              telephone: "+7 (925) 539-33-53",
              email: "inbox@stratum-consulting.ru",
            },
            {
              "@type": "ProfessionalService",
              name: "Stratum Consulting",
              description: DESCRIPTION,
              areaServed: "RU",
              slogan: "Сложные технологии. Обоснованные решения.",
              serviceType: [
                "Экспресс-проверка ТЗ и предложений подрядчиков",
                "Аудит IT-проекта",
                "Независимый контроль IT-проекта",
                "Обоснование инвестиций",
                "Разработка технического задания",
                "Эффективность инженерных процессов",
                "Коммерциализация технологий",
                "Оценка одного управленческого вопроса",
                "Судебная и досудебная экспертиза IT-проектов и ПО",
              ],
              telephone: "+7 (925) 539-33-53",
              email: "inbox@stratum-consulting.ru",
            },
          ],
        }),
      },
    ],
  }),
});

function Index() {
  const { rows } = Route.useLoaderData();
  return (
    <SiteContentProvider rows={rows}>
      <IndexSections />
    </SiteContentProvider>
  );
}

function IndexSections() {
  const c = useSiteContent();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[4px] focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Перейти к содержанию
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {c.homeHero.enabled ? <HomeHero /> : <div className="pt-[76px]" />}
        {c.homeServices.enabled ? <CoreServices /> : null}
        {c.homeSample.enabled ? <SampleReport /> : null}
        {c.homeTrust.enabled ? <TrustBlock /> : null}
        {c.homeApproach.enabled ? <Approach /> : null}
        {c.homeExpertise.enabled ? <ExpertiseAreas /> : null}
        {c.homeExperience.enabled ? <IndustryExperience /> : null}
        {c.homeTeam.enabled ? <Founder /> : null}
        {c.homePrinciples.enabled ? <Principles /> : null}
        {c.homeFaq.enabled ? <Faq /> : null}
        {c.homeContact.enabled ? <Contact section="homeContact" tone="surface" /> : null}
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
