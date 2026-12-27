import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/site";

const description =
  "Release news, engineering write-ups, and talks from Cartography maintainers and users.";

export const metadata = pageMetadata({
  title: "Blog | Cartography",
  socialTitle: "Cartography blog",
  description,
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero title="Cartography blog" intro={description} />
        <ul className="page pt-4 sm:pt-8">
          {getAllPosts().map((post) => (
            <li
              key={post.slug}
              className="relative grid grid-cols-1 gap-x-12 gap-y-3 border-t-2 border-rule py-6 md:py-8 first:border-t-0 first:pt-0 md:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <div className="max-w-3xl">
                <h2 className="text-2xl leading-tight md:text-3xl md:leading-tight">
                  <Link href={`/blog/${post.slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
                    {post.title}
                  </Link>
                </h2>
                {post.summary && <p className="mt-2 leading-relaxed text-ink-soft">{post.summary}</p>}
              </div>
              <div className="flex flex-wrap justify-between gap-x-4 text-sm text-ink-soft md:order-first md:block md:pt-1.5 md:text-base">
                {post.author && <p className="font-medium text-ink md:hidden">{post.author}</p>}
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.author && <p className="hidden md:block">{post.author}</p>}
              </div>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
