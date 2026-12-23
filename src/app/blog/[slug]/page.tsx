import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts, getBlogPostBySlug, getRelatedBlogPosts } from "@/lib/blog-posts";
import { SITE_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constant";
import { ArrowRight, BookOpen, ExternalLink, ListTree, Wrench } from "lucide-react";

export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
	return blogPosts.map((post) => ({ slug: post.slug }));
}

function toIsoDate(dateStr: string): string {
	const parsed = Date.parse(`${dateStr} UTC`);
	return Number.isNaN(parsed) ? dateStr : new Date(parsed).toISOString();
}

function slugifyHeading(heading: string, index: number): string {
	const base = heading
		.toLowerCase()
		.replace(/[^a-z0-9\s-]/g, "")
		.trim()
		.replace(/\s+/g, "-")
		.slice(0, 64);
	return base ? `sec-${index + 1}-${base}` : `section-${index + 1}`;
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const post = getBlogPostBySlug(slug);

	if (!post) {
		return {
			title: `Article Not Found | ${SITE_NAME}`,
			robots: { index: false, follow: false },
		};
	}

	const pageTitle = post.metaTitle || `${post.title} – ${SITE_NAME}`;

	return {
		title: pageTitle,
		description: post.description,
		alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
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
			type: "article",
			url: `${SITE_URL}/blog/${post.slug}`,
			title: pageTitle,
			description: post.description,
			siteName: SITE_NAME,
			publishedTime: toIsoDate(post.publishedAt),
			modifiedTime: toIsoDate(post.updatedAt || post.publishedAt),
			images: [
				{
					url: `${SITE_URL}${post.image.src}`,
					width: post.image.width,
					height: post.image.height,
					alt: post.image.alt,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: pageTitle,
			description: post.description,
			images: [`${SITE_URL}${post.image.src}`],
		},
	};
}

export default async function BlogPostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const post = getBlogPostBySlug(slug);

	if (!post) {
		notFound();
	}

	const suggestedTools = post.relatedTools ?? [];
	const relatedPosts = getRelatedBlogPosts(post, 3);
	const faqs = post.faqs ?? [];

	const tocItems = [
		...post.content.map((section, index) => ({
			id: slugifyHeading(section.heading, index),
			label: section.heading,
		})),
		...(post.table ? [{ id: "reference-table", label: post.table.caption }] : []),
		...(post.commonMistakes && post.commonMistakes.length > 0
			? [{ id: "common-mistakes", label: "Common Mistakes to Avoid" }]
			: []),
		...(faqs.length > 0 ? [{ id: "faq", label: "Frequently Asked Questions" }] : []),
		...(post.sources && post.sources.length > 0
			? [{ id: "references", label: "Primary References & Standards" }]
			: []),
	];

	const graphNodes: Record<string, unknown>[] = [
		{
			"@type": "Article",
			headline: post.title,
			description: post.description,
			image: {
				"@type": "ImageObject",
				url: `${SITE_URL}${post.image.src}`,
				width: post.image.width,
				height: post.image.height,
			},
			datePublished: toIsoDate(post.publishedAt),
			dateModified: toIsoDate(post.updatedAt || post.publishedAt),
			author: { "@type": "Organization", name: post.author, url: `${SITE_URL}/about` },
			publisher: {
				"@type": "Organization",
				name: SITE_NAME,
				url: SITE_URL,
				logo: {
					"@type": "ImageObject",
					url: `${SITE_URL}/images/brand-logo.webp`,
					width: 512,
					height: 512,
				},
			},
			mainEntityOfPage: {
				"@type": "WebPage",
				"@id": `${SITE_URL}/blog/${post.slug}`,
			},
		},
		{
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
				{ "@type": "ListItem", position: 2, name: "Blog & Guides", item: `${SITE_URL}/blog` },
				{ "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
			],
		},
	];

	if (faqs.length > 0) {
		graphNodes.push({
			"@type": "FAQPage",
			mainEntity: faqs.map((faq) => ({
				"@type": "Question",
				name: faq.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: faq.answer,
				},
			})),
		});
	}

	return (
		<div className='w-full min-h-screen bg-white'>
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@graph": graphNodes,
					}),
				}}
			/>

			{/* Full-width Article Header Band */}
			<header className='w-full border-b border-slate-200 bg-gradient-to-b from-slate-50 via-blue-50/40 to-white'>
				<div className='mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-8 pb-8 lg:pt-10 lg:pb-10'>
					<nav
						aria-label='Breadcrumb'
						className='mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-600'>
						<Link href='/' className='hover:text-blue-700 hover:underline'>
							Home
						</Link>
						<span aria-hidden='true'>/</span>
						<Link href='/blog' className='hover:text-blue-700 hover:underline'>
							Blog &amp; Guides
						</Link>
						<span aria-hidden='true'>/</span>
						<span className='font-medium text-slate-900'>{post.category}</span>
					</nav>

					<div className='max-w-5xl'>
						<span className='inline-flex items-center rounded-md bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-800'>
							{post.category}
						</span>

						<h1 className='mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]'>
							{post.title}
						</h1>

						<p className='mt-4 text-base leading-7 text-slate-600 sm:text-lg max-w-4xl'>
							{post.description}
						</p>

						<div className='mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-600'>
							<span>
								By{" "}
								<Link
									href='/about'
									className='font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900 hover:decoration-blue-700'>
									{post.author}
								</Link>
							</span>
							<span className='text-slate-300' aria-hidden='true'>•</span>
							<span>Published {post.publishedAt}</span>
							{post.updatedAt && (
								<>
									<span className='text-slate-300' aria-hidden='true'>•</span>
									<span className='font-medium text-slate-800'>
										Updated {post.updatedAt}
									</span>
								</>
							)}
							<span className='text-slate-300' aria-hidden='true'>•</span>
							<span>{post.readTime}</span>
						</div>
					</div>

					{/* Full-width Hero Visual */}
					<figure className='mt-8 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 shadow-sm'>
						<img
							src={post.image.src}
							alt={post.image.alt}
							width={post.image.width}
							height={post.image.height}
							className='block aspect-[16/9] max-h-[560px] w-full object-cover'
						/>
					</figure>
				</div>
			</header>

			{/* Full-width Main Article + Sticky Sidebar Grid */}
			<div className='mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 lg:py-12'>
				<div className='grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12'>
					{/* Left Main Content Column (no boxed outline or narrow gutter card) */}
					<article className='min-w-0'>
						{post.directAnswer && (
							<div className='mb-8 max-w-[78ch] rounded-2xl border border-blue-200 bg-blue-50/70 p-5 sm:p-6'>
								<p className='text-xs font-semibold uppercase tracking-[0.16em] text-blue-700'>
									Quick Answer
								</p>
								<p className='mt-2 text-base leading-7 text-slate-800'>
									{post.directAnswer}
								</p>
							</div>
						)}

						{/* Mobile / Tablet Collapsible Table of Contents */}
						<details className='mb-8 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:hidden'>
							<summary className='flex cursor-pointer list-none items-center justify-between text-sm font-bold text-slate-900'>
								<span className='inline-flex items-center gap-2'>
									<ListTree className='h-4 w-4 text-blue-600' />
									Table of Contents
								</span>
								<span className='text-xs font-medium text-blue-700'>Show / Hide</span>
							</summary>
							<ol className='mt-3 space-y-2 border-t border-slate-200 pt-3 text-sm'>
								{tocItems.map((item) => (
									<li key={item.id}>
										<a
											href={`#${item.id}`}
											className='block text-slate-700 hover:text-blue-700 hover:underline'>
											{item.label}
										</a>
									</li>
								))}
							</ol>
						</details>

						<div className='max-w-[78ch] space-y-10'>
							{post.content.map((section, index) => (
								<section
									key={section.heading}
									id={slugifyHeading(section.heading, index)}
									className='scroll-mt-24'>
									<h2 className='text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.7rem] sm:leading-snug'>
										{section.heading}
									</h2>
									<div className='mt-4 space-y-4 text-[1.03rem] leading-[1.75] text-slate-700'>
										{section.text.map((paragraph) => (
											<p key={paragraph}>{paragraph}</p>
										))}
									</div>
								</section>
							))}
						</div>

						{post.table && (
							<section id='reference-table' className='mt-12 scroll-mt-24'>
								<h2 className='text-2xl font-bold tracking-tight text-slate-900'>
									{post.table.caption}
								</h2>
								<div className='mt-4 overflow-x-auto rounded-2xl border border-slate-200'>
									<table className='min-w-full divide-y divide-slate-200 text-left text-sm'>
										<thead className='bg-slate-50 text-slate-900'>
											<tr>
												{post.table.headers.map((header) => (
													<th
														key={header}
														scope='col'
														className='px-4 py-3 font-semibold'>
														{header}
													</th>
												))}
											</tr>
										</thead>
										<tbody className='divide-y divide-slate-200 bg-white text-slate-700'>
											{post.table.rows.map((row) => (
												<tr key={row.join("|")}>
													{row.map((cell, idx) => (
														<td
															key={`${cell}-${idx}`}
															className={`px-4 py-3 ${
																idx === 0 ? "font-medium text-slate-900" : ""
															}`}>
															{cell}
														</td>
													))}
												</tr>
											))}
										</tbody>
									</table>
								</div>
							</section>
						)}

						{post.commonMistakes && post.commonMistakes.length > 0 && (
							<section
								id='common-mistakes'
								className='mt-12 max-w-[78ch] scroll-mt-24 rounded-2xl border border-amber-200 bg-amber-50/70 p-6'>
								<h2 className='text-xl font-bold text-slate-900'>
									Common Mistakes to Avoid
								</h2>
								<ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700'>
									{post.commonMistakes.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							</section>
						)}

						{faqs.length > 0 && (
							<section
								id='faq'
								className='mt-12 max-w-[78ch] scroll-mt-24 border-t border-slate-200 pt-10'>
								<h2 className='text-2xl font-bold tracking-tight text-slate-900'>
									Frequently Asked Questions
								</h2>
								<div className='mt-5 space-y-4'>
									{faqs.map((faq) => (
										<div
											key={faq.question}
											className='rounded-xl border border-slate-200 bg-slate-50/70 p-5'>
											<h3 className='text-base font-bold text-slate-900'>
												{faq.question}
											</h3>
											<p className='mt-2 text-sm leading-6 text-slate-700'>
												{faq.answer}
											</p>
										</div>
									))}
								</div>
							</section>
						)}

						{post.sources && post.sources.length > 0 && (
							<section
								id='references'
								className='mt-12 max-w-[78ch] scroll-mt-24 border-t border-slate-200 pt-8'>
								<h2 className='text-sm font-bold uppercase tracking-wider text-slate-700'>
									Primary References &amp; Standards
								</h2>
								<ul className='mt-3 space-y-2 text-sm'>
									{post.sources.map((src) => (
										<li key={src.url}>
											<a
												href={src.url}
												target='_blank'
												rel='noopener noreferrer'
												className='inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline'>
												<span>{src.label}</span>
												<ExternalLink className='h-3.5 w-3.5 shrink-0' />
											</a>
										</li>
									))}
								</ul>
							</section>
						)}

						<aside className='mt-12 max-w-[78ch] rounded-2xl border border-slate-200 bg-slate-50 p-6'>
							<p className='text-xs font-semibold uppercase tracking-wider text-slate-500'>
								About the Author
							</p>
							<p className='mt-1.5 text-base font-bold text-slate-900'>
								<Link
									href='/about'
									className='hover:text-blue-700 hover:underline'>
									{post.author}
								</Link>
							</p>
							<p className='mt-1.5 text-sm leading-6 text-slate-600'>
								{post.author} operates {SITE_NAME} and maintains its browser-based
								utilities and technical documentation. Every guide is written from
								live tool behavior and standard web specifications.
							</p>
							<p className='mt-2 text-xs text-slate-600'>
								Contact:{" "}
								<a
									href={`mailto:${SITE_EMAIL}`}
									className='font-medium text-blue-700 underline hover:text-blue-800'>
									{SITE_EMAIL}
								</a>
							</p>
							<div className='mt-3 flex flex-wrap gap-4 text-xs font-semibold text-blue-700'>
								<Link href='/about' className='hover:underline'>
									About {SITE_NAME} →
								</Link>
								<Link href='/contact' className='hover:underline'>
									Contact Page →
								</Link>
							</div>
						</aside>
					</article>

					{/* Right Sticky Sidebar: TOC + Tools Referenced + 3 Related Articles */}
					<aside
						aria-label='Article navigation and resources'
						className='space-y-6 lg:sticky lg:top-24 lg:self-start'>
						{/* Desktop Table of Contents */}
						<nav
							aria-label='Table of contents'
							className='hidden lg:block rounded-2xl border border-slate-200 bg-slate-50/80 p-5'>
							<div className='mb-3 flex items-center gap-2'>
								<ListTree className='h-4 w-4 text-blue-600' />
								<h2 className='text-sm font-bold uppercase tracking-wider text-slate-900'>
									On This Page
								</h2>
							</div>
							<ol className='space-y-2 text-sm leading-snug'>
								{tocItems.map((item) => (
									<li key={item.id}>
										<a
											href={`#${item.id}`}
											className='block border-l-2 border-transparent py-0.5 pl-3 text-slate-600 transition-colors hover:border-blue-600 hover:text-blue-700'>
											{item.label}
										</a>
									</li>
								))}
							</ol>
						</nav>

						{/* Tools Referenced */}
						{suggestedTools.length > 0 && (
							<section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-xs'>
								<div className='mb-4 flex items-center gap-2'>
									<Wrench className='h-4 w-4 text-blue-600' />
									<h2 className='text-sm font-bold uppercase tracking-wider text-slate-900'>
										Tools Referenced
									</h2>
								</div>
								<ul className='space-y-2.5'>
									{suggestedTools.map((tool) => (
										<li key={tool.slug}>
											<Link
												href={`/tools/${tool.slug}`}
												className='group flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition-all hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700'>
												<span>{tool.name}</span>
												<ArrowRight className='h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-600' />
											</Link>
										</li>
									))}
								</ul>
							</section>
						)}

						{/* Related Articles (Always 3) */}
						{relatedPosts.length > 0 && (
							<section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-xs'>
								<div className='mb-4 flex items-center gap-2'>
									<BookOpen className='h-4 w-4 text-blue-600' />
									<h2 className='text-sm font-bold uppercase tracking-wider text-slate-900'>
										Related Articles
									</h2>
								</div>
								<div className='space-y-3'>
									{relatedPosts.map((rel) => (
										<Link
											key={rel.slug}
											href={`/blog/${rel.slug}`}
											className='group block rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-xs'>
											<div className='flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-blue-700'>
												<span>{rel.category}</span>
												<span className='font-medium normal-case tracking-normal text-slate-500'>
													{rel.readTime}
												</span>
											</div>
											<p className='mt-1.5 text-sm font-semibold leading-5 text-slate-900 group-hover:text-blue-700'>
												{rel.title}
											</p>
										</Link>
									))}
								</div>
							</section>
						)}
					</aside>
				</div>
			</div>
		</div>
	);
}
