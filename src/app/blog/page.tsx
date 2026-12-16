import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/constant";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog & Guides | ToolsProTech",
  description:
    "Practical technical guides covering SEO diagnostics, HTTP caching, DNS behavior, image optimization, accessible UI design, and student workflows.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
};

export default function BlogPage() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-10 px-4'>
      <div className='container mx-auto max-w-6xl'>
        <div className='mb-10 text-center'>
          <p className='text-sm font-semibold uppercase tracking-[0.2em] text-blue-600'>Blog &amp; Guides</p>
          <h1 className='mt-4 text-4xl font-bold text-slate-900'>Practical guides for web utilities and technical craft</h1>
          <p className='mt-4 mx-auto max-w-2xl text-base leading-7 text-slate-600'>
            Detailed walkthroughs covering technical SEO workflows, domain checks, HTTP caching, DNS propagation, image optimization, accessible web typography, and student productivity.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className='group block h-full'>
              <article className='flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg'>
                <div>
                  <div className='aspect-[16/9] w-full overflow-hidden border-b border-slate-100 bg-slate-50'>
                    <img
                      src={post.image.src}
                      alt={post.image.alt}
                      width={post.image.width}
                      height={post.image.height}
                      className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
                      loading='lazy'
                    />
                  </div>
                  <div className='p-6 pb-0'>
                    <div className='mb-3 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700'>
                      {post.category}
                    </div>
                    <h2 className='text-xl font-bold text-slate-900 group-hover:text-blue-700'>
                      {post.title}
                    </h2>
                    <p className='mt-3 text-sm leading-6 text-slate-600'>{post.description}</p>
                  </div>
                </div>
                <div className='mx-6 mb-6 mt-5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500 space-y-1'>
                  <div>By {post.author}</div>
                  <div className='flex items-center justify-between'>
                    <span>{post.updatedAt ? `Updated ${post.updatedAt}` : post.publishedAt}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
