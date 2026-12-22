import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
	ALL_CATEGORY_HUBS,
	getCategoryHub,
	getCategoryHubPath,
} from "@/lib/category-hubs";
import { toolsData } from "@/lib/tools-data";
import { blogPosts } from "@/lib/blog-posts";
import { SITE_NAME, SITE_URL } from "@/lib/constant";
import { ArrowRight, BookOpen, CheckCircle2, Cpu, HelpCircle, Layers, Wrench } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
	return ALL_CATEGORY_HUBS.map((hub) => ({ category: hub.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ category: string }>;
}): Promise<Metadata> {
	const { category } = await params;
	const hub = getCategoryHub(category);
	if (!hub) {
		return {
			title: `Category Not Found | ${SITE_NAME}`,
			robots: { index: false, follow: false },
		};
	}

	const url = `${SITE_URL}${getCategoryHubPath(hub.slug)}`;
	const ogImage = `${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`;

	return {
		title: hub.metaTitle,
		description: hub.metaDescription,
		alternates: { canonical: url },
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
			url,
			title: hub.metaTitle,
			description: hub.metaDescription,
			siteName: SITE_NAME,
			images: [{ url: ogImage, width: 1200, height: 675, alt: hub.h1 }],
		},
		twitter: {
			card: "summary_large_image",
			title: hub.metaTitle,
			description: hub.metaDescription,
			images: [ogImage],
		},
	};
}

