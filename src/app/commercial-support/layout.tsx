import type { Metadata } from "next";

const description =
  "Companies that offer commercial support for Cartography, the CNCF open source security graph, or products built on it.";

export const metadata: Metadata = {
  title: "Commercial support | Cartography",
  description,
  alternates: {
    canonical: "/commercial-support",
  },
  openGraph: {
    title: "Cartography commercial support",
    description,
    url: "/commercial-support",
    siteName: "Cartography",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cartography commercial support",
    description,
  },
};

export default function CommercialSupportLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
