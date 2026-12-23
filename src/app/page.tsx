import type { Metadata } from "next";
import Link from "next/link";
import HomeClient from "./home-client";
import { blogPosts } from "@/lib/blog-posts";
import { ALL_CATEGORY_HUBS, getCategoryHubPath } from "@/lib/category-hubs";
import {
	SITE_DESCRIPTION,
	SITE_EMAIL,
	SITE_LAUNCH_DATE,
	SITE_NAME,
	SITE_OWNER,
	SITE_TITLE,
	SITE_URL,
} from "@/lib/constant";
import { ArrowRight, BookOpen, Cpu, HelpCircle, Layers, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
	title: SITE_TITLE,
	description: SITE_DESCRIPTION,
	alternates: { canonical: SITE_URL },
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		type: "website",
		url: SITE_URL,
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		siteName: SITE_NAME,
		images: [
			{
				url: `${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`,
				width: 1200,
				height: 675,
				alt: `${SITE_NAME} — 50 free online web tools`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		images: [`${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`],
	},
};

const homeFaqs = [
	{
		question: "Do I need an account or subscription to use ToolsProTech?",
		answer:
			"No. Every utility on ToolsProTech opens directly in your browser without account sign-ups, login walls, or paid usage tiers.",
	},
	{
		question: "Can I use generated outputs for commercial or client projects?",
		answer:
			"Yes. Personal, educational, and commercial use of the tools and the outputs you generate for your own or client projects is allowed under our Terms of Service.",
	},
	{
		question: "Do tools run locally in my browser or on a server?",
		answer:
			"Most calculators, text counters, JSON/Base64 formatters, Canvas image converters, and pdf-lib PDF utilities run inside your browser. Only network-dependent tools (Domain Age Checker, Domain IP Lookup, WordPress Theme & Plugin Detector, My IP Address, Currency Converter, and Article Rewriter & Paraphraser) send queries to a dedicated server API route.",
	},
	{
		question: "Should I verify calculator or legal template results independently?",
		answer:
			"Yes. Financial, health, GPA, and AdSense calculators use standard mathematical formulas as planning estimates, and policy generators produce starter drafts—not legal or professional advice.",
	},
	{
		question: "How can I report a bug or request a correction?",
		answer: `Email ${SITE_EMAIL} or visit the Contact page with steps to reproduce the issue so ${SITE_OWNER} can review and fix it.`,
	},
];

export default function HomePage() {
	const featuredGuides = blogPosts.slice(0, 4);

	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: homeFaqs.map((faq) => ({
			"@type": "Question",
			name: faq.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: faq.answer,
			},
		})),
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100'>
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
			<HomeClient />

			{/* Category Hubs, Editorial Overview, Architecture & FAQ */}
			<section className='border-t border-slate-200 bg-white py-14 px-4'>
				<div className='container mx-auto max-w-6xl space-y-12'>
					{/* 8 Indexable Category Hubs */}
					<div>
						<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6'>
							<div className='flex items-center gap-2'>
								<Layers className='w-5 h-5 text-blue-600' />
								<h2 className='text-2xl font-bold text-slate-900'>
									Browse All 8 Tool Category Hubs
								</h2>
							</div>
							<Link
								href='/tools'
								className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800'>
								<span>Open full directory</span>
								<ArrowRight className='w-4 h-4' />
							</Link>
						</div>
						<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
							{ALL_CATEGORY_HUBS.map((hub) => (
								<Link
									key={hub.slug}
									href={getCategoryHubPath(hub.slug)}
									className='group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-5 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all'>
									<div>
										<h3 className='font-bold text-slate-900 text-base group-hover:text-blue-700'>
											{hub.category} Tools
										</h3>
										<p className='mt-2 text-xs leading-5 text-slate-600 line-clamp-3'>
											{hub.metaDescription}
										</p>
									</div>
									<span className='mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700'>
										<span>Explore {hub.category} hub</span>
										<ArrowRight className='w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform' />
									</span>
								</Link>
							))}
						</div>
					</div>

					<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
						<article className='rounded-2xl border border-slate-200 bg-slate-50/70 p-6 md:p-8 space-y-4'>
							<div className='flex items-center gap-2 text-blue-700 font-semibold text-sm uppercase tracking-wider'>
								<ShieldCheck className='w-4 h-4' />
								<span>Platform Overview</span>
							</div>
							<h2 className='text-2xl font-bold text-slate-900'>
								Built and Maintained by {SITE_OWNER}
							</h2>
							<p className='text-slate-600 leading-7'>
								{SITE_NAME} launched in {SITE_LAUNCH_DATE} as a focused web toolkit operated by{" "}
								{SITE_OWNER}. Instead of spreading basic utilities across dozens of ad-heavy
								single-purpose pages or gating basic exports behind sign-up prompts, all 50 utilities
								live in one structured directory organized into eight clear categories: SEO,
								Calculator, Text, Image, PDF, Security, Developer, and Generator tools.
							</p>
							<p className='text-slate-600 leading-7'>
								Each tool page pairs its interactive workspace with explicit controls documentation,
								worked input-and-output examples, underlying mathematical or formatting rules, and
								honest notes on technical limits. Visitors can use every utility for personal study,
								publishing, web maintenance, or commercial client work without registering an account.
							</p>
						</article>

						<article className='rounded-2xl border border-slate-200 bg-slate-50/70 p-6 md:p-8 space-y-4'>
							<div className='flex items-center gap-2 text-purple-700 font-semibold text-sm uppercase tracking-wider'>
								<Cpu className='w-4 h-4' />
								<span>Client-Side &amp; Server Route Architecture</span>
							</div>
							<h2 className='text-2xl font-bold text-slate-900'>
								Transparent Processing for Every Utility
							</h2>
							<p className='text-slate-600 leading-7'>
								Client-side utilities run directly inside your browser tab using standard JavaScript,
								Web Crypto APIs, HTML5 Canvas, and client-side PDF object libraries. That covers word
								and case formatting, text comparisons, password generation, QR encoding, raster image
								resizing and format conversions, PDF merging and splitting, JSON validation, and
								financial or academic calculators—so your local files and draft notes stay on your
								own device.
							</p>
							<p className='text-slate-600 leading-7'>
								Six tools require live network lookups or external feeds that cannot execute from a
								browser alone: Domain Age Checker, Domain IP Lookup, WordPress Theme &amp; Plugin Detector, My IP
								Address, Currency Converter, and Article Rewriter &amp; Paraphraser. When you submit a query on those
								six pages, the browser calls a {SITE_NAME} API route so the server can query
								authoritative DNS/RDAP registries, public IP/ASN data, reference exchange rates, or
								the configured rewriting endpoint. Review our{" "}
								<Link href='/privacy' className='text-blue-600 underline hover:text-blue-800'>
									Privacy Policy
								</Link>{" "}
								and{" "}
								<Link href='/about' className='text-blue-600 underline hover:text-blue-800'>
									About page
								</Link>{" "}
								for full details.
							</p>
						</article>
					</div>

					{/* Frequently Asked Questions */}
					<div className='rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xs'>
						<div className='flex items-center gap-2 mb-6'>
							<HelpCircle className='w-5 h-5 text-blue-600' />
							<h2 className='text-2xl font-bold text-slate-900'>
								Frequently Asked Questions About {SITE_NAME}
							</h2>
						</div>
						<dl className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							{homeFaqs.map((faq) => (
								<div
									key={faq.question}
									className='rounded-xl border border-slate-100 bg-slate-50/70 p-4'>
									<dt className='font-semibold text-slate-900 text-base'>
										{faq.question}
									</dt>
									<dd className='mt-2 text-sm leading-6 text-slate-600'>
										{faq.answer}
									</dd>
								</div>
							))}
						</dl>
					</div>

					{/* Latest Technical Articles */}
					<div>
						<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6'>
							<div className='flex items-center gap-2'>
								<BookOpen className='w-5 h-5 text-indigo-600' />
								<h2 className='text-2xl font-bold text-slate-900'>
									Latest Technical Guides &amp; Reference Articles
								</h2>
							</div>
							<Link
								href='/blog'
								className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800'>
								<span>Read all {blogPosts.length} articles</span>
								<ArrowRight className='w-4 h-4' />
							</Link>
						</div>
						<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
							{featuredGuides.map((post) => (
								<Link
									key={post.slug}
									href={`/blog/${post.slug}`}
									className='group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all'>
									<div>
										<div className='aspect-[16/9] w-full overflow-hidden border-b border-slate-200/70 bg-slate-100'>
											<img
												src={post.image.src}
												alt={post.image.alt}
												width={post.image.width}
												height={post.image.height}
												className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
												loading='lazy'
											/>
										</div>
										<div className='p-5 pb-0'>
											<span className='inline-block text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2'>
												{post.category}
											</span>
											<h3 className='font-bold text-slate-900 text-base leading-snug group-hover:text-blue-700'>
												{post.title}
											</h3>
											<p className='mt-2 text-xs leading-5 text-slate-600 line-clamp-3'>
												{post.description}
											</p>
										</div>
									</div>
									<div className='mx-5 mb-5 mt-4 pt-3 border-t border-slate-200/70 space-y-1 text-xs text-slate-500'>
										<div className='text-slate-600'>Published {post.publishedAt}</div>
										<div className='flex items-center justify-between gap-2'>
											<span className='font-semibold text-blue-700'>
												{post.updatedAt ? `Updated ${post.updatedAt}` : `Published ${post.publishedAt}`}
											</span>
											<span className='shrink-0 font-medium text-blue-600 group-hover:translate-x-0.5 transition-transform'>
												Read &rarr;
											</span>
										</div>
									</div>
								</Link>
							))}
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
