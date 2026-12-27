"use client";

import { usePathname } from "next/navigation";
import { DOCS_URL } from "@/lib/site";
import { SiteLink } from "./SiteLink";

const LINKS = [
  { href: DOCS_URL, label: "Docs" },
  { href: "/integrations", label: "Integrations" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/blog", label: "Blog" },
  { href: "/community", label: "Community" },
  { href: "/commercial-support", label: "Commercial support" },
];

/** The main navigation links, with the section that the visitor is in marked. */
export function NavLinks({ variant }: { variant: "bar" | "menu" }) {
  const pathname = usePathname();

  return (
    <>
      {LINKS.map(({ href, label }) => {
        const current = pathname === href || pathname.startsWith(`${href}/`);
        const style =
          variant === "bar"
            ? `px-3 py-2 ${current ? "bg-surface dark:bg-sea-deep" : "hover:bg-surface/70 dark:hover:bg-sea-deep/60"}`
            : `block px-4 py-3 text-lg ${current ? "bg-land" : "hover:bg-sea-pale"}`;
        return (
          <SiteLink
            key={href}
            href={href}
            aria-current={current ? (pathname === href ? "page" : "true") : undefined}
            className={`rounded-lg font-medium transition-colors ${style}`}
          >
            {label}
          </SiteLink>
        );
      })}
    </>
  );
}
