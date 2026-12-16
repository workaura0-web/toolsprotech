import { SITE_EMAIL, SITE_NAME, SITE_OWNER } from "@/lib/constant";
import {
	Zap,
	Shield,
	FileArchiveIcon as Compress,
	TrendingUp,
	Calculator,
	Globe,
	Sparkles,
	ArrowRight,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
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
							A collection of 50 free online utilities for SEO, calculations, text, images, PDFs, and web development.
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

				{/* 5-Column Navigation Grid with Rich Internal Links */}
				<div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
					{/* Col 1: SEO Tools */}
					<div>
						<h4 className="font-semibold text-white mb-3 text-base flex items-center gap-2">
							<TrendingUp className="w-4 h-4 text-blue-400" />
							<span>SEO Tools</span>
						</h4>
						<ul className="space-y-2 text-slate-400">
							<li>
								<Link href="/tools/domain-ip-lookup" className="hover:text-blue-400 transition-colors">
									Domain IP Lookup
								</Link>
							</li>
							<li>
								<Link href="/tools/robots-generator" className="hover:text-blue-400 transition-colors">
									Robots.txt Generator
								</Link>
							</li>
							<li>
								<Link href="/tools/sitemap-generator" className="hover:text-blue-400 transition-colors">
									XML Sitemap Generator
								</Link>
							</li>
							<li>
								<Link href="/tools/domain-age-checker" className="hover:text-blue-400 transition-colors">
									Domain Age Checker
								</Link>
							</li>
							<li>
								<Link href="/tools/keyword-density-checker" className="hover:text-blue-400 transition-colors">
									Keyword Density Checker
								</Link>
							</li>
							<li>
								<Link href="/tools/meta-tag-generator" className="hover:text-blue-400 transition-colors">
									Meta Tag Generator
								</Link>
							</li>
						</ul>
					</div>

					{/* Col 2: Calculators */}
					<div>
						<h4 className="font-semibold text-white mb-3 text-base flex items-center gap-2">
							<Calculator className="w-4 h-4 text-emerald-400" />
							<span>Calculators</span>
						</h4>
						<ul className="space-y-2 text-slate-400">
							<li>
								<Link href="/tools/adsense-calculator" className="hover:text-emerald-400 transition-colors">
									AdSense Revenue Calculator
								</Link>
							</li>
							<li>
								<Link href="/tools/percentage-calculator" className="hover:text-emerald-400 transition-colors">
									Percentage Calculator
								</Link>
							</li>
							<li>
								<Link href="/tools/bmi-calculator" className="hover:text-emerald-400 transition-colors">
									BMI Calculator
								</Link>
							</li>
							<li>
								<Link href="/tools/emi-calculator" className="hover:text-emerald-400 transition-colors">
									EMI Calculator
								</Link>
							</li>
							<li>
								<Link href="/tools/currency-converter" className="hover:text-emerald-400 transition-colors">
									Currency Converter
								</Link>
							</li>
							<li>
								<Link href="/tools/age-calculator" className="hover:text-emerald-400 transition-colors">
									Age Calculator
								</Link>
							</li>
						</ul>
					</div>

					{/* Col 3: PDF & Images */}
					<div>
						<h4 className="font-semibold text-white mb-3 text-base flex items-center gap-2">
							<Compress className="w-4 h-4 text-purple-400" />
							<span>PDF & Images</span>
						</h4>
						<ul className="space-y-2 text-slate-400">
							<li>
								<Link href="/tools/pdf-compressor" className="hover:text-purple-400 transition-colors">
									PDF Compressor
								</Link>
							</li>
							<li>
								<Link href="/tools/pdf-merger" className="hover:text-purple-400 transition-colors">
									PDF Merger
								</Link>
							</li>
							<li>
								<Link href="/tools/pdf-splitter" className="hover:text-purple-400 transition-colors">
									PDF Splitter
								</Link>
							</li>
							<li>
								<Link href="/tools/image-compressor" className="hover:text-purple-400 transition-colors">
									Image Compressor
								</Link>
							</li>
							<li>
								<Link href="/tools/image-resizer" className="hover:text-purple-400 transition-colors">
									Image Resizer
								</Link>
							</li>
							<li>
								<Link href="/tools/png-to-webp" className="hover:text-purple-400 transition-colors">
									PNG to WebP Converter
								</Link>
							</li>
						</ul>
					</div>

					{/* Col 4: Text & Security */}
					<div>
						<h4 className="font-semibold text-white mb-3 text-base flex items-center gap-2">
							<Shield className="w-4 h-4 text-cyan-400" />
							<span>Text & Security</span>
						</h4>
						<ul className="space-y-2 text-slate-400">
							<li>
								<Link href="/tools/password-generator" className="hover:text-cyan-400 transition-colors">
									Password Generator
								</Link>
							</li>
							<li>
								<Link href="/tools/word-counter" className="hover:text-cyan-400 transition-colors">
									Word Counter
								</Link>
							</li>
							<li>
								<Link href="/tools/article-rewriter" className="hover:text-cyan-400 transition-colors">
									Article Rewriter
								</Link>
							</li>
							<li>
								<Link href="/tools/text-originality-analyzer" className="hover:text-cyan-400 transition-colors">
									Text Originality Analyzer
								</Link>
							</li>
							<li>
								<Link href="/tools/qr-generator" className="hover:text-cyan-400 transition-colors">
									QR Code Generator
								</Link>
							</li>
							<li>
								<Link href="/tools/json-formatter" className="hover:text-cyan-400 transition-colors">
									JSON Formatter
								</Link>
							</li>
						</ul>
					</div>

					{/* Col 5: Company & Legal */}
					<div>
						<h4 className="font-semibold text-white mb-3 text-base flex items-center gap-2">
							<Globe className="w-4 h-4 text-amber-400" />
							<span>About & Legal</span>
						</h4>
						<ul className="space-y-2 text-slate-400">
							<li>
								<Link href="/about" className="hover:text-amber-400 transition-colors">
									About Us
								</Link>
							</li>
							<li>
								<Link href="/blog" className="hover:text-amber-400 transition-colors">
									Blog & Guides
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
