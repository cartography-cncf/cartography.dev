import type { Metadata } from "next";

export const SITE_URL = "https://cartography.dev";
export const SITE_NAME = "Cartography";
export const DOCS_URL = "https://docs.cartography.dev/";
export const INSTALL_URL = `${DOCS_URL}install.html`;
export const TUTORIAL_URL = `${DOCS_URL}usage/tutorial.html`;
export const SCHEMA_URL = `${DOCS_URL}usage/schema.html`;
export const RULES_URL = `${DOCS_URL}usage/rules.html`;
export const GITHUB_URL = "https://github.com/cartography-cncf/cartography";
export const DISCUSSIONS_URL = `${GITHUB_URL}/discussions`;
export const CONTRIBUTING_URL = `${GITHUB_URL}/blob/master/CONTRIBUTING.md`;
export const SECURITY_URL = `${GITHUB_URL}/blob/master/SECURITY.md`;
export const SLACK_URL = "https://communityinviter.com/apps/cloud-native/cncf";
export const MEETING_URL =
  "https://zoom-lfx.platform.linuxfoundation.org/meetings/cartography?view=week";
export const MINUTES_URL =
  "https://docs.google.com/document/d/1VyRKmB0dpX185I15BmNJZpfAJ_Ooobwz0U1WIhjDxvw";
export const RECORDINGS_URL =
  "https://www.youtube.com/playlist?list=PLMga2YJvAGzidUWJB_fnG7EHI4wsDDsE1";
export const CNCF_PROJECT_URL = "https://www.cncf.io/projects/cartography/";

/** Metadata for one page. Next.js replaces nested objects instead of merging them, so every page needs the full set. */
export function pageMetadata({
  title,
  socialTitle = title,
  description,
  path,
}: {
  title: string;
  socialTitle?: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cartography" }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function isExternal(href: string): boolean {
  return /^https?:/.test(href) && new URL(href).host !== new URL(SITE_URL).host;
}
