"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getToolData } from "@/lib/tools-data";
import { getUnifiedTools } from "@/lib/tools-catalog";
import {
	CheckCircle,
	Sparkles,
	ShieldCheck,
	HelpCircle,
	BookOpen,
	ArrowRight,
	Code2,
	Cpu,
	Calendar,
	UserCheck,
	FlaskConical,
} from "lucide-react";

type SectionKey = "workedExample" | "spec" | "featuresAndUses" | "howTo" | "faqs";

const SECTION_ORDERS: SectionKey[][] = [
	["workedExample", "spec", "featuresAndUses", "howTo", "faqs"],
	["howTo", "workedExample", "featuresAndUses", "spec", "faqs"],
	["featuresAndUses", "workedExample", "howTo", "spec", "faqs"],
	["workedExample", "howTo", "spec", "faqs", "featuresAndUses"],
	["spec", "workedExample", "howTo", "featuresAndUses", "faqs"],
];

function hashSlug(slug: string): number {
	let hash = 0;
	for (let i = 0; i < slug.length; i++) {
		hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
	}
	return hash;
}

export default function ToolGuide() {
	const pathname = usePathname();
	const segments = pathname.split("/").filter(Boolean);
	const slug = segments.length >= 2 && segments[0] === "tools" ? segments[1] : null;

	if (!slug || pathname === "/tools") return null;

	const tool = getToolData(slug);
	const variant = hashSlug(tool.slug) % 5;

	const unifiedTools = getUnifiedTools();
	const relatedList = unifiedTools.filter(
		(item) => item.category === tool.category && item.slug !== tool.slug
	);

	const overviewEyebrows = [
		`${tool.title} Overview`,
		`Tool Scope & Purpose`,
		`Reference Guide`,
		`Quick Summary`,
		`Technical Overview`,
	];

	const overviewHeadings = [
		`How ${tool.title} Works`,
		`About ${tool.title}`,
		`What ${tool.title} Handles`,
		`Inside ${tool.title}`,
		`${tool.title}: Purpose & Output`,
	];

	const examplePrefixes = [
		`Worked Example: ${tool.workedExample.title}`,
		`Sample Walkthrough: ${tool.workedExample.title}`,
		`Example Run: ${tool.workedExample.title}`,
		`Practical Example: ${tool.workedExample.title}`,
		`Input & Output Reference: ${tool.workedExample.title}`,
	];

	const controlsHeadings = [
		`${tool.title} Controls & Capabilities`,
		`Available Options & Controls`,
		`Core Features`,
		`Functional Controls`,
		`What You Can Adjust`,
	];

	const workflowHeadings = [
		`Common ${tool.title} Workflows`,
		`Practical Situations`,
		`Where This Tool Helps`,
		`Typical Use Cases`,
		`Everyday Applications`,
	];

	const stepHeadings = [
		`How to Use ${tool.title}`,
		`Step-by-Step Instructions`,
		`Operating ${tool.title}`,
		`Quick Usage Steps`,
		`Running a Task`,
	];

	const faqHeadings = [
		`${tool.title} Frequently Asked Questions`,
		`Common Questions`,
		`Questions & Edge Cases`,
		`Answers Before You Start`,
		`Practical Q&A`,
	];

	const processingHeadings = [
		`How ${tool.title} Processes Your Input`,
		`Execution & Privacy Behavior`,
		`Where Calculations Run`,
		`Data Handling Notes`,
		`Runtime Behavior`,
	];

	const sections: Record<SectionKey, React.ReactNode> = {
		workedExample: (
			<div key='workedExample' className='rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm md:p-8'>
				<div className='flex items-center gap-2 mb-4'>
					<FlaskConical className='h-5 w-5 text-indigo-600' />
					<h3 className='text-lg font-bold text-slate-900'>
						{examplePrefixes[variant]}
					</h3>
				</div>
				<div className='grid gap-4 md:grid-cols-2'>
					<div className='rounded-xl border border-slate-200 bg-slate-50 p-4'>
						<div className='text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5'>
							Sample Input
						</div>
						<p className='text-sm text-slate-800 font-mono whitespace-pre-wrap break-words'>
							{tool.workedExample.inputSummary}
						</p>
					</div>
					<div className='rounded-xl border border-emerald-200 bg-emerald-50/60 p-4'>
						<div className='text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1.5'>
							Expected Output
						</div>
						<p className='text-sm text-emerald-950 font-mono whitespace-pre-wrap break-words'>
							{tool.workedExample.outputSummary}
						</p>
					</div>
				</div>
				<p className='mt-4 text-sm leading-relaxed text-slate-600'>
					{tool.workedExample.explanation}
				</p>
			</div>
		),
		spec: tool.syntaxOrFormula ? (
			<div key='spec' className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
				<div className='flex items-center gap-2 mb-3'>
					<Code2 className='h-5 w-5 text-indigo-600' />
					<h3 className='text-lg font-bold text-slate-900'>
						{tool.formulaTitle || `${tool.title} Specification`}
					</h3>
				</div>
				<p className='text-sm text-slate-600 mb-4'>
					{tool.specificationSummary}
				</p>
				<pre className='overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs md:text-sm text-emerald-400 font-mono leading-relaxed shadow-inner'>
					<code>{tool.syntaxOrFormula}</code>
				</pre>
			</div>
		) : null,
		featuresAndUses: (
			<div key='featuresAndUses' className='grid gap-6 md:grid-cols-2'>
				<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
					<div className='flex items-center gap-2 mb-4'>
						<Cpu className='h-5 w-5 text-blue-600' />
						<h3 className='text-lg font-bold text-slate-900'>
							{controlsHeadings[variant]}
						</h3>
					</div>
					<ul className='space-y-3'>
						{tool.keyFeatures.map((feat, idx) => (
							<li key={idx} className='flex items-start gap-3 text-sm text-slate-700'>
								<CheckCircle className='h-4 w-4 text-emerald-600 mt-0.5 shrink-0' />
								<span>{feat}</span>
							</li>
						))}
					</ul>
				</div>

				<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
					<div className='flex items-center gap-2 mb-4'>
						<BookOpen className='h-5 w-5 text-purple-600' />
						<h3 className='text-lg font-bold text-slate-900'>
							{workflowHeadings[variant]}
						</h3>
					</div>
					<ul className='space-y-3'>
						{tool.industryUseCases.map((useCase, idx) => (
							<li key={idx} className='flex items-start gap-3 text-sm text-slate-700'>
								<ArrowRight className='h-4 w-4 text-blue-600 mt-0.5 shrink-0' />
								<span>{useCase}</span>
							</li>
						))}
					</ul>
				</div>
			</div>
		),
		howTo: (
			<div key='howTo' className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
				<div className='flex items-center gap-2 mb-6'>
					<div className='flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700'>
						<CheckCircle className='h-4 w-4' />
					</div>
					<h3 className='text-xl font-bold text-slate-900'>
						{stepHeadings[variant]}
					</h3>
				</div>

				<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
					{tool.howToSteps.map((step, idx) => (
						<div
							key={idx}
							className='relative rounded-xl border border-slate-100 bg-slate-50/70 p-5'>
							<span className='absolute -top-3 left-4 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-xs'>
								{idx + 1}
							</span>
							<h4 className='mt-1 text-sm font-bold text-slate-900 mb-2'>
								{step.title}
							</h4>
							<p className='text-xs leading-relaxed text-slate-600'>
								{step.text}
							</p>
						</div>
					))}
				</div>
			</div>
		),
		faqs: (
			<div key='faqs' className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
				<div className='flex items-center gap-2 mb-6'>
					<HelpCircle className='h-5 w-5 text-blue-600' />
					<h3 className='text-xl font-bold text-slate-900'>
						{faqHeadings[variant]}
					</h3>
				</div>

				<div className='space-y-4'>
					{tool.faqs.map((faq, idx) => (
						<div
							key={idx}
							className='rounded-xl border border-slate-200 bg-slate-50/60 p-4'>
							<h4 className='font-semibold text-slate-900 text-sm md:text-base'>
								{faq.question}
							</h4>
							<p className='mt-2 text-sm leading-relaxed text-slate-600 border-t border-slate-200/70 pt-2.5'>
								{faq.answer}
							</p>
						</div>
					))}
				</div>
			</div>
		),
	};

	const orderedSections = SECTION_ORDERS[variant].map((key) => sections[key]);

	return (
		<section
			className='tool-section-optimize border-t border-slate-200 bg-gradient-to-b from-slate-50/80 via-white to-slate-50 px-4 py-16'
			aria-labelledby='tool-guide-heading'>
			<div className='mx-auto max-w-5xl space-y-12'>
				{/* Breadcrumb & Editorial Metadata */}
				<div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
					<nav aria-label='Breadcrumb' className='text-xs text-slate-500'>
						<ol className='flex items-center space-x-2'>
							<li>
								<Link href='/' className='hover:text-blue-600 transition-colors'>
									Home
								</Link>
							</li>
							<li>/</li>
							<li>
								<Link href='/tools' className='hover:text-blue-600 transition-colors'>
									Tools
								</Link>
							</li>
							<li>/</li>
							<li>
								<span className='text-blue-600 font-semibold'>{tool.category}</span>
							</li>
							<li>/</li>
							<li className='text-slate-800 font-medium truncate max-w-xs'>
								{tool.title}
							</li>
						</ol>
					</nav>

					<div className='flex flex-wrap items-center gap-4 text-xs text-slate-600'>
						<span className='inline-flex items-center gap-1.5'>
							<UserCheck className='h-3.5 w-3.5 text-slate-500' />
							<span>Maintained by: {tool.author}</span>
						</span>
						<span className='inline-flex items-center gap-1.5'>
							<Calendar className='h-3.5 w-3.5 text-slate-500' />
							<span>Last updated: {tool.lastUpdated}</span>
						</span>
					</div>
				</div>

				{/* Quick Reference Box */}
				<div className='rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50/90 via-indigo-50/40 to-white p-6 shadow-sm md:p-8'>
					<div className='flex items-center gap-2 mb-3'>
						<div className='flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm'>
							<Sparkles className='h-4 w-4' />
						</div>
						<span className='text-xs font-bold uppercase tracking-wider text-blue-700'>
							{overviewEyebrows[variant]}
						</span>
					</div>
					<h2
						id='tool-guide-heading'
						className='text-2xl font-bold tracking-tight text-slate-900 md:text-3xl'>
						{overviewHeadings[variant]}
					</h2>
					<p className='mt-3 text-base leading-relaxed text-slate-700 md:text-lg'>
						{tool.quickDefinition}
					</p>

					<dl className='mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-blue-100 pt-5 text-sm'>
						<div className='rounded-xl bg-white/80 p-3 shadow-xs border border-blue-100/60'>
							<dt className='text-xs text-slate-500 font-medium'>Access</dt>
							<dd className='text-sm font-bold text-emerald-700'>Free, no account</dd>
						</div>
						<div className='rounded-xl bg-white/80 p-3 shadow-xs border border-blue-100/60'>
							<dt className='text-xs text-slate-500 font-medium'>Execution</dt>
							<dd className='text-sm font-bold text-slate-800'>
								{tool.clientSide ? "In Browser" : "Server API Route"}
							</dd>
						</div>
						<div className='rounded-xl bg-white/80 p-3 shadow-xs border border-blue-100/60'>
							<dt className='text-xs text-slate-500 font-medium'>Category</dt>
							<dd className='text-sm font-bold text-purple-700'>{tool.category}</dd>
						</div>
						<div className='rounded-xl bg-white/80 p-3 shadow-xs border border-blue-100/60'>
							<dt className='text-xs text-slate-500 font-medium'>Updated</dt>
							<dd className='text-sm font-bold text-blue-700'>{tool.lastUpdated}</dd>
						</div>
					</dl>
				</div>

				{orderedSections}

				{/* Unique Tool Processing & Accuracy Note */}
				<div className='rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 flex flex-col md:flex-row items-start md:items-center gap-4'>
					<div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md'>
						<ShieldCheck className='h-6 w-6' />
					</div>
					<div className='flex-1'>
						<h4 className='text-base font-bold text-emerald-950'>
							{processingHeadings[variant]}
						</h4>
						<p className='text-xs md:text-sm text-emerald-900 mt-1 leading-relaxed'>
							{tool.editorialNote}
						</p>
					</div>
				</div>

				{/* Related Tools Directory */}
				<div className='border-t border-slate-200 pt-8'>
					<h3 className='text-lg font-bold text-slate-900 mb-4'>
						More {tool.category} Tools
					</h3>
					<div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6'>
						{relatedList.map((rel) => (
							<Link
								key={rel.slug}
								href={rel.href}
								className='group block rounded-xl border border-slate-200 bg-white p-3 text-center transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md'>
								<span className='block text-xs font-semibold text-slate-800 group-hover:text-blue-600 truncate'>
									{rel.name}
								</span>
							</Link>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}