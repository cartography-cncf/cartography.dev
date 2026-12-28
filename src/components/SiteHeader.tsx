import Link from "next/link";
import { GithubLogo, List, Star } from "@phosphor-icons/react/dist/ssr";
import { formatStars, getStars } from "@/lib/github";
import { GITHUB_URL } from "@/lib/site";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { SiteLink } from "./SiteLink";

export async function SiteHeader() {
  const stars = await getStars();

  return (
    <header className="relative -mb-px bg-sea">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div className="page relative z-20 flex h-[4.75rem] items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="-ml-1 shrink-0 rounded-lg sm:-ml-1.5" aria-label="Cartography home">
          <Logo className="h-10 w-auto sm:h-[3.9rem]" />
        </Link>

        <nav aria-label="Main" className="ml-4 mr-auto hidden items-center gap-1 xl:flex">
          <NavLinks variant="bar" />
        </nav>

        <div className="flex items-center gap-2">
          <SiteLink href={GITHUB_URL} className="btn btn-plain !px-3.5 !pb-2.5 !pt-2 !text-[0.95rem]">
            <GithubLogo size={20} weight="fill" aria-hidden />
            <span className="hidden sm:inline">GitHub</span>
            <span className="flex items-center gap-1 text-ink-soft max-[359px]:sr-only">
              <Star size={15} weight="fill" className="text-tangerine" aria-hidden />
              {formatStars(stars)}
              <span className="sr-only">stars</span>
            </span>
          </SiteLink>
          <details className="group xl:hidden">
            <summary
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg hover:bg-surface/70 [&::-webkit-details-marker]:hidden"
              aria-label="Menu"
            >
              <List size={26} weight="bold" aria-hidden />
            </summary>
            <nav
              aria-label="Main"
              className="absolute inset-x-5 top-[4.5rem] rounded-2xl border-[2.5px] border-outline bg-paper p-3 shadow-[0_6px_0_rgb(var(--outline))] sm:inset-x-8"
            >
              <NavLinks variant="menu" />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
