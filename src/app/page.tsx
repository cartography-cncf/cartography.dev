import Image from "next/image";
import Link from "next/link";
import { CalendarBlank, ChatsCircle, GithubLogo, SlackLogo, Star } from "@phosphor-icons/react/dist/ssr";
import { CopyCommand } from "@/components/CopyCommand";
import { Faq } from "@/components/Faq";
import { IntegrationIcon } from "@/components/IntegrationTile";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Trail } from "@/components/Trail";
import { HeroMap } from "@/components/map/HeroMap";
import { SiteLink } from "@/components/SiteLink";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { formatStars, getStars } from "@/lib/github";
import { getIntegrations, integrationCount, integrationDocsUrl } from "@/lib/integrations";
import {
  CNCF_PROJECT_URL,
  DISCUSSIONS_URL,
  GITHUB_URL,
  INSTALL_URL,
  MEETING_URL,
  SITE_URL,
  SLACK_URL,
  TUTORIAL_URL,
} from "@/lib/site";
import { useCases } from "@/lib/use-cases";
import { vendors } from "@/lib/vendors";

const ADOPTERS = [
  { name: "Bird", src: "/images/company2.png", width: 140, height: 36, className: "h-6 brightness-0" },
  { name: "Corelight", src: "/images/company1.png", width: 900, height: 257, className: "h-9" },
  { name: "Foursquare", src: "/images/foursquare-logo.png", width: 800, height: 182, className: "h-7" },
  { name: "Intel", src: "/images/intel-logo.png", width: 800, height: 316, className: "h-8" },
  { name: "LangChain", src: "/images/langchain-logo.svg", width: 131, height: 24, className: "h-6" },
  { name: "Lyft", src: "/images/lyft-logo.png", width: 2560, height: 1814, className: "h-8 brightness-0" },
  { name: "Neo4j", src: "/images/neo4j-logo.svg", width: 7121, height: 2372, className: "h-8" },
  { name: "SeatGeek", src: "/images/seatgeek-logo.png", width: 820, height: 585, className: "h-11 brightness-0" },
  { name: "Superhuman", src: "/images/superhuman.png", width: 2001, height: 287, className: "h-5" },
  { name: "Thought Machine", src: "/images/company3.svg", width: 284, height: 80, className: "h-9" },
  { name: "Tines", src: "/images/tines-logo.svg", width: 103, height: 32, className: "h-8" },
  { name: "Veriff", src: "/images/veriff-logo.svg", width: 1000, height: 271, className: "h-6" },
];

const STEPS = [
  {
    title: "Start a Neo4j database",
    body: "This runs Neo4j in Docker and accepts connections only from your machine.",
    // NEO4J_AUTH=none turns off the password, so the ports stay on the loopback address.
    command:
      "docker run -d \\\n  -p 127.0.0.1:7474:7474 \\\n  -p 127.0.0.1:7687:7687 \\\n  -v data:/data \\\n  -e NEO4J_AUTH=none \\\n  neo4j:5-community",
  },
  {
    title: "Sync your infrastructure",
    body: "Cartography reads your AWS account with the credentials in your shell, then writes what it finds to Neo4j.",
    command: "pip install cartography\ncartography \\\n  --neo4j-uri bolt://localhost:7687 \\\n  --selected-modules aws",
  },
  {
    title: "Explore the map",
    body: "Open Neo4j Browser at localhost:7474 and run this query to see what's in your AWS account.",
    command: "MATCH p = (:AWSAccount)-[:RESOURCE]->()\nRETURN p LIMIT 50",
  },
];

const WALL = [
  "aws", "azure", "gcp", "kubernetes", "github", "gitlab", "okta",
  "microsoft", "googleworkspace", "cloudflare", "snowflake", "databricks", "openai", "anthropic",
  "crowdstrike", "sentinelone", "trivy", "semgrep", "tailscale", "vercel", "slack",
  "jamf", "pagerduty", "sentry", "supabase", "digitalocean", "keycloak", "jira",
];
const WALL_COLUMNS = 7;

const USE_CASE_COLORS = [
  "bg-land-deep text-ink",
  "bg-ocean text-white",
  "bg-panel text-white dark:bg-panel-deep",
  "bg-tangerine text-navy dark:bg-[#B4481F] dark:text-white",
];

const FAQ = [
  {
    question: "What is Cartography?",
    answer:
      "Cartography is an open source Python tool that pulls assets from your cloud, identity, code, and SaaS providers and stores them, with the relationships between them, in a Neo4j graph database. Security and infrastructure teams use it for asset inventory, attack path analysis, and vulnerability management.",
  },
  {
    question: "What does infrastructure mapping mean?",
    answer:
      "Infrastructure mapping records which systems you run and how they connect: which role a server uses, which image a container runs, and who can read a bucket.",
  },
  {
    question: "Is Cartography free?",
    answer: "Yes. Cartography is free under the Apache 2.0 license.",
  },
  {
    question: "Where does my data go?",
    answer: "Into the Neo4j database that you run. Cartography reads from your providers and writes to that database.",
  },
  {
    question: "Do I need to know Cypher?",
    answer:
      "No. Give a coding agent such as Claude Code, Codex, or Cursor access to your Neo4j database, and it can write the Cypher and query the graph for you. The docs also have sample queries for many providers.",
  },
];

