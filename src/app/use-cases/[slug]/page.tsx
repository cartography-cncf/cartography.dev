import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyCommand } from "@/components/CopyCommand";
import { Cypher } from "@/components/Cypher";
import { Faq } from "@/components/Faq";
import { IntegrationLink } from "@/components/IntegrationTile";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteLink } from "@/components/SiteLink";
import { Trail } from "@/components/Trail";
import { getIntegrations } from "@/lib/integrations";
import { INSTALL_URL, RULES_URL, SITE_URL, pageMetadata } from "@/lib/site";
import { getUseCase, useCases } from "@/lib/use-cases";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return useCases.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const useCase = getUseCase(params.slug);
  if (!useCase) return {};
  return pageMetadata({
    title: `${useCase.title} | Cartography`,
    socialTitle: useCase.title,
    description: useCase.description,
    path: `/use-cases/${useCase.slug}`,
  });
}

export default function UseCasePage({ params }: Props) {
  const useCase = getUseCase(params.slug);
  if (!useCase) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Use cases", item: `${SITE_URL}/use-cases` },
            { "@type": "ListItem", position: 2, name: useCase.name, item: `${SITE_URL}/use-cases/${useCase.slug}` },
          ],
        }}
      />
      <SiteHeader />
      <main id="main">
        <PageHero title={useCase.name} intro={useCase.intro}>
          <Trail stops={useCase.path} />
        </PageHero>

        <section aria-label="What you get" className="page pt-6">
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
            {useCase.points.map(({ title, body }) => (
              <div key={title} className="border-t-[3px] border-outline pt-5">
                <h2 className="text-2xl">{title}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="queries" className="page pt-24">
          <h2 id="queries" className="h-section">
            Ask the graph
          </h2>
          <div className="mt-8 space-y-6">
            {useCase.queries.map(({ question, cypher, note }) => (
              <div key={question} className="grid grid-cols-1 overflow-hidden rounded-2xl border-[2.5px] border-outline lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div className="flex flex-col justify-center bg-land p-7">
                  <h3 className="text-2xl leading-tight">{question}</h3>
                  {note && <p className="mt-3 leading-relaxed">{note}</p>}
                </div>
                <div className="relative flex flex-col justify-center bg-panel px-6 py-7 sm:px-8">
                  <Cypher code={cypher} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {useCase.rule && (
          <section aria-labelledby="rules" className="page grid grid-cols-1 items-center gap-x-12 gap-y-6 pt-24 lg:grid-cols-2">
            <div>
              <h2 id="rules" className="h-section">
                Or run the built-in rules
              </h2>
              <p className="lede mt-4">
                {useCase.rule.body} The{" "}
                <SiteLink href={RULES_URL} className="link">
                  rules documentation
                </SiteLink>{" "}
                lists them all.
              </p>
            </div>
            <CopyCommand command={useCase.rule.command} tone="navy" />
          </section>
        )}

        <section aria-labelledby="integrations" className="page pt-24">
          <h2 id="integrations" className="h-section">
            Integrations to start with
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {getIntegrations(useCase.integrations).map((integration) => (
              <li key={integration.id}>
                <IntegrationLink integration={integration} />
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link href="/integrations" className="link">
              See every integration
            </Link>
          </p>
        </section>

        <section aria-labelledby="faq" className="page grid grid-cols-1 gap-x-16 gap-y-8 pt-24 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          <h2 id="faq" className="h-section">
            Common questions
          </h2>
          <Faq items={useCase.faq} />
        </section>

        <section className="page pt-24">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-sea p-8 sm:p-10 md:flex-row md:items-center">
            <h2 className="text-3xl sm:text-4xl">Try it on your own infrastructure</h2>
            <SiteLink href={INSTALL_URL} className="btn btn-primary shrink-0">
              Get started
            </SiteLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
