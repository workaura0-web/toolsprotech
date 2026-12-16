"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import type { ToolSEOData } from "@/lib/tools-data";
import {
	Search,
	Wrench,
	Calculator,
	FileText,
	Image as ImageIcon,
	FileCode,
	ShieldCheck,
	Code2,
	Sparkles,
	ArrowRight,
} from "lucide-react";

interface Props {
	tools: ToolSEOData[];
	initialCategory?: string;
}

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
	All: Sparkles,
	SEO: Wrench,
	Calculator: Calculator,
	Text: FileText,
	Image: ImageIcon,
	PDF: FileCode,
	Security: ShieldCheck,
	Developer: Code2,
	Generator: Sparkles,
};

export default function ToolsDirectoryClient({ tools, initialCategory }: Props) {
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedCategory, setSelectedCategory] = useState(initialCategory || "All");

	useEffect(() => {
		if (initialCategory) {
			setSelectedCategory(initialCategory);
		}
	}, [initialCategory]);

	const categories = useMemo(() => {
		const cats = Array.from(new Set(tools.map((t) => t.category)));
		return ["All", ...cats];
	}, [tools]);

	const filteredTools = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();
		return tools.filter((tool) => {
			const matchesCategory =
				selectedCategory === "All" || tool.category === selectedCategory;
			const matchesSearch =
				!query ||
				tool.title.toLowerCase().includes(query) ||
				tool.metaDescription.toLowerCase().includes(query) ||
				tool.keywords.some((k) => k.toLowerCase().includes(query));
			return matchesCategory && matchesSearch;
		});
	}, [tools, searchQuery, selectedCategory]);

	return (
		<div>
			{/* Search input & Category Tabs */}
			<div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
				<div className="relative w-full md:w-96">
					<Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
					<input
						type="text"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder="Search any tool (e.g., domain, pdf, adsense)..."
						aria-label="Search tools"
						className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/90 border border-slate-600 text-white placeholder:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
					/>
				</div>

				<div className="flex flex-wrap gap-2 w-full md:w-auto">
					{categories.map((cat) => {
						const Icon = categoryIcons[cat] || Sparkles;
						const isSelected = selectedCategory === cat;
						return (
							<button
								key={cat}
								onClick={() => setSelectedCategory(cat)}
								className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
									isSelected
										? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
										: "bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700/60"
								}`}
							>
								<Icon className="w-3.5 h-3.5" />
								<span>{cat}</span>
							</button>
						);
					})}
				</div>
			</div>

			{/* Filter results counter */}
			<div className="flex items-center justify-between text-xs text-slate-400 mb-6 px-1">
				<span>
					Showing <strong className="text-white">{filteredTools.length}</strong> of {tools.length} tools
				</span>
				{searchQuery && (
					<button
						onClick={() => setSearchQuery("")}
						className="text-blue-400 hover:text-blue-300 underline"
					>
						Clear search
					</button>
				)}
			</div>

			{/* Tools Cards Grid */}
			{filteredTools.length === 0 ? (
				<div className="text-center py-16 bg-slate-800/20 rounded-2xl border border-slate-800">
					<p className="text-slate-400 mb-3">No tools found matching &ldquo;{searchQuery}&rdquo;</p>
					<button
						onClick={() => {
							setSearchQuery("");
							setSelectedCategory("All");
						}}
						className="text-sm text-blue-400 hover:underline"
					>
						Reset all filters
					</button>
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredTools.map((tool) => (
						<Link
							key={tool.slug}
							href={`/tools/${tool.slug}`}
							className="group flex flex-col justify-between p-6 rounded-2xl bg-slate-800/50 border border-slate-700/60 hover:border-blue-500/60 hover:bg-slate-800/90 transition-all hover:shadow-xl hover:shadow-blue-500/5"
						>
							<div>
								<div className="flex items-center justify-between mb-3">
									<span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
										{tool.category}
									</span>
									<span className="text-xs text-slate-500">
										{tool.clientSide ? "Client-side / Private" : "Instant Cloud API"}
									</span>
								</div>
								<h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
									{tool.title}
								</h3>
								<p className="text-sm text-slate-400 line-clamp-2 mb-4 leading-relaxed">
									{tool.metaDescription}
								</p>
							</div>

							<div className="pt-3 border-t border-slate-700/40 flex items-center justify-between text-xs font-medium text-slate-400 group-hover:text-blue-400">
								<span>Launch Free Tool</span>
								<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
							</div>
						</Link>
					))}
				</div>
			)}
		</div>
	);
}
