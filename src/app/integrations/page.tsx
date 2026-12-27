import { IntegrationLink } from "@/components/IntegrationTile";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteLink } from "@/components/SiteLink";
import { integrationCount, integrationGroups } from "@/lib/integrations";
import { DOCS_URL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Integrations | Cartography",
  socialTitle: "Cartography integrations",
  description: `Cartography maps ${integrationCount} platforms into one graph, including AWS, Azure, Google Cloud, Kubernetes, GitHub, Okta, and Microsoft Entra. See every supported integration.`,
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          title="Integrations"
          intro={`Cartography supports ${integrationCount} platforms. Select one to open its setup steps, schema, and sample queries.`}
        >
          <nav aria-label="Categories" className="flex flex-wrap gap-2">
            {integrationGroups.map(({ slug, title }) => (
              <a
                key={slug}
                href={`#${slug}`}
                className="rounded-full border-2 border-outline bg-paper px-4 py-1.5 font-medium transition-colors hover:bg-land"
              >
                {title}
              </a>
            ))}
          </nav>
        </PageHero>
        <div className="page space-y-16 pt-6">
          {integrationGroups.map(({ slug, title, description, integrations }) => (
            <section key={slug} id={slug} aria-labelledby={`${slug}-title`} className="grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
              <div>
                <h2 id={`${slug}-title`} className="text-3xl leading-tight">
                  {title}
                </h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{description}</p>
              </div>
              <ul className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {integrations.map((integration) => (
                  <li key={integration.id}>
                    <IntegrationLink integration={integration} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className="rounded-2xl bg-land p-8 sm:p-10">
            <h2 className="text-3xl">Missing one?</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed">
              An integration is a Python module that reads a provider&apos;s API and loads the results into the graph. The guide
              walks you through writing one.
            </p>
            <SiteLink href={`${DOCS_URL}dev/writing-intel-modules.html`} className="btn btn-primary mt-6">
              Write an integration
            </SiteLink>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
