import Link from "next/link";
import { GithubLogo, List, Star } from "@phosphor-icons/react/dist/ssr";
import { formatStars, getStars } from "@/lib/github";
import { DOCS_URL, GITHUB_URL } from "@/lib/site";
import { Logo } from "./Logo";

const LINKS = [
  { href: DOCS_URL, label: "Docs" },
  { href: "/integrations", label: "Integrations" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/blog", label: "Blog" },
  { href: "/community", label: "Community" },
  { href: "/commercial-support", label: "Commercial support" },
];

/** `tone` matches the ground of the section below the header. */
export async function SiteHeader({ tone = "sea" }: { tone?: "sea" | "paper" }) {
  const stars = await getStars();

  return (
    <header className={`relative -mb-px ${tone === "sea" ? "bg-sea" : "bg-paper"}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div className="page relative z-20 flex h-[4.75rem] items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="-ml-2.5 shrink-0 rounded-lg sm:-ml-4" aria-label="Cartography home">
          <Logo className="h-10 w-auto sm:h-[3.9rem]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg px-3.5 py-2 font-medium transition-colors hover:bg-white/70"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={GITHUB_URL} className="btn btn-plain !px-3.5 !pb-2.5 !pt-2 !text-[0.95rem]">
            <GithubLogo size={20} weight="fill" aria-hidden />
            <span className="hidden sm:inline">GitHub</span>
            <span className="flex items-center gap-1 text-navy-soft">
              <Star size={15} weight="fill" className="text-tangerine" aria-hidden />
              {formatStars(stars)}
              <span className="sr-only">stars</span>
            </span>
          </a>
          <details className="group xl:hidden">
            <summary
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg hover:bg-white/70 [&::-webkit-details-marker]:hidden"
              aria-label="Menu"
            >
              <List size={26} weight="bold" aria-hidden />
            </summary>
            <nav
              aria-label="Main"
              className="absolute inset-x-5 top-[4.5rem] rounded-2xl border-[2.5px] border-navy bg-paper p-3 shadow-[0_6px_0_#14294F] sm:inset-x-8"
            >
              {LINKS.map(({ href, label }) => (
                <a key={href} href={href} className="block rounded-lg px-4 py-3 text-lg font-medium hover:bg-sea-pale">
                  {label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
