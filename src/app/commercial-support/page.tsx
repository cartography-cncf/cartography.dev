import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteLink } from "@/components/SiteLink";
import { pageMetadata } from "@/lib/site";
import { vendors } from "@/lib/vendors";

export const metadata = pageMetadata({
  title: "Commercial support | Cartography",
  socialTitle: "Cartography commercial support",
  description:
    "Companies that offer commercial support for Cartography, the CNCF open source security graph, or products built on it.",
  path: "/commercial-support",
});

const CRITERIA = [
  "Publicly document, on its website or in its product docs, that its offering uses or supports Cartography.",
  "Offer support, services, or a product where Cartography is a meaningful part of what customers get.",
  "Name a contact for Cartography-related issues and work with the upstream project in good faith to report bugs and, where appropriate, contribute fixes or improvements.",
];

export default function CommercialSupportPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          title="Commercial support"
          intro="Listed vendors offer commercial support for Cartography or products built on it."
        />
        <div className="page pt-6">
          <p className="text-ink-soft">
            Vendors are listed alphabetically. Cartography follows the{" "}
            <SiteLink href="https://contribute.cncf.io/maintainers/community/vendor-neutrality/" className="link">
              CNCF vendor neutrality policy
            </SiteLink>
            .
          </p>
          <ul className="mt-6 space-y-4">
            {vendors.map(({ name, logo, description, website }) => (
              <li key={name}>
                <SiteLink
                  href={website}
                  className="grid grid-cols-1 items-center gap-x-10 gap-y-5 rounded-2xl border-2 border-rule bg-surface p-8 transition-colors hover:border-outline sm:grid-cols-[12rem_minmax(0,1fr)]"
                >
                  <Image src={logo.src} alt={name} width={logo.width} height={logo.height} unoptimized className="h-auto w-44 dark:invert" />
                  <span className="text-lg leading-relaxed">{description}</span>
                </SiteLink>
              </li>
            ))}
          </ul>

          <section aria-labelledby="criteria" className="grid grid-cols-1 gap-x-16 gap-y-6 pt-20 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
            <h2 id="criteria" className="h-section">
              Listing criteria
            </h2>
            <div className="max-w-2xl space-y-5 leading-relaxed">
              <p>To be listed, a vendor must:</p>
              <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-accent">
                {CRITERIA.map((criterion) => (
                  <li key={criterion} className="pl-2">
                    {criterion}
                  </li>
                ))}
              </ol>
              <p>
                To apply, open two pull requests: one that adds your company to{" "}
                <SiteLink
                  href="https://github.com/cartography-cncf/cartography.dev/blob/main/lib/vendors.ts"
                  className="link"
                >
                  the vendor list
                </SiteLink>{" "}
                and one that adds it to the{" "}
                <SiteLink href="https://github.com/cartography-cncf/cartography#commercial-support" className="link">
                  README
                </SiteLink>
                . Maintainers review each listing against these criteria. A listing may be removed if the vendor no
                longer meets them.
              </p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
