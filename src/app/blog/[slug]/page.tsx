import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteLink } from "@/components/SiteLink";
import { getAllPostSlugs, getPostBySlug, getPostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { SITE_NAME, SITE_URL } from "@/lib/site";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostMeta(params.slug);
  if (!post) return {};

  return {
    title: `${post.title} | Cartography Blog`,
    description: post.summary,
    authors: post.author ? [{ name: post.author, url: post.authorUrl }] : undefined,
    alternates: { canonical: `/blog/${params.slug}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: `/blog/${params.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: post.author ? [post.author] : undefined,
      siteName: SITE_NAME,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  return (
    <>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          url,
          mainEntityOfPage: url,
          image: `${url}/opengraph-image`,
          author: post.author ? { "@type": "Person", name: post.author, url: post.authorUrl } : undefined,
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        }}
      />
      <SiteHeader />
      <main id="main">
        <article>
          <header className="bg-sea">
            <div className="mx-auto max-w-3xl px-5 pb-6 pt-8 sm:px-8 sm:pt-12">
              <Link href="/blog" className="inline-flex items-center gap-2 font-medium text-accent-deep hover:underline">
                <ArrowLeft size={18} weight="bold" aria-hidden />
                All posts
              </Link>
              <h1 className="mt-6 text-[2.5rem] leading-[1.05] tracking-[-0.01em] sm:text-5xl">{post.title}</h1>
              <p className="mt-5 text-ink">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.author && (
                  <>
                    {" by "}
                    {post.authorUrl ? (
                      <SiteLink href={post.authorUrl} className="link !text-accent-deep">
                        {post.author}
                      </SiteLink>
                    ) : (
                      post.author
                    )}
                  </>
                )}
              </p>
            </div>
          </header>
          <div aria-hidden className="dither text-sea" />
          <div className="prose mx-auto max-w-3xl px-5 sm:px-8" dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
