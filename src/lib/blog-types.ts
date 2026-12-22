export type BlogPostImage = {
	src: string;
	alt: string;
	width: number;
	height: number;
};

export type BlogTable = {
	caption: string;
	headers: string[];
	rows: string[][];
};

export type BlogFaq = {
	question: string;
	answer: string;
};

export type BlogSource = {
	label: string;
	url: string;
};

export type BlogPost = {
	slug: string;
	title: string;
	metaTitle?: string;
	description: string;
	directAnswer?: string;
	category: string;
	author: string;
	readTime: string;
	publishedAt: string;
	updatedAt?: string;
	image: BlogPostImage;
	relatedTools?: Array<{ name: string; slug: string }>;
	relatedPostSlugs?: string[];
	content: Array<{ heading: string; text: string[] }>;
	table?: BlogTable;
	commonMistakes?: string[];
	faqs?: BlogFaq[];
	sources?: BlogSource[];
};

export type RawBlogPost = Omit<BlogPost, "readTime" | "author"> & { author?: string };

export function countBlogWords(post: {
	title: string;
	description: string;
	directAnswer?: string;
	content: Array<{ heading: string; text: string[] }>;
	table?: BlogTable;
	commonMistakes?: string[];
	faqs?: BlogFaq[];
}): number {
	const parts = [
		post.title,
		post.description,
		post.directAnswer || "",
		...post.content.flatMap((section) => [section.heading, ...section.text]),
		...(post.table
			? [post.table.caption, ...post.table.headers, ...post.table.rows.flat()]
			: []),
		...(post.commonMistakes || []),
		...(post.faqs ? post.faqs.flatMap((f) => [f.question, f.answer]) : []),
	];
	return parts
		.join(" ")
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;
}
