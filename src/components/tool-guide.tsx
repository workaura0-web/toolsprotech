import Link from "next/link";
import { getToolData } from "@/lib/tools-data";
import { getUnifiedTools } from "@/lib/tools-catalog";
import { getCategoryHubPath } from "@/lib/category-hubs";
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
	AlertTriangle,
	Table2,
	Layers,
} from "lucide-react";

interface ToolGuideProps {
	slug: string;
}

export default function ToolGuide({ slug }: ToolGuideProps) {
	const tool = getToolData(slug);
	const categoryHubUrl = getCategoryHubPath(tool.category);

	const unifiedTools = getUnifiedTools();
	const sameCategoryTools = unifiedTools.filter(
		(item) => item.category === tool.category && item.slug !== tool.slug
	);
	const crossCategoryTools = (tool.relatedToolSlugs ?? [])
		.map((relSlug) => unifiedTools.find((t) => t.slug === relSlug))
		.filter((t): t is NonNullable<typeof t> => Boolean(t && t.slug !== tool.slug && t.category !== tool.category));

	const relatedList = [...sameCategoryTools, ...crossCategoryTools].slice(0, 8);
	const imageSrc = tool.image?.src || `/images/tools/${tool.slug}.webp`;
	const imageAlt = tool.image?.alt || `${tool.title} browser utility visual diagram`;
	const directSummary = tool.directAnswer || tool.quickDefinition;

	return (
		<section
			className='tool-section-optimize border-t border-slate-200 bg-gradient-to-b from-slate-50/80 via-white to-slate-50 px-4 py-14'
			aria-labelledby='tool-guide-heading'>
			<div className='mx-auto max-w-5xl space-y-10'>
				{/* Breadcrumb & Editorial Metadata */}
				<div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
					<nav aria-label='Breadcrumb' className='text-xs text-slate-500'>
						<ol className='flex flex-wrap items-center gap-2'>
							<li>
								<Link href='/' className='hover:text-blue-700 transition-colors'>
									Home
								</Link>
							</li>
							<li>/</li>
							<li>
								<Link href='/tools' className='hover:text-blue-700 transition-colors'>
									Tools
								</Link>
							</li>
							<li>/</li>
							<li>
								<Link href={categoryHubUrl} className='text-blue-700 font-semibold hover:underline'>
									{tool.category}
								</Link>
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

				{/* Direct Answer Summary Box */}
				<div className='rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50/90 via-indigo-50/40 to-white p-6 shadow-sm md:p-8'>
					<div className='flex items-center gap-2 mb-3'>
						<div className='flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm'>
							<Sparkles className='h-4 w-4' />
						</div>
						<span className='text-xs font-bold uppercase tracking-wider text-blue-700'>
							Direct Answer
						</span>
					</div>
					<h2
						id='tool-guide-heading'
						className='text-2xl font-bold tracking-tight text-slate-900 md:text-3xl'>
						What Does {tool.title} Do?
					</h2>
					<p className='mt-3 text-base leading-relaxed text-slate-800 md:text-lg'>
						{directSummary}
					</p>
					{tool.directAnswer && tool.quickDefinition !== tool.directAnswer && (
						<p className='mt-3 text-sm leading-relaxed text-slate-600'>
							{tool.quickDefinition}
						</p>
					)}

					<dl className='mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-blue-100 pt-5 text-sm'>
						<div className='rounded-xl bg-white/90 p-3 shadow-xs border border-blue-100/70'>
							<dt className='text-xs text-slate-500 font-medium'>Access</dt>
							<dd className='text-sm font-bold text-emerald-700'>Free, no account</dd>
						</div>
						<div className='rounded-xl bg-white/90 p-3 shadow-xs border border-blue-100/70'>
							<dt className='text-xs text-slate-500 font-medium'>Execution</dt>
							<dd className='text-sm font-bold text-slate-800'>
								{tool.clientSide ? "In Browser" : "Server API Route"}
							</dd>
						</div>
						<div className='rounded-xl bg-white/90 p-3 shadow-xs border border-blue-100/70'>
							<dt className='text-xs text-slate-500 font-medium'>Category</dt>
							<dd className='text-sm font-bold text-purple-700'>
								<Link href={categoryHubUrl} className='hover:underline'>
									{tool.category}
								</Link>
							</dd>
						</div>
						<div className='rounded-xl bg-white/90 p-3 shadow-xs border border-blue-100/70'>
							<dt className='text-xs text-slate-500 font-medium'>Updated</dt>
							<dd className='text-sm font-bold text-blue-700'>{tool.lastUpdated}</dd>
						</div>
					</dl>
				</div>

				{/* Visual Overview Asset (Own WebP) */}
				<figure className='overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm'>
					<img
						src={imageSrc}
						alt={imageAlt}
						width={tool.image?.width ?? 1200}
						height={tool.image?.height ?? 675}
						loading='lazy'
						className='block h-auto w-full object-cover'
					/>
					<figcaption className='border-t border-slate-800 bg-slate-900 px-4 py-2.5 text-xs text-slate-300'>
						{tool.title} overview diagram — {tool.clientSide ? "local browser-side execution" : "live server lookup architecture"} on ToolsProTech.
					</figcaption>
				</figure>

				{/* How to Use Steps (Matches HowTo JSON-LD) */}
				<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
					<div className='flex items-center gap-2 mb-6'>
						<div className='flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700'>
							<CheckCircle className='h-4 w-4' />
						</div>
						<h2 className='text-xl font-bold text-slate-900'>
							How to Use {tool.title}
						</h2>
					</div>

					<ol className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
						{tool.howToSteps.map((step, idx) => (
							<li
								key={step.title}
								className='relative rounded-xl border border-slate-200/80 bg-slate-50/70 p-5'>
								<span className='absolute -top-3 left-4 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-xs'>
									{idx + 1}
								</span>
								<h3 className='mt-1 text-sm font-bold text-slate-900 mb-2'>
									{step.title}
								</h3>
								<p className='text-xs leading-relaxed text-slate-600'>
									{step.text}
								</p>
							</li>
						))}
					</ol>
				</div>

				{/* Worked Example */}
				<div className='rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm md:p-8'>
					<div className='flex items-center gap-2 mb-4'>
						<FlaskConical className='h-5 w-5 text-indigo-600' />
						<h2 className='text-xl font-bold text-slate-900'>
							Worked Example: {tool.workedExample.title}
						</h2>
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

				{/* Formula / Specification */}
				{tool.syntaxOrFormula && (
					<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
						<div className='flex items-center gap-2 mb-3'>
							<Code2 className='h-5 w-5 text-indigo-600' />
							<h2 className='text-xl font-bold text-slate-900'>
								{tool.formulaTitle || `How ${tool.title} Works`}
							</h2>
						</div>
						<p className='text-sm leading-relaxed text-slate-600 mb-4'>
							{tool.specificationSummary}
						</p>
						<pre className='overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs md:text-sm text-emerald-400 font-mono leading-relaxed shadow-inner'>
							<code>{tool.syntaxOrFormula}</code>
						</pre>
					</div>
				)}

				{/* Deep Technical Sections */}
				{tool.deepSections && tool.deepSections.length > 0 && (
					<div className='space-y-6'>
						{tool.deepSections.map((section) => (
							<article
								key={section.heading}
								className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8 space-y-3'>
								<h2 className='text-xl font-bold text-slate-900'>
									{section.heading}
								</h2>
								{section.paragraphs.map((paragraph, pIdx) => (
									<p key={pIdx} className='text-sm md:text-base leading-7 text-slate-600'>
										{paragraph}
									</p>
								))}
							</article>
						))}
					</div>
				)}

				{/* Features & Use Cases */}
				<div className='grid gap-6 md:grid-cols-2'>
					<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'>
						<div className='flex items-center gap-2 mb-4'>
							<Cpu className='h-5 w-5 text-blue-600' />
							<h2 className='text-lg font-bold text-slate-900'>
								Controls &amp; Capabilities
							</h2>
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
							<h2 className='text-lg font-bold text-slate-900'>
								Practical Use Cases
							</h2>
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

				{/* Edge Cases & Pitfalls */}
				{tool.edgeCases && tool.edgeCases.length > 0 && (
					<div className='rounded-2xl border border-amber-200 bg-amber-50/50 p-6 shadow-sm md:p-8'>
						<div className='flex items-center gap-2 mb-4'>
							<AlertTriangle className='h-5 w-5 text-amber-600' />
							<h2 className='text-xl font-bold text-slate-900'>
								Edge Cases &amp; Common Mistakes
							</h2>
						</div>
						<div className='grid gap-4 md:grid-cols-2'>
							{tool.edgeCases.map((item) => (
								<div
									key={item.title}
									className='rounded-xl border border-amber-200/80 bg-white p-4'>
									<h3 className='text-sm font-bold text-slate-900'>{item.title}</h3>
									<p className='mt-1.5 text-sm leading-relaxed text-slate-600'>
										{item.detail}
									</p>
								</div>
							))}
						</div>
					</div>
				)}

				{/* Honest Comparison Table */}
				{tool.comparisonTable && (
					<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
						<div className='flex items-center gap-2 mb-4'>
							<Table2 className='h-5 w-5 text-blue-600' />
							<h2 className='text-xl font-bold text-slate-900'>
								{tool.comparisonTable.caption}
							</h2>
						</div>
						<div className='overflow-x-auto'>
							<table className='w-full border-collapse text-left text-sm'>
								<caption className='sr-only'>{tool.comparisonTable.caption}</caption>
								<thead>
									<tr className='border-b border-slate-200 bg-slate-50'>
										{tool.comparisonTable.headers.map((header) => (
											<th
												key={header}
												scope='col'
												className='px-4 py-3 font-semibold text-slate-900 whitespace-nowrap'>
												{header}
											</th>
										))}
									</tr>
								</thead>
								<tbody className='divide-y divide-slate-200/80'>
									{tool.comparisonTable.rows.map((row, rIdx) => (
										<tr key={rIdx} className='hover:bg-slate-50/70'>
											{row.map((cell, cIdx) => (
												<td
													key={cIdx}
													className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-600"}`}>
													{cell}
												</td>
											))}
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				)}

				{/* FAQ Section (Matches FAQPage JSON-LD word-for-word) */}
				<div className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
					<div className='flex items-center gap-2 mb-6'>
						<HelpCircle className='h-5 w-5 text-blue-600' />
						<h2 className='text-xl font-bold text-slate-900'>
							{tool.title} Frequently Asked Questions
						</h2>
					</div>

					<div className='space-y-4'>
						{tool.faqs.map((faq) => (
							<div
								key={faq.question}
								className='rounded-xl border border-slate-200 bg-slate-50/60 p-4'>
								<h3 className='font-semibold text-slate-900 text-sm md:text-base'>
									{faq.question}
								</h3>
								<p className='mt-2 text-sm leading-relaxed text-slate-600 border-t border-slate-200/70 pt-2.5'>
									{faq.answer}
								</p>
							</div>
						))}
					</div>
				</div>

				{/* Unique Tool Processing & Accuracy Note */}
				<div className='rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 flex flex-col md:flex-row items-start md:items-center gap-4'>
					<div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-md'>
						<ShieldCheck className='h-6 w-6' />
					</div>
					<div className='flex-1'>
						<h2 className='text-base font-bold text-emerald-950'>
							How {tool.title} Processes Your Input
						</h2>
						<p className='text-xs md:text-sm text-emerald-900 mt-1 leading-relaxed'>
							{tool.editorialNote}
						</p>
					</div>
				</div>

				{/* Related Blog Guides */}
				{tool.relatedGuides && tool.relatedGuides.length > 0 && (
					<div className='rounded-2xl border border-blue-100 bg-blue-50/50 p-6'>
						<div className='flex items-center gap-2 mb-4'>
							<BookOpen className='h-4 w-4 text-blue-700' />
							<h2 className='text-lg font-bold text-slate-900'>
								In-Depth Guides Related to {tool.title}
							</h2>
						</div>
						<div className='grid gap-3 sm:grid-cols-2'>
							{tool.relatedGuides.map((guide) => (
								<Link
									key={guide.slug}
									href={`/blog/${guide.slug}`}
									className='group flex items-center justify-between rounded-xl border border-blue-200/70 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-blue-400 hover:text-blue-700 transition-all'>
									<span>{guide.title}</span>
									<ArrowRight className='h-4 w-4 shrink-0 text-blue-600 group-hover:translate-x-0.5 transition-transform' />
								</Link>
							))}
						</div>
					</div>
				)}

				{/* Related Tools Directory */}
				<div className='border-t border-slate-200 pt-8'>
					<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4'>
						<h2 className='text-lg font-bold text-slate-900'>
							Related Tools &amp; Category Hub
						</h2>
						<Link
							href={categoryHubUrl}
							className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline'>
							<Layers className='h-4 w-4' />
							<span>Browse all {tool.category} tools</span>
						</Link>
					</div>
					<div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
						{relatedList.map((rel) => (
							<Link
								key={rel.slug}
								href={rel.href}
								className='group block rounded-xl border border-slate-200 bg-white p-3 text-center transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md'>
								<span className='block text-xs font-semibold text-slate-800 group-hover:text-blue-700 truncate'>
									{rel.name}
								</span>
								<span className='mt-0.5 block text-[10px] font-medium text-slate-500'>
									{rel.category}
								</span>
							</Link>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}