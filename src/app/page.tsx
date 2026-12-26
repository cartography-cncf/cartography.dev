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
  { name: "Bird", src: "/images/company2.png", width: 140, height: 36, className: "h-6" },
  { name: "Corelight", src: "/images/company1.png", width: 900, height: 257, className: "h-10" },
  { name: "Foursquare", src: "/images/foursquare-logo.png", width: 800, height: 182, className: "h-7" },
  { name: "Intel", src: "/images/intel-logo.png", width: 800, height: 316, className: "h-9" },
  { name: "LangChain", src: "/images/langchain-logo.svg", width: 131, height: 24, className: "h-6" },
  { name: "Lyft", src: "/images/lyft-logo.png", width: 2560, height: 1814, className: "h-9 brightness-0" },
  { name: "Neo4j", src: "/images/neo4j-logo.svg", width: 7121, height: 2372, className: "h-8" },
  { name: "SeatGeek", src: "/images/seatgeek-logo.png", width: 820, height: 585, className: "h-14" },
  { name: "Superhuman", src: "/images/superhuman.png", width: 2001, height: 287, className: "h-5" },
  { name: "Thought Machine", src: "/images/company3.svg", width: 284, height: 80, className: "h-10" },
  { name: "Tines", src: "/images/tines-logo.svg", width: 103, height: 32, className: "h-8" },
  { name: "Veriff", src: "/images/veriff-logo.svg", width: 1000, height: 271, className: "h-6" },
];