export default async function CategoryHubPage({
	params,
}: {
	params: Promise<{ category: string }>;
}) {
	const { category } = await params;
	const hub = getCategoryHub(category);
	if (!hub) {
		notFound();
	}

	const categoryTools = Object.values(toolsData).filter(
		(tool) => tool.category === hub.category
	);
	const relatedGuides = blogPosts.filter(
		(post) =>
			hub.featuredGuideSlugs.includes(post.slug) ||
			post.category.toLowerCase() === hub.slug
	).slice(0, 6);

	const otherHubs = ALL_CATEGORY_HUBS.filter((item) => item.slug !== hub.slug);
	const pageUrl = `${SITE_URL}${getCategoryHubPath(hub.slug)}`;

	const jsonLd = [
		{
			"@context": "https://schema.org",
			"@type": "CollectionPage",
			"@id": `${pageUrl}#collection`,
			name: hub.h1,
			url: pageUrl,
			description: hub.metaDescription,
			isPartOf: { "@id": `${SITE_URL}/#website` },
			mainEntity: {
				"@type": "ItemList",
				numberOfItems: categoryTools.length,
				itemListElement: categoryTools.map((tool, index) => ({
					"@type": "ListItem",
					position: index + 1,
					name: tool.title,
					url: `${SITE_URL}/tools/${tool.slug}`,
					description: tool.metaDescription,
				})),
			},
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
				{ "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
				{ "@type": "ListItem", position: 3, name: hub.category, item: pageUrl },
			],
		},
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: hub.faqs.map((faq) => ({
				"@type": "Question",
				name: faq.question,
				acceptedAnswer: { "@type": "Answer", text: faq.answer },
			})),
		},
	];

	return (
		<main className='min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50'>
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>

			<section className='bg-slate-950 text-white py-14 px-4 border-b border-slate-800'>
				<div className='mx-auto max-w-6xl space-y-5'>
					<nav aria-label='Breadcrumb' className='text-xs text-slate-400'>
						<ol className='flex flex-wrap items-center gap-2'>
							<li>
								<Link href='/' className='hover:text-white transition-colors'>
									Home
								</Link>
							</li>
							<li>/</li>
							<li>
								<Link href='/tools' className='hover:text-white transition-colors'>
									Tools
								</Link>
							</li>
							<li>/</li>
							<li className='text-blue-400 font-semibold'>{hub.category}</li>
						</ol>
					</nav>

					<div className='inline-flex items-center gap-2 rounded-full bg-blue-500/15 border border-blue-400/25 px-3 py-1 text-xs font-semibold text-blue-300'>
						<Layers className='h-3.5 w-3.5' />
						<span>{categoryTools.length} Free {hub.category} Utilities</span>
					</div>

					<h1 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white'>
						{hub.h1}
					</h1>

					<p className='max-w-3xl text-base sm:text-lg leading-relaxed text-slate-300'>
						{hub.directAnswer}
					</p>
				</div>
			</section>

			<div className='mx-auto max-w-6xl px-4 py-12 space-y-14'>
				{/* Tools Grid */}
				<section aria-labelledby='category-tools-heading'>
					<div className='flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6'>
						<div>
							<h2 id='category-tools-heading' className='text-2xl font-bold text-slate-900 flex items-center gap-2'>
								<Wrench className='h-5 w-5 text-blue-600' />
								<span>All {hub.category} Tools ({categoryTools.length})</span>
							</h2>
							<p className='text-sm text-slate-600 mt-1'>
								Select any tool below to open the interactive workspace, worked examples, and full documentation.
							</p>
						</div>
						<Link
							href='/tools'
							className='text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1'>
							<span>View all 50 tools</span>
							<ArrowRight className='h-4 w-4' />
						</Link>
					</div>

					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
						{categoryTools.map((tool) => (
							<Link
								key={tool.slug}
								href={`/tools/${tool.slug}`}
								className='group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md'>
								<div>
									<div className='flex items-center justify-between gap-2 mb-3'>
										<span className='inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600'>
											<Cpu className='h-3.5 w-3.5 text-blue-600' />
											{tool.clientSide ? "In Browser" : "Server API"}
										</span>
										<span className='inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700'>
											<CheckCircle2 className='h-3.5 w-3.5' />
											Free
										</span>
									</div>
									<h3 className='text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors'>
										{tool.title}
									</h3>
									<p className='mt-2 text-sm leading-6 text-slate-600'>
										{tool.directAnswer || tool.metaDescription}
									</p>
								</div>
								<div className='mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-700'>
									<span>Open {tool.title}</span>
									<ArrowRight className='h-4 w-4 group-hover:translate-x-0.5 transition-transform' />
								</div>
							</Link>
						))}
					</div>
				</section>

				{/* Editorial Context */}
				<section className='rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xs space-y-4'>
					<h2 className='text-2xl font-bold text-slate-900'>
						How to Use the {hub.category} Toolkit Effectively
					</h2>
					{hub.introParagraphs.map((paragraph, index) => (
						<p key={index} className='text-base leading-7 text-slate-600'>
							{paragraph}
						</p>
					))}
				</section>

				{/* Related Guides */}
				{relatedGuides.length > 0 && (
					<section aria-labelledby='category-guides-heading'>
						<div className='flex items-center justify-between mb-5'>
							<h2 id='category-guides-heading' className='text-2xl font-bold text-slate-900 flex items-center gap-2'>
								<BookOpen className='h-5 w-5 text-indigo-600' />
								<span>Related Guides &amp; Walkthroughs</span>
							</h2>
							<Link href='/blog' className='text-sm font-semibold text-blue-700 hover:underline'>
								Browse all guides &rarr;
							</Link>
						</div>
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
							{relatedGuides.map((post) => (
								<Link
									key={post.slug}
									href={`/blog/${post.slug}`}
									className='group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-blue-300 hover:shadow-md flex flex-col justify-between'>
									<div>
										<div className='aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-slate-100'>
											<img
												src={post.image.src}
												alt={post.image.alt}
												width={post.image.width}
												height={post.image.height}
												className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
												loading='lazy'
											/>
										</div>
										<div className='p-5'>
											<span className='text-xs font-semibold uppercase tracking-wider text-blue-700'>
												{post.category}
											</span>
											<h3 className='mt-1.5 text-base font-bold text-slate-900 group-hover:text-blue-700 leading-snug'>
												{post.title}
											</h3>
											<p className='mt-2 text-xs leading-5 text-slate-600 line-clamp-3'>
												{post.description}
											</p>
										</div>
									</div>
									<div className='px-5 pb-4 text-xs text-slate-500 flex items-center justify-between'>
										<span>{post.updatedAt || post.publishedAt}</span>
										<span className='font-semibold text-blue-700'>Read &rarr;</span>
									</div>
								</Link>
							))}
						</div>
					</section>
				)}

				{/* Category FAQ */}
				<section className='rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xs'>
					<h2 className='text-2xl font-bold text-slate-900 flex items-center gap-2 mb-6'>
						<HelpCircle className='h-5 w-5 text-blue-600' />
						<span>{hub.category} Tools FAQ</span>
					</h2>
					<div className='space-y-4'>
						{hub.faqs.map((faq) => (
							<div
								key={faq.question}
								className='rounded-xl border border-slate-200 bg-slate-50/70 p-4'>
								<h3 className='text-base font-semibold text-slate-900'>
									{faq.question}
								</h3>
								<p className='mt-2 text-sm leading-6 text-slate-600'>
									{faq.answer}
								</p>
							</div>
						))}
					</div>
				</section>

				{/* Other Categories */}
				<section className='border-t border-slate-200 pt-8'>
					<h2 className='text-lg font-bold text-slate-900 mb-4'>
						Explore Other Tool Categories
					</h2>
					<div className='grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3'>
						{otherHubs.map((other) => (
							<Link
								key={other.slug}
								href={getCategoryHubPath(other.slug)}
								className='rounded-xl border border-slate-200 bg-white p-3 text-center text-xs font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700 hover:shadow-xs transition-all'>
								{other.category}
							</Link>
						))}
					</div>
				</section>
			</div>
		</main>
	);
}
