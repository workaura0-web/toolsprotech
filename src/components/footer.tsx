import { SITE_EMAIL, SITE_NAME, SITE_OWNER } from "@/lib/constant";
import { getUnifiedTools, UNIFIED_CATEGORIES, type UnifiedCategory } from "@/lib/tools-catalog";
import {
	Zap,
	Shield,
	TrendingUp,
	Calculator,
	Globe,
	Sparkles,
	ArrowRight,
	Type,
	Image as ImageIcon,
	FileText,
	Code2,
	Wrench,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const CATEGORY_ICONS: Record<UnifiedCategory, React.ReactNode> = {
	SEO: <TrendingUp className="w-4 h-4 text-blue-400" />,
	Calculator: <Calculator className="w-4 h-4 text-emerald-400" />,
	Text: <Type className="w-4 h-4 text-sky-400" />,
	Image: <ImageIcon className="w-4 h-4 text-purple-400" />,
	PDF: <FileText className="w-4 h-4 text-rose-400" />,
	Security: <Shield className="w-4 h-4 text-cyan-400" />,
	Developer: <Code2 className="w-4 h-4 text-indigo-400" />,
	Generator: <Wrench className="w-4 h-4 text-amber-400" />,
};

const Footer = () => {
	const allTools = getUnifiedTools();

	return (
		<footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-14 px-4 mt-16 border-t border-slate-800">
			<div className="container mx-auto max-w-7xl">
				{/* Top Branding & Fast Directory Link */}
				<div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-10 mb-10 border-b border-slate-800 gap-6">
					<div>
						<Link href="/" className="flex items-center space-x-2.5 mb-2">
							<div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
								<Zap className="w-5 h-5 text-white" />
							</div>
							<span className="text-2xl font-black tracking-tight">{SITE_NAME}</span>
						</Link>
						<p className="text-sm text-slate-400 max-w-md">
							A collection of 50 free online utilities for SEO, calculations, text, images, PDFs, security, and web development.
						</p>
						<p className="text-xs text-slate-400 mt-2">
							Contact:{" "}
							<a href={`mailto:${SITE_EMAIL}`} className="text-blue-400 hover:text-blue-300 underline">
								{SITE_EMAIL}
							</a>
						</p>
					</div>

					<Link
						href="/tools"
						className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-600/25"
					>
						<Sparkles className="w-4 h-4" />
						<span>Explore All 50 Tools</span>
						<ArrowRight className="w-4 h-4" />
					</Link>
				</div>

				{/* Exact 8 Tool Categories + About & Legal */}
				<div className="grid grid-cols-1 lg:grid-cols-5 gap-8 text-sm">
					<div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8">
						{UNIFIED_CATEGORIES.map((category) => {
							const categoryTools = allTools.filter(
								(tool) => tool.category === category
							);
							return (
								<div key={category}>
									<h4 className="font-semibold text-white mb-3 text-base flex items-center gap-2">
										{CATEGORY_ICONS[category]}
										<span>{category}</span>
									</h4>
									<ul className="space-y-2 text-slate-400">
										{categoryTools.map((tool) => (
											<li key={tool.slug}>
												<Link
													href={tool.href}
													className="hover:text-blue-400 transition-colors"
												>
													{tool.name}
												</Link>
											</li>
										))}
									</ul>
								</div>
							);
						})}
					</div>

					{/* About & Legal */}
					<div className="lg:col-span-1">
						<h4 className="font-semibold text-white mb-3 text-base flex items-center gap-2">
							<Globe className="w-4 h-4 text-amber-400" />
							<span>About &amp; Legal</span>
						</h4>
						<ul className="space-y-2 text-slate-400">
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
				<div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
					<p suppressHydrationWarning>&copy; 2026 {SITE_NAME}. All rights reserved.</p>
					<p className="text-slate-400 text-center">Developed by {SITE_OWNER}</p>
					<div className="flex items-center space-x-6">
						<Link href="/privacy" className="hover:text-slate-400 transition-colors">
							Privacy Policy
						</Link>
						<Link href="/terms" className="hover:text-slate-400 transition-colors">
							Terms of Service
						</Link>
						<Link href="/disclaimer" className="hover:text-slate-400 transition-colors">
							Disclaimer
						</Link>
						<Link href="/sitemap.xml" className="hover:text-slate-400 transition-colors">
							XML Sitemap
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
