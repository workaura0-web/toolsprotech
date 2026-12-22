import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog-posts";
import { SITE_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constant";
import { ArrowRight, BookOpen, ExternalLink, Wrench } from "lucide-react";

export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
	return blogPosts.map((post) => ({ slug: post.slug }));
}

function toIsoDate(dateStr: string): string {
	const parsed = Date.parse(`${dateStr} UTC`);
	return Number.isNaN(parsed) ? dateStr : new Date(parsed).toISOString();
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
	const relatedPosts = (post.relatedPostSlugs ?? [])
		.map((relSlug) => getBlogPostBySlug(relSlug))
		.filter((item): item is NonNullable<typeof item> => Boolean(item));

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

	if (post.faqs && post.faqs.length > 0) {
		graphNodes.push({
			"@type": "FAQPage",
			mainEntity: post.faqs.map((faq) => ({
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
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-10'>
			<div className='container mx-auto max-w-3xl'>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@graph": graphNodes,
						}),
					}}
				/>

				<nav aria-label='Breadcrumb' className='mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600'>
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

				<article className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
					<div className='mb-4 inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700'>
						{post.category}
					</div>

					<h1 className='text-3xl font-bold tracking-tight text-slate-900 md:text-4xl'>
						{post.title}
					</h1>

					<div className='mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600'>
						<span>By {post.author}</span>
						<span aria-hidden='true'>•</span>
						<span>Published {post.publishedAt}</span>
						{post.updatedAt && (
							<>
								<span aria-hidden='true'>•</span>
								<span>Updated {post.updatedAt}</span>
							</>
						)}
						<span aria-hidden='true'>•</span>
						<span>{post.readTime}</span>
					</div>

					{post.directAnswer && (
						<div className='mt-6 rounded-2xl border border-blue-200 bg-blue-50/70 p-5'>
							<p className='text-xs font-semibold uppercase tracking-[0.16em] text-blue-700'>
								Quick Answer
							</p>
							<p className='mt-2 text-base leading-7 text-slate-800'>{post.directAnswer}</p>
						</div>
					)}

					<figure className='mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50'>
						<img
							src={post.image.src}
							alt={post.image.alt}
							width={post.image.width}
							height={post.image.height}
							className='block h-auto w-full object-cover'
						/>
					</figure>

					<p className='mt-6 text-base font-medium leading-7 text-slate-700'>{post.description}</p>

					<div className='mt-8 space-y-8'>
						{post.content.map((section) => (
							<section key={section.heading}>
								<h2 className='text-2xl font-bold text-slate-900'>{section.heading}</h2>
								<div className='mt-4 space-y-4 text-base leading-7 text-slate-600'>
									{section.text.map((paragraph) => (
										<p key={paragraph}>{paragraph}</p>
									))}
								</div>
							</section>
						))}
					</div>

					{post.table && (
						<section className='mt-10'>
							<h2 className='text-xl font-bold text-slate-900'>{post.table.caption}</h2>
							<div className='mt-4 overflow-x-auto rounded-2xl border border-slate-200'>
								<table className='min-w-full divide-y divide-slate-200 text-left text-sm'>
									<thead className='bg-slate-50 text-slate-900'>
										<tr>
											{post.table.headers.map((header) => (
												<th key={header} scope='col' className='px-4 py-3 font-semibold'>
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
														className={`px-4 py-3 ${idx === 0 ? "font-medium text-slate-900" : ""}`}>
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
						<section className='mt-10 rounded-2xl border border-amber-200 bg-amber-50/60 p-6'>
							<h2 className='text-xl font-bold text-slate-900'>Common Mistakes to Avoid</h2>
							<ul className='mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700'>
								{post.commonMistakes.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</section>
					)}

					{post.faqs && post.faqs.length > 0 && (
						<section className='mt-10 border-t border-slate-200 pt-8'>
							<h2 className='text-2xl font-bold text-slate-900'>Frequently Asked Questions</h2>
							<div className='mt-5 space-y-4'>
								{post.faqs.map((faq) => (
									<div
										key={faq.question}
										className='rounded-2xl border border-slate-200 bg-slate-50/60 p-5'>
										<h3 className='text-base font-bold text-slate-900'>{faq.question}</h3>
										<p className='mt-2 text-sm leading-6 text-slate-600'>{faq.answer}</p>
									</div>
								))}
							</div>
						</section>
					)}

					{post.sources && post.sources.length > 0 && (
						<section className='mt-10 border-t border-slate-200 pt-6'>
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

					<aside className='mt-10 rounded-2xl border border-slate-200 bg-slate-50/80 p-5'>
						<p className='text-xs font-semibold uppercase tracking-wider text-slate-500'>
							About the Author
						</p>
						<p className='mt-1.5 text-base font-bold text-slate-900'>{post.author}</p>
						<p className='mt-1 text-sm leading-6 text-slate-600'>
							{post.author} operates {SITE_NAME} and maintains its browser-based utilities and
							technical documentation. Every guide is written from live tool behavior and standard
							web specifications.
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

					{suggestedTools.length > 0 && (
						<div className='mt-10 border-t border-slate-200 pt-8'>
							<div className='mb-4 flex items-center gap-2'>
								<Wrench className='h-4 w-4 text-blue-600' />
								<h2 className='text-lg font-bold text-slate-900'>
									Tools Referenced in This Guide
								</h2>
							</div>
							<div className='grid gap-3 sm:grid-cols-2'>
								{suggestedTools.map((tool) => (
									<Link
										key={tool.slug}
										href={`/tools/${tool.slug}`}
										className='group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition-all hover:border-blue-300 hover:bg-white hover:shadow-xs'>
										<span className='text-sm font-medium text-slate-800 group-hover:text-blue-600'>
											{tool.name}
										</span>
										<ArrowRight className='h-4 w-4 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-blue-600' />
									</Link>
								))}
							</div>
						</div>
					)}

					{relatedPosts.length > 0 && (
						<div className='mt-10 border-t border-slate-200 pt-8'>
							<div className='mb-4 flex items-center gap-2'>
								<BookOpen className='h-4 w-4 text-blue-600' />
								<h2 className='text-lg font-bold text-slate-900'>Related Technical Guides</h2>
							</div>
							<div className='grid gap-3 sm:grid-cols-3'>
								{relatedPosts.map((rel) => (
									<Link
										key={rel.slug}
										href={`/blog/${rel.slug}`}
										className='group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition-all hover:border-blue-300 hover:bg-white'>
										<div>
											<span className='text-[11px] font-semibold uppercase tracking-wider text-blue-700'>
												{rel.category}
											</span>
											<p className='mt-1.5 text-sm font-semibold leading-5 text-slate-900 group-hover:text-blue-700'>
												{rel.title}
											</p>
										</div>
										<span className='mt-3 text-xs font-medium text-slate-500'>{rel.readTime}</span>
									</Link>
								))}
							</div>
						</div>
					)}
				</article>
			</div>
		</div>
	);
}
