import Link from "next/link";
import { CalendarBlank, ChatsCircle, SlackLogo } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteLink } from "@/components/SiteLink";
import {
  CONTRIBUTING_URL,
  DISCUSSIONS_URL,
  DOCS_URL,
  GITHUB_URL,
  MEETING_URL,
  MINUTES_URL,
  RECORDINGS_URL,
  SECURITY_URL,
  SLACK_URL,
  pageMetadata,
} from "@/lib/site";

export const metadata = pageMetadata({
  title: "Community | Cartography",
  socialTitle: "Cartography community",
  description:
    "Join the Cartography community: monthly meetings, Slack, contributing, and security reporting for the open source project.",
  path: "/community",
});

const PLACES = [
  {
    icon: SlackLogo,
    title: "Slack",
    body: "Get help and talk with maintainers in #cartography on the CNCF workspace.",
    href: SLACK_URL,
    action: "Join CNCF Slack",
  },
  {
    icon: CalendarBlank,
    title: "Monthly meeting",
    body: (
      <>
        Bring a topic or just listen in. Past{" "}
        <SiteLink href={MINUTES_URL} className="link">
          minutes
        </SiteLink>{" "}
        and{" "}
        <SiteLink href={RECORDINGS_URL} className="link">
          recordings
        </SiteLink>{" "}
        are public.
      </>
    ),
    href: MEETING_URL,
    action: "See the calendar",
  },
  {
    icon: ChatsCircle,
    title: "GitHub Discussions",
    body: "Ask longer questions, propose ideas, and share what you built.",
    href: DISCUSSIONS_URL,
    action: "Open Discussions",
  },
];

const CONTRIBUTIONS = [
  {
    href: `${GITHUB_URL}/issues`,
    title: "Pick up an issue",
    body: "Fix a bug, improve the docs, or report something that looks wrong.",
  },
  {
    href: `${DOCS_URL}dev/writing-intel-modules.html`,
    title: "Add an integration",
    body: "Write a module for a provider that Cartography doesn't support yet.",
  },
  {
    href: CONTRIBUTING_URL,
    title: "Read the contributing guide",
    body: "Set up your environment, run the tests, and open a pull request.",
  },
];

export default function CommunityPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          title="Get involved"
          intro="Cartography is a CNCF Sandbox project. Talk to maintainers on Slack, come to the monthly meeting, or send a pull request."
        />

        <ul className="page pt-6 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {PLACES.map(({ icon: Icon, title, body, href, action }) => (
            <li key={title} className="flex flex-col items-start">
              <Icon size={44} weight="fill" className="text-accent" aria-hidden />
              <h2 className="mt-4 text-3xl">{title}</h2>
              <p className="mb-6 mt-2 flex-1 leading-relaxed text-ink-soft">{body}</p>
              <SiteLink href={href} className="btn btn-plain">
                {action}
              </SiteLink>
            </li>
          ))}
        </ul>

        <section aria-labelledby="contribute" className="page grid grid-cols-1 gap-x-16 gap-y-8 pt-24 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
          <div>
            <h2 id="contribute" className="h-section">
              Ways to contribute
            </h2>
            <p className="lede mt-4">Your first pull request doesn&apos;t have to be big.</p>
          </div>
          <ul className="divide-y-2 divide-rule border-y-2 border-rule">
            {CONTRIBUTIONS.map(({ href, title, body }) => (
              <li key={title} className="relative py-6">
                <h3 className="text-2xl">
                  <SiteLink href={href} className="underline decoration-accent/40 decoration-2 underline-offset-4 after:absolute after:inset-0 hover:decoration-accent">
                    {title}
                  </SiteLink>
                </h3>
                <p className="mt-1 text-ink-soft">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="page grid grid-cols-1 gap-4 pt-24 md:grid-cols-2">
          <section aria-labelledby="security" className="rounded-2xl bg-land p-8">
            <h2 id="security" className="text-3xl">
              Report a security issue
            </h2>
            <p className="mt-3 leading-relaxed">
              Please don&apos;t open a public issue. Follow the steps in the{" "}
              <SiteLink href={SECURITY_URL} className="link !text-accent-deep">
                security policy
              </SiteLink>
              .
            </p>
          </section>
          <section aria-labelledby="commercial-support" className="rounded-2xl bg-sea p-8">
            <h2 id="commercial-support" className="text-3xl">
              Commercial support
            </h2>
            <p className="mt-3 leading-relaxed">
              Companies that offer commercial support or products built on Cartography are listed on the{" "}
              <Link href="/commercial-support" className="link !text-accent-deep">
                commercial support page
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
