import type { Metadata } from "next";
import Link from "next/link";
import { toolsData } from "@/lib/tools-data";
import { SITE_NAME, SITE_URL } from "@/lib/constant";
import {
	Sparkles,
	ArrowRight,
} from "lucide-react";
import ToolsDirectoryClient from "./tools-directory-client";

export const metadata: Metadata = {
	title: `All 48 Free Online Tools Directory – SEO, Calculators & Web Utilities | ${SITE_NAME}`,
	description:
		"Browse all 48 free online tools on ToolsProTech. Fast, private, and 100% free SEO audit tools, financial calculators, PDF converters, image tools, and developer utilities.",
	keywords: [
		"free online tools directory",
		"all seo tools",
		"online calculators",
		"pdf tools online",
		"free developer utilities",
		"image converter online",
	],
	alternates: {
		canonical: `${SITE_URL}/tools`,
	},
	openGraph: {
		type: "website",
		url: `${SITE_URL}/tools`,
		title: `All 48 Free Online Tools Directory – ${SITE_NAME}`,
		description:
			"Browse all 48 free online tools on ToolsProTech. Fast, private, and 100% free SEO audit tools, financial calculators, PDF converters, image tools, and developer utilities.",
		siteName: SITE_NAME,
	},
	twitter: {
		card: "summary_large_image",
		title: `All 48 Free Online Tools Directory – ${SITE_NAME}`,
		description:
			"Browse all 48 free online tools on ToolsProTech. Fast, private, and 100% free tools.",
	},
};

export default function ToolsPage() {
	const allTools = Object.values(toolsData);

	// Structured data for Google indexing (ItemList)
	const directorySchema = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: `All Free Online Tools – ${SITE_NAME}`,
		url: `${SITE_URL}/tools`,
		description:
			"Comprehensive collection of 48 free web tools for SEO, finance, productivity, and software development.",
		mainEntity: {
			"@type": "ItemList",
			numberOfItems: allTools.length,
			itemListElement: allTools.map((t, idx) => ({
				"@type": "ListItem",
				position: idx + 1,
				name: t.title,
				url: `${SITE_URL}/tools/${t.slug}`,
				description: t.metaDescription,
			})),
		},
	};

	return (
		<main className="min-h-screen bg-slate-900 text-white">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(directorySchema) }}
			/>

			{/* Hero Section */}
			<section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
				<div className="max-w-6xl mx-auto text-center">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
						<Sparkles className="w-4 h-4" />
						<span>48 Free Tools – Zero Signup & Unlimited Usage</span>
					</div>
					<h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
						Explore All Free Online Tools
					</h1>
					<p className="text-lg text-slate-400 max-w-2xl mx-auto">
						High-speed, browser-first tools for SEO optimization, financial calculations, PDF management, image conversion, and software development.
					</p>
				</div>
			</section>

			{/* Interactive Search & Categorized Tool Grid */}
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<ToolsDirectoryClient tools={allTools} />
			</section>

			{/* Crawlable All-Tools HTML Index (Crucial for Googlebot Crawl Depth & Indexing) */}
			<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/80">
				<h2 className="text-2xl font-bold text-white mb-6">Complete Tools Index</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
					{allTools.map((tool) => (
						<Link
							key={tool.slug}
							href={`/tools/${tool.slug}`}
							className="group block p-4 rounded-xl bg-slate-800/40 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/80 transition-all"
						>
							<div className="flex items-center justify-between mb-1">
								<span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
									{tool.category}
								</span>
								<ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
							</div>
							<h3 className="text-base font-semibold text-slate-200 group-hover:text-white mb-1">
								{tool.title}
							</h3>
							<p className="text-xs text-slate-400 line-clamp-2">
								{tool.metaDescription}
							</p>
						</Link>
					))}
				</div>
			</section>
		</main>
	);
}
