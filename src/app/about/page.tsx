import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Target,
	Zap,
	Lock,
	CheckCircle2,
	User,
	Calendar,
	Layers,
	Phone,
	Mail,
	BookOpen,
} from "lucide-react";
import {
	SITE_EMAIL,
	SITE_LAUNCH_DATE,
	SITE_NAME,
	SITE_OWNER,
	SITE_PHONE,
	SITE_URL,
} from "@/lib/constant";
import type { Metadata } from "next";

const ABOUT_UPDATED = "December 16, 2026";

export const metadata: Metadata = {
	title: `About ${SITE_NAME} – Tools, Architecture & Operator Details`,
	description: `Learn what ${SITE_NAME} offers across 50 free online tools in 8 categories, how browser and server routes handle inputs, and who operates the site.`,
	alternates: { canonical: `${SITE_URL}/about` },
	openGraph: {
		title: `About ${SITE_NAME} – Tools, Architecture & Operator Details`,
		description: `Learn what ${SITE_NAME} offers across 50 free online tools in 8 categories, how browser and server routes handle inputs, and who operates the site.`,
		url: `${SITE_URL}/about`,
		siteName: SITE_NAME,
		type: "website",
	},
};

export default function AboutPage() {
	const aboutSchema = {
		"@context": "https://schema.org",
		"@type": "AboutPage",
		dateModified: ABOUT_UPDATED,
		mainEntity: {
			"@type": "Organization",
			name: SITE_NAME,
			url: SITE_URL,
			founder: {
				"@type": "Organization",
				name: SITE_OWNER,
			},
			description:
				"ToolsProTech provides 50 free online utilities across 8 categories with no account registration required.",
			contactPoint: {
				"@type": "ContactPoint",
				email: SITE_EMAIL,
				telephone: SITE_PHONE,
				contactType: "customer support",
			},
		},
	};

	const telHref = `tel:${SITE_PHONE.replace(/[^+\d]/g, "")}`;

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 py-12 px-4'>
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
			/>

			<div className='container mx-auto max-w-5xl space-y-10'>
				<div className='text-center space-y-4 max-w-3xl mx-auto'>
					<h1 className='text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 bg-clip-text text-transparent'>
						About {SITE_NAME}
					</h1>
					<p className='text-lg md:text-xl text-slate-600 leading-relaxed'>
						{SITE_NAME} is a collection of 50 free web utilities
						organized across 8 categories—SEO, Calculator, Text,
						Image, PDF, Security, Developer, and Generator tools—with
						no registration required.
					</p>
				</div>

				{/* Operator & Dates Card */}
				<Card className='shadow-md border border-slate-200 bg-white'>
					<CardHeader>
						<CardTitle className='text-xl flex items-center gap-2 text-slate-900'>
							<User className='w-5 h-5 text-blue-600' />
							Site Ownership &amp; Maintenance
						</CardTitle>
					</CardHeader>
					<CardContent className='grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700'>
						<div className='rounded-xl border border-slate-100 bg-slate-50 p-4'>
							<p className='text-xs font-semibold uppercase tracking-wide text-slate-500'>
								Operated By
							</p>
							<p className='mt-1 font-semibold text-slate-900'>
								{SITE_OWNER}
							</p>
						</div>
						<div className='rounded-xl border border-slate-100 bg-slate-50 p-4'>
							<p className='text-xs font-semibold uppercase tracking-wide text-slate-500 flex items-center gap-1'>
								<Calendar className='w-3.5 h-3.5' /> Site Launch
								Date
							</p>
							<p className='mt-1 font-semibold text-slate-900'>
								{SITE_LAUNCH_DATE}
							</p>
						</div>
						<div className='rounded-xl border border-slate-100 bg-slate-50 p-4'>
							<p className='text-xs font-semibold uppercase tracking-wide text-slate-500 flex items-center gap-1'>
								<Calendar className='w-3.5 h-3.5' /> Last Updated
							</p>
							<p className='mt-1 font-semibold text-slate-900'>
								{ABOUT_UPDATED}
							</p>
						</div>
					</CardContent>
				</Card>

				{/* Mission & How Tools Run */}
				<div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
					<Card className='shadow-lg border border-slate-200/80 bg-white'>
						<CardHeader>
							<div className='flex items-center gap-3'>
								<div className='p-3 bg-blue-100 text-blue-700 rounded-xl'>
									<Target className='w-6 h-6' />
								</div>
								<CardTitle className='text-xl'>
									Why {SITE_NAME} Exists
								</CardTitle>
							</div>
						</CardHeader>
						<CardContent className='text-slate-600 leading-relaxed space-y-3'>
							<p>
								Routine browser tasks such as resizing a photo,
								merging two PDFs, counting words, converting a
								semester GPA, formatting JSON, or checking a
								robots.txt rule should not require creating an
								account, sitting through a trial paywall, or
								installing desktop software.
							</p>
							<p>
								{SITE_OWNER} launched {SITE_NAME} in{" "}
								{SITE_LAUNCH_DATE} to gather 50 practical web
								utilities into a single clean directory. Every
								utility loads directly in the browser and pairs
								its controls with clear documentation, worked
								examples, and honest notes on what the tool
								does and does not check.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-lg border border-slate-200/80 bg-white'>
						<CardHeader>
							<div className='flex items-center gap-3'>
								<div className='p-3 bg-purple-100 text-purple-700 rounded-xl'>
									<Lock className='w-6 h-6' />
								</div>
								<CardTitle className='text-xl'>
									Browser vs. Server Processing
								</CardTitle>
							</div>
						</CardHeader>
						<CardContent className='text-slate-600 leading-relaxed space-y-3'>
							<p>
								Most tools on {SITE_NAME} execute entirely inside
								your web browser. Financial and everyday
								calculators, text counters and diff checkers,
								cryptographic password generators, QR code
								generators, HTML5 Canvas image converters, and{" "}
								<code>pdf-lib</code> PDF utilities run on your
								own device without transmitting your files to
								our server.
							</p>
							<p>
								Utilities that must reach public network
								services—specifically Domain Age Checker, Domain
								IP Lookup, WordPress Theme &amp; Plugin Detector, My IP Address,
								Currency Converter, and Article Rewriter &amp; Paraphraser—send
								only your submitted query to a dedicated{" "}
								{SITE_NAME} API route so the server can query
								authoritative DNS, RDAP/WHOIS, IP/ASN, exchange
								rate, or text-rewriting providers. Review our{" "}
								<Link
									href='/privacy'
									className='text-blue-600 underline'>
									Privacy Policy
								</Link>{" "}
								for full details.
							</p>
						</CardContent>
					</Card>
				</div>

				{/* Who Uses ToolsProTech & Editorial Standards */}
				<Card className='shadow-md border border-slate-200 bg-white'>
					<CardHeader>
						<CardTitle className='text-xl flex items-center gap-2 text-slate-900'>
							<BookOpen className='w-5 h-5 text-indigo-600' />
							Who Uses {SITE_NAME} &amp; How We Maintain Accuracy
						</CardTitle>
					</CardHeader>
					<CardContent className='text-slate-600 leading-relaxed space-y-4'>
						<p>
							{SITE_NAME} is built for website owners, technical
							SEO specialists, students, writers, designers, and
							software developers who want fast answers without
							bloated toolbars. Webmasters use the SEO suite to
							verify DNS and registration records, inspect keyword
							ratios, and generate sitemaps or meta tags. Students
							and authors rely on the word counter, case
							converter, GPA converter, and PDF tools for daily
							assignments and publishing prep, while developers
							use the JSON formatter, Base64 encoder, UUID
							generator, and synthetic test-data generator during
							routine debugging.
						</p>
						<p>
							We review formulas, browser libraries, and external
							lookup resolvers regularly and publish technical
							reference guides on our{" "}
							<Link
								href='/blog'
								className='text-blue-600 underline hover:text-blue-800'>
								Blog &amp; Guides
							</Link>{" "}
							section. Every tool page states whether calculations
							are estimates or exact deterministic checks, and we
							encourage visitors to report edge cases or bugs so
							{SITE_OWNER} can verify and fix them promptly.
							Commercial use of the tools and generated outputs is
							permitted as outlined in our{" "}
							<Link
								href='/terms'
								className='text-blue-600 underline hover:text-blue-800'>
								Terms of Service
							</Link>
							.
						</p>
					</CardContent>
				</Card>

				{/* Practical Scope */}
				<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
					<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
						<div className='w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4'>
							<Layers className='w-6 h-6' />
						</div>
						<h2 className='text-lg font-bold text-slate-900 mb-2'>
							50 Tools, 8 Categories
						</h2>
						<p className='text-sm text-slate-600 leading-relaxed'>
							Covers SEO checks, calculators, generators, text
							formatting, raster image conversions, PDF handling,
							security checks, and developer utilities.
						</p>
					</div>

					<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
						<div className='w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4'>
							<CheckCircle2 className='w-6 h-6' />
						</div>
						<h2 className='text-lg font-bold text-slate-900 mb-2'>
							Honest Scope &amp; Examples
						</h2>
						<p className='text-sm text-slate-600 leading-relaxed'>
							Every tool page includes instructions tied directly
							to its screen controls, a worked example, and clear
							notes on what the tool does not cover.
						</p>
					</div>

					<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
						<div className='w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-4'>
							<Zap className='w-6 h-6' />
						</div>
						<h2 className='text-lg font-bold text-slate-900 mb-2'>
							No Sign-Up Friction
						</h2>
						<p className='text-sm text-slate-600 leading-relaxed'>
							Every utility opens directly in desktop and mobile
							browsers without login gates, subscriptions, or paid
							tiers.
						</p>
					</div>
				</div>

				<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm'>
					<div className='space-y-1 text-slate-600'>
						<p className='font-medium text-slate-900'>
							Direct Operator Contact ({SITE_OWNER})
						</p>
						<div className='flex flex-wrap items-center gap-x-5 gap-y-1'>
							<a
								href={`mailto:${SITE_EMAIL}`}
								className='inline-flex items-center gap-1.5 font-medium text-blue-600 underline hover:text-blue-800'>
								<Mail className='w-4 h-4' />
								<span>{SITE_EMAIL}</span>
							</a>
							<a
								href={telHref}
								className='inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-blue-600'>
								<Phone className='w-4 h-4 text-emerald-600' />
								<span>{SITE_PHONE}</span>
							</a>
						</div>
					</div>
					<Link
						href='/contact'
						className='inline-flex items-center font-semibold text-blue-600 hover:text-blue-800 transition-colors shrink-0'>
						Visit Contact Page &rarr;
					</Link>
				</div>
			</div>
		</div>
	);
}
