import { SITE_EMAIL, SITE_NAME, SITE_OWNER } from "@/lib/constant";
import { UNIFIED_CATEGORIES } from "@/lib/tools-catalog";
import { getCategoryHubPath } from "@/lib/category-hubs";
import {
	Sparkles,
	ArrowRight,
	BookOpen,
	Globe,
	Layers,
} from "lucide-react";
import BrandLogo from "@/components/brand-logo";
import Link from "next/link";
import React from "react";

const FEATURED_FOOTER_GUIDES = [
	{ slug: "best-free-seo-tools-for-bloggers", label: "Best Free SEO Tools for Bloggers" },
	{ slug: "how-to-check-domain-authority", label: "How to Check Domain Authority" },
	{ slug: "how-to-audit-domain-quality-and-dns", label: "Audit Domain Quality & DNS" },
	{ slug: "how-to-use-a-keyword-density-checker", label: "Keyword Density Checker Guide" },
	{ slug: "image-optimization-tips-for-websites", label: "Image Optimization Tips" },
	{ slug: "http-cache-control-etag-guide", label: "HTTP Cache-Control & ETag Guide" },
];

const Footer = () => {
	return (
		<footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-14 px-4 mt-16 border-t border-slate-800">
			<div className="container mx-auto max-w-7xl">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
					{/* Brand Column */}
					<div className="lg:col-span-4 space-y-4">
						<Link href="/" className="inline-flex items-center gap-3">
							<BrandLogo size="md" />
							<span className="text-2xl font-black tracking-tight">{SITE_NAME}</span>
						</Link>
						<p className="text-sm text-slate-400 leading-relaxed max-w-sm">
							50 free, browser-first web utilities organized across eight focused hubs—plus practical technical guides with worked examples and transparent documentation.
						</p>
						<p className="text-xs text-slate-400">
							Contact:{" "}
							<a href={`mailto:${SITE_EMAIL}`} className="text-blue-400 hover:text-blue-300 underline">
								{SITE_EMAIL}
							</a>
						</p>
						<div className="pt-1">
							<Link
								href="/tools"
								className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-600/25"
							>
								<Sparkles className="w-4 h-4" />
								<span>Browse All 50 Tools</span>
								<ArrowRight className="w-4 h-4" />
							</Link>
						</div>
					</div>

					{/* 8 Category Hubs */}
					<div className="lg:col-span-3">
						<h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
							<Layers className="w-4 h-4 text-blue-400" />
							<span>Tool Hubs</span>
						</h3>
						<ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-400">
							{UNIFIED_CATEGORIES.map((category) => (
								<li key={category}>
									<Link
										href={getCategoryHubPath(category)}
										className="hover:text-blue-400 transition-colors"
									>
										{category}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Featured Technical Guides */}
					<div className="lg:col-span-3">
						<h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
							<BookOpen className="w-4 h-4 text-indigo-400" />
							<span>Featured Guides</span>
						</h3>
						<ul className="space-y-2.5 text-sm text-slate-400">
							{FEATURED_FOOTER_GUIDES.map((guide) => (
								<li key={guide.slug}>
									<Link
										href={`/blog/${guide.slug}`}
										className="hover:text-indigo-300 transition-colors"
									>
										{guide.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* About & Legal */}
					<div className="lg:col-span-2">
						<h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
							<Globe className="w-4 h-4 text-amber-400" />
							<span>About &amp; Legal</span>
						</h3>
						<ul className="space-y-2.5 text-sm text-slate-400">
							<li>
								<Link href="/about" className="hover:text-amber-400 transition-colors">
									About Us
								</Link>
							</li>
							<li>
								<Link href="/blog" className="hover:text-amber-400 transition-colors">
									Blog &amp; Guides
								</Link>
							</li>
							<li>
								<Link href="/contact" className="hover:text-amber-400 transition-colors">
									Contact
								</Link>
							</li>
							<li>
								<Link href="/privacy" className="hover:text-amber-400 transition-colors">
									Privacy Policy
								</Link>
							</li>
							<li>
								<Link href="/terms" className="hover:text-amber-400 transition-colors">
									Terms of Service
								</Link>
							</li>
							<li>
								<Link href="/disclaimer" className="hover:text-amber-400 transition-colors">
									Disclaimer
								</Link>
							</li>
							<li>
								<Link href="/cookies" className="hover:text-amber-400 transition-colors">
									Cookie Policy
								</Link>
							</li>
						</ul>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
					<p suppressHydrationWarning>&copy; 2026 {SITE_NAME}. All rights reserved.</p>
					<p className="text-slate-400 text-center">Developed by {SITE_OWNER}</p>
					<div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
						<Link href="/privacy" className="hover:text-slate-300 transition-colors">
							Privacy Policy
						</Link>
						<Link href="/terms" className="hover:text-slate-300 transition-colors">
							Terms of Service
						</Link>
						<Link href="/disclaimer" className="hover:text-slate-300 transition-colors">
							Disclaimer
						</Link>
						<Link href="/sitemap.xml" className="hover:text-slate-300 transition-colors">
							XML Sitemap
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
