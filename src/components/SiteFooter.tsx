import {
  CNCF_PROJECT_URL,
  CONTRIBUTING_URL,
  DISCUSSIONS_URL,
  DOCS_URL,
  GITHUB_URL,
  INSTALL_URL,
  MEETING_URL,
  RULES_URL,
  SCHEMA_URL,
  SECURITY_URL,
  SLACK_URL,
} from "@/lib/site";
import { useCases } from "@/lib/use-cases";
import { LogoPetals } from "./LogoPetals";
import { ThemedLogo } from "./ThemedLogo";
import { SiteLink } from "./SiteLink";

const COLUMNS = [
  {
    title: "Project",
    links: [
      { href: INSTALL_URL, label: "Install" },
      { href: DOCS_URL, label: "Documentation" },
      { href: "/integrations", label: "Integrations" },
      { href: SCHEMA_URL, label: "Graph schema" },
      { href: RULES_URL, label: "Rules" },
    ],
  },
  {
    title: "Use cases",
    links: useCases.map(({ slug, name }) => ({ href: `/use-cases/${slug}`, label: name })),
  },
  {
    title: "Community",
    links: [
      { href: "/community", label: "Get involved" },
      { href: SLACK_URL, label: "Slack" },
      { href: MEETING_URL, label: "Monthly meeting" },
      { href: DISCUSSIONS_URL, label: "Discussions" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Contribute",
    links: [
      { href: GITHUB_URL, label: "GitHub" },
      { href: CONTRIBUTING_URL, label: "Contributing guide" },
      { href: SECURITY_URL, label: "Report a vulnerability" },
      { href: "/commercial-support", label: "Commercial support" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24">
      <div className="page">
        <div className="flex flex-col items-start gap-5 border-t-2 border-dashed border-outline/20 py-12 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-lg">
          We are a{" "}
          <SiteLink href="https://www.cncf.io/" className="link">
            Cloud Native Computing Foundation
          </SiteLink>{" "}
          sandbox project.
        </p>
        <SiteLink href={CNCF_PROJECT_URL} className="shrink-0 rounded-lg">
          <ThemedLogo
            name="cncf-logo"
            alt="Cloud Native Computing Foundation"
            width={414}
            height={73}
            className="h-auto w-64"
          />
        </SiteLink>
        </div>
      </div>

      <div className="bg-footer text-white">
        <div className="page grid grid-cols-2 gap-x-8 gap-y-12 py-16 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div className="col-span-2 lg:col-span-1">
            <svg viewBox="6 9 82 82" width={72} height={72} aria-hidden>
              <LogoPetalsOnNavy />
            </svg>
            <p className="mt-4 font-display text-2xl font-extrabold leading-tight">
              Mapping infrastructure
              <br />
              in the open.
            </p>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-lg">{column.title}</h2>
              <ul className="mt-3 space-y-2.5">
                {column.links.map(({ href, label }) => (
                  <li key={label}>
                    <SiteLink href={href} className="text-white/75 underline-offset-4 hover:text-white hover:underline">
                      {label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="page space-y-1 pb-12 text-sm text-white/70">
          <p>Copyright Cartography a Series of LF Projects, LLC</p>
          <p>
            For website terms of use, trademark policy and other project policies please see{" "}
            <SiteLink href="https://lfprojects.org/policies/" className="underline underline-offset-4 hover:text-white">
              lfprojects.org/policies/
            </SiteLink>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

/** The mark's navy petal disappears on navy, so the footer outlines the whole mark in white. */
function LogoPetalsOnNavy() {
  return (
    <>
      <g stroke="#FFFEFD" strokeWidth={5} strokeLinejoin="round">
        <LogoPetals />
      </g>
      <LogoPetals />
    </>
  );
}
