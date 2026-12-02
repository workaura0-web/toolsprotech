import { Monitor, ArrowRight, CheckCircle2 } from "lucide-react";
import type { ToolScreenPreview as ToolScreenPreviewType } from "@/lib/tools-data";

interface ToolScreenPreviewProps {
	preview: ToolScreenPreviewType;
	toolTitle: string;
}

export default function ToolScreenPreview({
	preview,
	toolTitle,
}: ToolScreenPreviewProps) {
	return (
		<figure
			aria-label={`${toolTitle} interface illustration`}
			className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8'>
			<div className='mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3'>
				<div className='flex items-center gap-2'>
					<Monitor className='h-5 w-5 text-blue-600' />
					<h3 className='text-lg font-bold text-slate-900'>
						{preview.headerTitle} Interface Preview
					</h3>
				</div>
				<span className='text-xs font-medium text-slate-500'>
					Static interface illustration
				</span>
			</div>

			<div className='rounded-xl border border-slate-200 bg-slate-50 p-4 md:p-5 space-y-4'>
				<div className='flex items-center justify-between border-b border-slate-200 pb-2 text-xs text-slate-500'>
					<span className='font-mono font-semibold text-slate-700'>
						{preview.headerTitle}
					</span>
					<span>Sample state</span>
				</div>

				<div className='grid gap-3 sm:grid-cols-2'>
					{preview.fields.map((field) => (
						<div
							key={field.label}
							className='rounded-lg border border-slate-200 bg-white p-3'>
							<div className='text-xs font-semibold text-slate-500'>
								{field.label}
							</div>
							<div className='mt-1 font-mono text-xs text-slate-800 break-words'>
								{field.value}
							</div>
						</div>
					))}
				</div>

				<div className='flex flex-wrap items-center justify-between gap-3 pt-1'>
					<div className='inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-2xs'>
						<span>{preview.actionLabel}</span>
						<ArrowRight className='h-3.5 w-3.5' />
					</div>
					<div className='text-xs text-slate-500'>
						Sample output panel below
					</div>
				</div>

				<div className='rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5'>
					<div className='flex items-center gap-1.5 text-xs font-semibold text-emerald-900'>
						<CheckCircle2 className='h-4 w-4 text-emerald-600' />
						<span>{preview.resultLabel}</span>
					</div>
					<pre className='mt-1.5 whitespace-pre-wrap break-words font-mono text-xs text-emerald-950'>
						{preview.resultValue}
					</pre>
				</div>
			</div>

			<figcaption className='mt-3 text-xs text-slate-500'>
				<p>{preview.caption}</p>
			</figcaption>
		</figure>
	);
}
