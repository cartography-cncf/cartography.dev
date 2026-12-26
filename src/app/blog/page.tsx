import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllPosts } from "@/lib/blog";
import { formatDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/site";

const description =
  "Project updates, technical deep dives, and community stories from the people who build and use Cartography.";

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
        <PageHero title="The Cartography blog" intro={description} />
        <ul className="page">
          {getAllPosts().map((post) => (
            <li
              key={post.slug}
              className="relative grid grid-cols-1 gap-x-12 gap-y-2 border-t-2 border-rule py-8 first:border-t-0 first:pt-0 md:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <div className="text-navy-soft md:pt-1.5">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.author && <p>{post.author}</p>}
              </div>
              <div className="max-w-3xl">
                <h2 className="text-3xl leading-tight">
                  <Link href={`/blog/${post.slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline">
                    {post.title}
                  </Link>
                </h2>
                {post.summary && <p className="mt-2 leading-relaxed text-navy-soft">{post.summary}</p>}
              </div>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
