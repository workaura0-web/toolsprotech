import type { Metadata } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { SITE_NAME, SITE_URL } from "@/lib/constant";
import { BlogIndexClient } from "./blog-index-client";

export const revalidate = 60;

export const metadata: Metadata = {
	title: "Technical Guides & Blog — SEO, Dev & Web | ToolsProTech",
	description:
		"Browse 42 practical guides covering technical SEO, DNS, HTTP caching, calculators, PDFs, WebP images, security, JavaScript encoding, and privacy policies.",
	alternates: {
		canonical: `${SITE_URL}/blog`,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-snippet": -1,
			"max-image-preview": "large",
			"max-video-preview": -1,
		},
	},
	openGraph: {
		type: "website",
		url: `${SITE_URL}/blog`,
		title: "Technical Guides & Blog | ToolsProTech",
		description:
			"Browse 42 practical guides covering technical SEO, DNS, HTTP caching, calculators, PDFs, WebP images, security, and web development.",
		siteName: SITE_NAME,
		images: [
			{
				url: `${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`,
				width: 1200,
				height: 675,
				alt: "ToolsProTech technical guides and blog",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Technical Guides & Blog | ToolsProTech",
		description:
			"Practical guides on SEO, DNS, calculators, PDF privacy, WebP images, password entropy, and web standards.",
		images: [`${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`],
	},
};

export default function BlogPage() {
	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-10'>
			<div className='container mx-auto max-w-6xl'>
				<div className='mb-10 text-center'>
					<p className='text-sm font-semibold uppercase tracking-[0.2em] text-blue-600'>
						Blog &amp; Guides
					</p>
					<h1 className='mt-4 text-4xl font-bold text-slate-900'>
						Practical guides for web utilities and technical craft
					</h1>
					<p className='mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600'>
						{blogPosts.length} original walkthroughs covering technical SEO, domain checks,
						calculators, writing clarity, WebP optimization, PDF privacy, security, and web
						development standards.
					</p>
				</div>

				<BlogIndexClient posts={blogPosts} />
			</div>
		</div>
	);
}
