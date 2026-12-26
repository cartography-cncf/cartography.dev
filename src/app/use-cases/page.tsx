import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Trail } from "@/components/Trail";
import { pageMetadata } from "@/lib/site";
import { useCases } from "@/lib/use-cases";

export const metadata = pageMetadata({
  title: "Use cases | Cartography",
  socialTitle: "What teams do with Cartography",
  description:
    "What teams use Cartography for: cloud asset inventory, attack path analysis, cloud security posture, and vulnerability management, all from one open source graph.",
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          title="What teams do with the map"
          intro="Sync once, then ask different questions of the same graph. Each guide has queries that you can copy and run."
        />
        <ul className="page">
          {useCases.map(({ slug, name, summary, path }) => (
            <li key={slug} className="relative grid grid-cols-1 items-center gap-x-12 gap-y-5 border-t-2 border-rule py-10 first:border-t-0 lg:grid-cols-2">
              <div>
                <h2 className="text-4xl">
                  <Link href={`/use-cases/${slug}`} className="underline-offset-[6px] after:absolute after:inset-0 hover:underline">
                    {name}
                  </Link>
                </h2>
                <p className="lede mt-2">{summary}</p>
              </div>
              <div className="text-accent lg:justify-self-end">
                <Trail stops={path} />
              </div>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