export default async function HomePage() {
  const stars = await getStars();
  const posts = getAllPosts().slice(0, 3);
  const wall = getIntegrations(WALL);

  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Cartography",
              url: SITE_URL,
              logo: `${SITE_URL}/images/cartography-logo.svg`,
              sameAs: [GITHUB_URL, CNCF_PROJECT_URL],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: "Cartography",
              url: SITE_URL,
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "SoftwareApplication",
              name: "Cartography",
              url: SITE_URL,
              applicationCategory: "SecurityApplication",
              operatingSystem: "Linux, macOS",
              license: "https://www.apache.org/licenses/LICENSE-2.0",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        }}
      />
      <SiteHeader />
      <main id="main">
        <section className="overflow-hidden bg-sea">
          <HeroMap>
            <div>
              <h1 className="text-[3.25rem] leading-[0.95] tracking-[-0.02em] sm:text-7xl xl:text-[5rem]">
                Cartography maps your infrastructure
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
                An open source tool that syncs your cloud, identity, code, and SaaS assets into a Neo4j graph, so you
                can query how they connect.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <SiteLink href={INSTALL_URL} className="btn btn-primary">
                  Get started
                </SiteLink>
                <CopyCommand command="pip install cartography" />
              </div>
            </div>
          </HeroMap>
          <div className="h-16" />
        </section>
        <div aria-hidden className="dither text-sea" />

        <section aria-labelledby="adopters" className="page pt-4 text-center">
          <h2 id="adopters" className="text-2xl sm:text-3xl">
            Used by 70+ organizations
          </h2>
          <ul className="mx-auto mt-8 grid max-w-[66rem] grid-cols-3 items-center justify-items-center gap-x-6 gap-y-7 sm:grid-cols-4 sm:gap-x-9 lg:grid-cols-6">
            {ADOPTERS.map(({ name, src, width, height, className }) => (
              <li key={name}>
                <Image
                  src={src}
                  alt={name}
                  width={width}
                  height={height}
                  unoptimized={src.endsWith(".svg")}
                  className={`w-auto max-w-full object-contain opacity-75 mix-blend-multiply grayscale dark:mix-blend-screen dark:invert ${className}`}
                />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="quickstart" className="page pt-20 lg:pt-28">
          <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
            <div className="lg:sticky lg:top-12 lg:self-start">
              <h2 id="quickstart" className="h-section">
                Draw your first map
              </h2>
              <p className="lede mt-5">
                You need Python, Docker, and AWS credentials with read access. Everything runs on your laptop.
              </p>
              <SiteLink href={TUTORIAL_URL} className="btn btn-plain mt-7">
                Follow the tutorial
              </SiteLink>
            </div>
            <ol>
              {STEPS.map(({ title, body, command }, i) => (
                <li key={title} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 pb-12 last:pb-0">
                  {i < STEPS.length - 1 && (
                    <span aria-hidden className="absolute bottom-2 left-[1.4rem] top-14 border-l-[3px] border-dashed border-coral" />
                  )}
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-outline bg-land-deep font-display text-2xl font-extrabold leading-none">
                    {i + 1}
                  </span>
                  <div className="min-w-0 pt-1.5">
                    <h3 className="text-2xl sm:text-[1.75rem]">{title}</h3>
                    <p className="mb-4 mt-2 max-w-xl leading-relaxed text-ink-soft">{body}</p>
                    <CopyCommand command={command} tone="navy" />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="integrations" className="page pt-20 lg:pt-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 id="integrations" className="h-section">
                {integrationCount} integrations
              </h2>
              <p className="lede mt-4">
                They all write to the same graph, so one query can start at an Okta user and end at an S3 bucket.
              </p>
            </div>
            <Link href="/integrations" className="btn btn-plain self-start md:self-auto">
              See every integration
            </Link>
          </div>
          <div className="mt-10 rounded-2xl border-[2.5px] border-outline bg-sea p-2 sm:p-3 lg:pb-6 lg:pr-6">
            <div aria-hidden className="hidden grid-cols-7 pb-1.5 pl-7 text-center text-sm font-semibold text-accent-deep lg:grid">
              {Array.from({ length: WALL_COLUMNS }, (_, i) => (
                <span key={i}>{String.fromCharCode(65 + i)}</span>
              ))}
            </div>
            <div className="flex">
              <div aria-hidden className="hidden w-7 flex-col items-center justify-around pr-1 text-sm font-semibold text-accent-deep lg:flex">
                {Array.from({ length: wall.length / WALL_COLUMNS }, (_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
              <ul className="grid flex-1 grid-cols-3 gap-px overflow-hidden rounded-lg bg-sea-deep sm:grid-cols-4 lg:grid-cols-7">
                {wall.map((integration, i) => (
                  <li key={integration.id} className={i >= 16 ? "hidden lg:block" : i >= 12 ? "hidden sm:block" : undefined}>
                    <SiteLink
                      href={integrationDocsUrl(integration.id)}
                      className="flex h-full flex-col items-center gap-3 bg-paper px-2 py-5 lg:py-7 text-center text-sm font-medium transition-colors hover:bg-land"
                    >
                      <IntegrationIcon integration={integration} size={34} />
                      {integration.name}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="use-cases" className="page pt-20 lg:pt-32">
          <h2 id="use-cases" className="h-section max-w-2xl">
            What teams use it for
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {useCases.map(({ slug, name, summary, path }, i) => (
              <li key={slug} className={`relative flex flex-col rounded-2xl p-7 sm:p-9 ${USE_CASE_COLORS[i]}`}>
                <h3 className="text-3xl sm:text-4xl">
                  <Link href={`/use-cases/${slug}`} className="underline decoration-[color-mix(in_srgb,currentColor_40%,transparent)] decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:rounded-2xl hover:decoration-current">
                    {name}
                  </Link>
                </h3>
                <p className="mb-10 mt-3 max-w-md text-lg leading-relaxed lg:mb-14">{summary}</p>
                <div className="mt-auto">
                  <Trail stops={path} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="community" className="page pt-20 lg:pt-32">
          <div className="dots grid grid-cols-1 gap-12 rounded-2xl border-[2.5px] border-outline bg-land p-7 sm:p-12 lg:grid-cols-2">
            <div>
              <h2 id="community" className="h-section">
                Join the crew
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed">
                More than 150 people have contributed to Cartography. The maintainers are in #cartography on CNCF Slack.
              </p>
              <p className="mt-6 flex items-center gap-2 font-semibold">
                <Star size={20} weight="fill" className="text-[rgb(var(--route))]" aria-hidden />
                {formatStars(stars)} stars on GitHub
              </p>
            </div>
            <ul className="divide-y-2 divide-outline/20 lg:-my-5">
              {[
                { href: SLACK_URL, icon: SlackLogo, title: "Chat on Slack", body: "#cartography on the CNCF workspace" },
                { href: MEETING_URL, icon: CalendarBlank, title: "Come to the monthly meeting", body: "Open to everyone, on Zoom" },
                { href: DISCUSSIONS_URL, icon: ChatsCircle, title: "Start a discussion", body: "Questions, ideas, and show and tell" },
                { href: "/community", icon: GithubLogo, title: "Make your first contribution", body: "Guides for new contributors" },
              ].map(({ href, icon: Icon, title, body }) => (
                <li key={title}>
                  <SiteLink
                    href={href}
                    className="group flex items-center gap-5 rounded-lg py-5"
                  >
                    <Icon size={28} weight="fill" className="shrink-0 text-accent-deep" aria-hidden />
                    <span>
                      <span className="block text-lg font-semibold underline-offset-4 group-hover:underline">{title}</span>
                      <span className="block">{body}</span>
                    </span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="blog" className="page pt-20 lg:pt-32">
          <div className="flex items-end justify-between gap-6">
            <h2 id="blog" className="h-section">
              Field notes
            </h2>
            <Link href="/blog" className="link shrink-0">
              Read the blog
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug} className="border-t-[3px] border-outline pt-5">
                <time dateTime={post.date} className="text-sm text-ink-soft">
                  {formatDate(post.date)}
                </time>
                <h3 className="mt-2 text-2xl leading-tight">
                  <Link href={`/blog/${post.slug}`} className="underline-offset-4 hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{post.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq" className="page grid grid-cols-1 gap-x-16 gap-y-8 pt-20 lg:pt-32 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <h2 id="faq" className="h-section">
            Common questions
          </h2>
          <Faq items={FAQ} />
        </section>

        <section aria-labelledby="commercial-support" className="page pt-20 lg:pt-24">
          <div className="grid grid-cols-1 items-center gap-x-12 gap-y-8 rounded-2xl bg-sea p-8 sm:p-10 lg:grid-cols-2">
            <div>
              <h2 id="commercial-support" className="text-3xl sm:text-4xl">
                Want help running Cartography?
              </h2>
              <p className="mt-3 max-w-lg text-lg leading-relaxed">
                Listed vendors offer commercial support for Cartography or products built on it.{" "}
                <Link href="/commercial-support" className="link !text-accent-deep">
                  See how companies get listed
                </Link>
                .
              </p>
            </div>
            <ul className="flex flex-wrap gap-3 lg:justify-end">
              {vendors.map(({ name, logo, website }) => (
                <li key={name}>
                  <SiteLink
                    href={website}
                    className="flex h-24 w-64 items-center justify-center rounded-xl border-2 border-outline bg-paper transition-colors hover:bg-surface"
                  >
                    <Image src={logo.src} alt={name} width={logo.width} height={logo.height} unoptimized className="h-auto w-40 dark:invert" />
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
