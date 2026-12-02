"use client";

import { Zap } from "lucide-react";
import { SITE_NAME } from "@/lib/constant";

interface LogoLoaderProps {
	variant?: "fullscreen" | "inline" | "compact";
	label?: string;
}

export default function LogoLoader({
	variant = "inline",
	label = "Loading...",
}: LogoLoaderProps) {
	if (variant === "compact") {
		return (
			<span className='inline-flex items-center gap-2' role='status' aria-live='polite'>
				<span className='relative inline-flex h-5 w-5 items-center justify-center'>
					<span className='animate-tpt-orbit absolute inset-0 rounded-md border-2 border-white/30 border-t-white' />
					<span className='flex h-3.5 w-3.5 items-center justify-center rounded bg-gradient-to-br from-blue-500 to-purple-600'>
						<Zap className='h-2.5 w-2.5 text-white' />
					</span>
				</span>
				<span>{label}</span>
			</span>
		);
	}

	const containerClass =
		variant === "fullscreen"
			? "min-h-[60vh] w-full flex flex-col items-center justify-center py-16 px-4"
			: "w-full flex flex-col items-center justify-center py-10 px-4";

	return (
		<div className={containerClass} role='status' aria-live='polite' aria-label={label}>
			<div className='relative flex items-center justify-center'>
				<div className='animate-tpt-orbit absolute -inset-2.5 rounded-2xl border-2 border-blue-200/70 border-t-blue-600 border-r-purple-600' />
				<div className='animate-tpt-pulse relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg'>
					<Zap className='h-8 w-8 text-white' />
				</div>
			</div>
			<div className='mt-5 flex flex-col items-center gap-1'>
				<span className='bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-lg font-bold text-transparent'>
					{SITE_NAME}
				</span>
				<span className='text-sm text-slate-500'>{label}</span>
			</div>
		</div>
	);
}
