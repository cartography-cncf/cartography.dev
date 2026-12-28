import { notFound } from "next/navigation";
import { getAllPostSlugs, getPostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { ogSize, socialCard } from "@/lib/og";

export const alt = "Cartography blog";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  const post = getPostMeta(params.slug);
  if (!post) notFound();
  return socialCard({
    headline: post.title,
    detail: [post.author, formatDate(post.date)].filter(Boolean).join(", "),
  });
}
