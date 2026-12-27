import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { isExternal } from "@/lib/site";

/** A link that opens in a new tab when it leaves the site. */
export function SiteLink({ href, children, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  if (!isExternal(href)) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
