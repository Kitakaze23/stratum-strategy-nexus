import { Link, createFileRoute } from "@tanstack/react-router";
import { absoluteUrl } from "@/lib/site";
import { trackCtaClick } from "@/analytics/events";
import { HomeSection, Eyebrow, SectionTitle, Lead, ArrowLink } from "@/components/site/home/shared";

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
import { getPublicArticles, mergeContent } from "@/content/defaults";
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
        <LegalPartnership />
        {c.homeExperience.enabled ? <IndustryExperience /> : null}
        {c.homeTeam.enabled ? <Founder /> : null}
        {c.homePrinciples.enabled ? <Principles /> : null}
        {c.homeFaq.enabled ? <Faq /> : null}
        <DemoReports />
        <DecisionResources />
        {c.homeContact.enabled ? <Contact section="homeContact" tone="surface" /> : null}
      </main>
      <Footer />
      <Toaster />
    </>
  );
}

function DecisionResources() {
  const content = useSiteContent();
  const articles = getPublicArticles(content).slice(0, 3);

  return (
    <section id="resources" aria-labelledby="resources-title" className="scroll-mt-[76px] border-t border-border py-20 md:py-28">
      <div className="container-page">
        <p className="eyebrow">Инструменты руководителя</p>
        <h2 id="resources-title" className="mt-5 font-serif text-[1.875rem] font-medium leading-[1.15] md:text-[2.5rem]">
          Подготовьтесь к технологическому решению
        </h2>
        <div className="mt-8 rounded-[4px] border border-border bg-surface p-7 md:p-10">
          <h3 className="font-serif text-2xl font-medium">Карта технологического решения</h3>
          <p className="mt-4 max-w-3xl leading-[1.7] text-muted-foreground">
            Десять вопросов для самопроверки и калькулятор условного экономического эффекта. Расчёт выполняется в браузере, без регистрации. Не вводите конфиденциальные данные.
          </p>
          <a href="/tools/decision-checklist.html" referrerPolicy="no-referrer" className="mt-6 inline-flex min-h-12 items-center rounded-[4px] bg-primary px-6 font-medium text-primary-foreground hover:opacity-90">
            Открыть карту решения
          </a>
        </div>
        {articles.length > 0 ? (
          <div className="mt-12">
            <h3 className="font-serif text-2xl font-medium">Экспертные статьи</h3>
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {articles.map((article) => (
                <li key={article.slug} className="flex flex-col rounded-[4px] border border-border p-6">
                  <Link to="/insights/$slug" params={{ slug: article.slug }} className="font-semibold leading-[1.4] text-primary hover:underline">{article.title}</Link>
                  <p className="mt-3 text-sm leading-[1.6] text-muted-foreground">{article.excerpt}</p>
                  <p className="mt-auto pt-5 text-xs text-muted-foreground">{article.readingTime}</p>
                </li>
              ))}
            </ul>
            <Link to="/insights" className="mt-6 inline-block font-medium text-primary hover:underline">Все статьи</Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function DemoReports() {
  const reports = [
    { href: "/examples/engineering-efficiency.html", title: "Пример исследования инженерной эффективности", description: "Карта потерь, сценарная экономика, чувствительность и критерии пилота." },
    { href: "/examples/technology-commercialization.html", title: "Пример коммерческого исследования", description: "Сравнение моделей продажи, экономика покупателя и поставщика, план проверки спроса." },
    { href: "/examples/dispute-expertise.html", title: "Пример технического заключения", description: "Матрица требований, протоколы проверки, карточка расхождения и ограничения выводов." },
  ];
  return (
    <section id="examples" aria-labelledby="examples-title" className="scroll-mt-[76px] border-t border-border py-20 md:py-28">
      <div className="container-page">
        <p className="eyebrow">Демонстрационные материалы</p>
        <h2 id="examples-title" className="mt-5 font-serif text-[1.875rem] font-medium leading-[1.15] md:text-[2.5rem]">Как выглядит результат нашей работы</h2>
        <p className="mt-6 max-w-3xl leading-[1.7] text-muted-foreground">Три условных исследования, показывающих структуру, глубину анализа и формат выводов. Не клиентские кейсы; доступны без регистрации и могут быть сохранены в PDF через печать браузера.</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {reports.map((report) => (
            <li key={report.href} className="flex flex-col rounded-[4px] border border-border p-6">
              <h3 className="font-semibold leading-[1.4]">{report.title}</h3>
              <p className="mt-3 text-sm leading-[1.6] text-muted-foreground">{report.description}</p>
              <a href={report.href} className="mt-auto pt-5 text-sm font-medium text-primary hover:underline">Открыть документ</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LegalPartnership() {
  return (
    <HomeSection id="legal-partnership" trackId="legal_partnership" labelledBy="legal-partnership-title" tone="surface">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <Eyebrow>Для юридических фирм</Eyebrow>
          <SectionTitle id="legal-partnership-title">Ваш технический партнёр в сложных IT-спорах</SectionTitle>
          <Lead>Вы ведёте правовую позицию. Мы исследуем технические обстоятельства, выполненные работы и соответствие требованиям — независимо от желаемого исхода спора.</Lead>
          <Link to="/services/legal-partners" onClick={() => trackCtaClick("legal_partner_open", "home")} className="group mt-6 inline-flex font-medium text-primary hover:underline"><ArrowLink>Условия сотрудничества</ArrowLink></Link>
        </div>
        <div className="rounded-[4px] border border-border bg-background p-6 sm:p-8 lg:col-span-5 lg:col-start-8">
          <h3 className="font-serif text-2xl font-medium">Когда подключать Stratum</h3>
          <ul className="mt-4 divide-y divide-border text-[0.9375rem] leading-[1.65]">
            {["Спор о качестве и объёме IT-работ","Проверка технических доказательств и заключений","Формулирование вопросов к исследованию","Технологическая экспертиза цифровых активов"].map((item) => <li key={item} className="py-3">{item}</li>)}
          </ul>
          <a href="/examples/dispute-expertise.html" onClick={() => trackCtaClick("demo_report_open", "legal_partnership")} className="group mt-4 inline-flex text-sm font-medium text-primary hover:underline"><ArrowLink>Посмотреть условный пример заключения</ArrowLink></a>
        </div>
      </div>
    </HomeSection>
  );
}
