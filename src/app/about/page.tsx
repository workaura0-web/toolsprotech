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
} from "lucide-react";
import {
	SITE_EMAIL,
	SITE_LAST_UPDATED,
	SITE_LAUNCH_DATE,
	SITE_NAME,
	SITE_OWNER,
	SITE_URL,
} from "@/lib/constant";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: `About ${SITE_NAME} – Tools, Architecture & Operator Details`,
	description: `Learn what ${SITE_NAME} offers across 50 free online tools in 8 categories, how tools process data, and who operates the site.`,
	alternates: { canonical: `${SITE_URL}/about` },
	openGraph: {
		title: `About ${SITE_NAME} – Tools, Architecture & Operator Details`,
		description: `Learn what ${SITE_NAME} offers across 50 free online tools in 8 categories, how tools process data, and who operates the site.`,
		url: `${SITE_URL}/about`,
		siteName: SITE_NAME,
		type: "website",
	},
};

export default function AboutPage() {
	const aboutSchema = {
		"@context": "https://schema.org",
		"@type": "AboutPage",
		dateModified: SITE_LAST_UPDATED,
		mainEntity: {
			"@type": "Organization",
			name: SITE_NAME,
			url: SITE_URL,
			founder: {
				"@type": "Person",
				name: SITE_OWNER,
			},
			description:
				"ToolsProTech provides 50 free online utilities across 8 categories with no account registration required.",
			contactPoint: {
				"@type": "ContactPoint",
				email: SITE_EMAIL,
				contactType: "customer support",
			},
		},
	};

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
						organized across 8 categories—SEO, Calculators,
						Text, Image, PDF, Security, Developer, and Generator
						tools—with no registration required.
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
								{SITE_LAST_UPDATED}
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
								Routine tasks such as resizing a photo, merging
								two PDFs, counting words, or generating a
								robots.txt file should not require creating an
								account or installing heavy software.
							</p>
							<p>
								{SITE_NAME} brings 50 focused utilities into one
								organized interface with step-by-step usage
								notes, worked examples, and clear limitations on
								each tool page.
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
								Client-side utilities—including calculators,
								text counters, password and QR generators, HTML5
								Canvas image converters, and pdf-lib PDF
								tools—process inputs locally inside your
								browser.
							</p>
							<p>
								Network and external-lookup utilities (Domain
								Age, Domain IP Lookup, WordPress Detector, My IP
								Address, Currency Converter, and Article
								Rewriter) send your query to a {SITE_NAME} API
								route so it can reach the upstream lookup
								source. See our{" "}
								<Link
									href='/privacy'
									className='text-blue-600 underline'>
									Privacy Policy
								</Link>{" "}
								for details.
							</p>
						</CardContent>
					</Card>
				</div>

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
							and developer utilities.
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
							browsers without login gates or paid tiers.
						</p>
					</div>
				</div>

				<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-wrap items-center justify-between gap-4 text-sm'>
					<span className='text-slate-600'>
						Found a calculation bug or want to email {SITE_OWNER}?{" "}
						<a
							href={`mailto:${SITE_EMAIL}`}
							className='font-medium text-blue-600 underline hover:text-blue-800'>
							{SITE_EMAIL}
						</a>
					</span>
					<Link
						href='/contact'
						className='inline-flex items-center font-semibold text-blue-600 hover:text-blue-800 transition-colors'>
						Visit Contact Page &rarr;
					</Link>
				</div>
			</div>
		</div>
	);
}