const STEPS = [
  {
    title: "Start a Neo4j database",
    body: "Your graph lives in a database that you run, on your own machine or servers.",
    command:
      "docker run -d --publish=7474:7474 --publish=7687:7687 \\\n  -v data:/data --env=NEO4J_AUTH=none neo4j:5-community",
  },
  {
    title: "Sync your infrastructure",
    body: "Cartography reads provider APIs with the credentials you already use, then writes assets and relationships.",
    command: "pip install cartography\ncartography --neo4j-uri bolt://localhost:7687 --selected-modules aws",
  },
  {
    title: "Explore the map",
    body: "Open the Neo4j browser at localhost:7474 and run a query, or run the built-in security rules.",
    command: "cartography-rules run all",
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
  "bg-panel text-white",
  "bg-tangerine text-navy",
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
      "Infrastructure mapping records which systems you run and how they connect: which role a server uses, which image a container runs, and who can read a bucket. A map answers questions that a list of assets can't.",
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
      "It helps, and it's quick to pick up: a query looks like the path it searches for. The docs have sample queries for every provider, and the built-in rules run without any Cypher.",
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
                Pull your cloud, identity, code, and SaaS assets into one graph. See what you have, who can reach it,
                and how it all connects.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={INSTALL_URL} className="btn btn-primary">
                  Get started
                </a>
                <a href={GITHUB_URL} className="btn btn-plain">
                  <Star size={18} weight="fill" className="text-tangerine" aria-hidden />
                  Star on GitHub
                </a>
              </div>
              <div className="mt-5 flex">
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
          <ul className="mx-auto mt-6 flex max-w-[54rem] flex-wrap items-center justify-center gap-x-9 gap-y-6">
            {ADOPTERS.map(({ name, src, width, height, className }) => (
              <li key={name}>
                <Image
                  src={src}
                  alt={name}
                  width={width}
                  height={height}
                  unoptimized={src.endsWith(".svg")}
                  className={`w-auto opacity-75 mix-blend-multiply grayscale dark:mix-blend-screen dark:invert ${className}`}
                />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="quickstart" className="page pt-28">
          <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
            <div className="lg:sticky lg:top-12 lg:self-start">
              <h2 id="quickstart" className="h-section">
                Draw your first map this afternoon
              </h2>
              <p className="lede mt-5">
                Cartography is a Python command and a Neo4j database. Run both on your laptop, then move them to a
                server when you&apos;re ready.
              </p>
              <a href={TUTORIAL_URL} className="btn btn-plain mt-7">
                Follow the tutorial
              </a>
            </div>
            <ol>
              {STEPS.map(({ title, body, command }, i) => (
                <li key={title} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 pb-12 last:pb-0">
                  {i < STEPS.length - 1 && (
                    <span aria-hidden className="absolute bottom-1 left-[1.4rem] top-14 border-l-[3px] border-dashed border-coral" />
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

        <section aria-labelledby="integrations" className="page pt-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 id="integrations" className="h-section">
                {integrationCount} places to chart
              </h2>
              <p className="lede mt-4">
                Every integration writes to the same graph, so a query can start in Okta, pass through AWS, and end at a
                container.
              </p>
            </div>
            <Link href="/integrations" className="btn btn-plain self-start md:self-auto">
              See every integration
            </Link>
          </div>
          <div className="mt-10 rounded-2xl border-[2.5px] border-outline bg-sea p-2 sm:p-3">
            <div aria-hidden className="hidden grid-cols-7 pb-1.5 pl-7 text-center text-sm font-semibold text-accent-deep lg:grid">
              {Array.from({ length: WALL_COLUMNS }, (_, i) => (
                <span key={i}>{String.fromCharCode(65 + i)}</span>
              ))}
            </div>
            <div className="flex">
              <div aria-hidden className="hidden w-7 flex-col justify-around text-sm font-semibold text-accent-deep lg:flex">
                {Array.from({ length: wall.length / WALL_COLUMNS }, (_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>
              <ul className="grid flex-1 grid-cols-3 gap-px overflow-hidden rounded-lg bg-sea-deep sm:grid-cols-4 lg:grid-cols-7">
                {wall.map((integration, i) => (
                  <li key={integration.id} className={i >= 24 ? "hidden sm:block" : undefined}>
                    <a
                      href={integrationDocsUrl(integration.id)}
                      className="flex h-full flex-col items-center justify-center gap-3 bg-paper px-2 py-7 text-center text-sm font-medium transition-colors hover:bg-land"
                    >
                      <IntegrationIcon integration={integration} size={34} />
                      {integration.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="use-cases" className="page pt-32">
          <h2 id="use-cases" className="h-section max-w-2xl">
            One map, many expeditions
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {useCases.map(({ slug, name, summary, path }, i) => (
              <li key={slug} className={`relative rounded-2xl p-7 sm:p-9 ${USE_CASE_COLORS[i]}`}>
                <h3 className="text-3xl sm:text-4xl">
                  <Link href={`/use-cases/${slug}`} className="underline-offset-[6px] after:absolute after:inset-0 after:rounded-2xl hover:underline">
                    {name}
                  </Link>
                </h3>
                <p className="mb-14 mt-3 max-w-md text-lg leading-relaxed">{summary}</p>
                <Trail stops={path} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="community" className="page pt-32">
          <div className="dots grid grid-cols-1 gap-12 rounded-2xl border-[2.5px] border-outline bg-land p-7 sm:p-12 lg:grid-cols-2">
            <div>
              <h2 id="community" className="h-section">
                Join the crew
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed">
                Cartography is built in the open by 150+ contributors. Ask a question, share a query, or add the
                integration you wish existed.
              </p>
              <p className="mt-6 flex items-center gap-2 font-semibold">
                <Star size={20} weight="fill" className="text-coral" aria-hidden />
                {formatStars(stars)} stars on GitHub
              </p>
            </div>
            <ul className="space-y-3">
              {[
                { href: SLACK_URL, icon: SlackLogo, title: "Chat on Slack", body: "#cartography on the CNCF workspace" },
                { href: MEETING_URL, icon: CalendarBlank, title: "Come to the monthly meeting", body: "Open to everyone, on Zoom" },
                { href: DISCUSSIONS_URL, icon: ChatsCircle, title: "Start a discussion", body: "Questions, ideas, and show and tell" },
                { href: "/community", icon: GithubLogo, title: "Make your first contribution", body: "Guides for new contributors" },
              ].map(({ href, icon: Icon, title, body }) => (
                <li key={title}>
                  <Link
                    href={href}
                    className="flex items-center gap-4 rounded-xl border-2 border-outline bg-paper px-5 py-4 transition-colors hover:bg-sea-pale"
                  >
                    <Icon size={28} weight="fill" className="shrink-0 text-accent" aria-hidden />
                    <span>
                      <span className="block font-semibold">{title}</span>
                      <span className="block text-ink-soft">{body}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="blog" className="page pt-32">
          <div className="flex items-end justify-between gap-6">
            <h2 id="blog" className="h-section">
              Field notes
            </h2>
            <Link href="/blog" className="link shrink-0">
              Read the blog
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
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

        <section aria-labelledby="faq" className="page grid grid-cols-1 gap-x-16 gap-y-8 pt-32 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <h2 id="faq" className="h-section">
            Common questions
          </h2>
          <Faq items={FAQ} />
        </section>

        <section aria-labelledby="commercial-support" className="page pt-24">
          <div className="grid grid-cols-1 items-center gap-x-12 gap-y-8 rounded-2xl bg-sea p-8 sm:p-10 lg:grid-cols-2">
            <div>
              <h2 id="commercial-support" className="text-3xl sm:text-4xl">
                Want help running Cartography?
              </h2>
              <p className="mt-3 max-w-lg text-lg leading-relaxed">
                These companies offer commercial support for Cartography or products built on it.{" "}
                <Link href="/commercial-support" className="link !text-accent-deep">
                  See how companies get listed
                </Link>
                .
              </p>
            </div>
            <ul className="flex flex-wrap gap-3 lg:justify-end">
              {vendors.map(({ name, logo, website }) => (
                <li key={name}>
                  <a
                    href={website}
                    className="flex h-24 w-64 items-center justify-center rounded-xl border-2 border-outline bg-paper transition-colors hover:bg-surface"
                  >
                    <Image src={logo.src} alt={name} width={logo.width} height={logo.height} unoptimized className="h-auto w-40 dark:invert" />
                  </a>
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
