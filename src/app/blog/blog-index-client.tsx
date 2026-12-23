"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/blog-posts";

type BlogIndexClientProps = {
	posts: BlogPost[];
};

export function BlogIndexClient({ posts }: BlogIndexClientProps) {
	const [activeCategory, setActiveCategory] = useState<string>("All");
	const [query, setQuery] = useState<string>("");

	const categories = useMemo(() => {
		const counts = new Map<string, number>();
		for (const post of posts) {
			counts.set(post.category, (counts.get(post.category) || 0) + 1);
		}
		return [
			{ name: "All", count: posts.length },
			...Array.from(counts.entries())
				.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
				.map(([name, count]) => ({ name, count })),
		];
	}, [posts]);

	const filtered = useMemo(() => {
		const trimmed = query.trim().toLowerCase();
		return posts.filter((post) => {
			if (activeCategory !== "All" && post.category !== activeCategory) {
				return false;
			}
			if (!trimmed) return true;
			return (
				post.title.toLowerCase().includes(trimmed) ||
				post.description.toLowerCase().includes(trimmed) ||
				post.category.toLowerCase().includes(trimmed)
			);
		});
	}, [posts, activeCategory, query]);

	return (
		<div>
			<div className='mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between'>
				<div className='flex flex-wrap gap-2' role='group' aria-label='Filter guides by category'>
					{categories.map((cat) => {
						const isActive = activeCategory === cat.name;
						return (
							<button
								key={cat.name}
								type='button'
								onClick={() => setActiveCategory(cat.name)}
								aria-pressed={isActive}
								className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
									isActive
										? "bg-slate-900 text-white"
										: "bg-slate-100 text-slate-700 hover:bg-slate-200"
								}`}>
								{cat.name} <span className='opacity-75'>({cat.count})</span>
							</button>
						);
					})}
				</div>
				<div className='w-full md:w-64'>
					<label htmlFor='blog-search' className='sr-only'>
						Search guides
					</label>
					<input
						id='blog-search'
						type='search'
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder='Search guides...'
						className='w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20'
					/>
				</div>
			</div>

			{filtered.length === 0 ? (
				<div className='rounded-2xl border border-slate-200 bg-white p-10 text-center'>
					<p className='text-base font-medium text-slate-700'>
						No guides match &ldquo;{query}&rdquo; in {activeCategory}.
					</p>
					<button
						type='button'
						onClick={() => {
							setActiveCategory("All");
							setQuery("");
						}}
						className='mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700'>
						Reset filters
					</button>
				</div>
			) : (
				<div className='grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'>
					{filtered.map((post) => (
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
								<div className='mx-6 mb-6 mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500'>
									<div className='flex items-center justify-between'>
										<span>By {post.author}</span>
										<span>{post.readTime}</span>
									</div>
									<div className='flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-600'>
										<span>Published {post.publishedAt}</span>
										{post.updatedAt && (
											<>
												<span className='text-slate-300' aria-hidden='true'>•</span>
												<span className='font-semibold text-blue-700'>Updated {post.updatedAt}</span>
											</>
										)}
									</div>
								</div>
							</article>
						</Link>
					))}
				</div>
			)}
		</div>
	);
}
