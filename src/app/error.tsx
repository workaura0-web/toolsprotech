"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

export default function RootError({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error("Application error boundary caught:", error);
	}, [error]);

	return (
		<div className='min-h-[60vh] bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4 py-16'>
			<div className='max-w-md w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg space-y-5'>
				<div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600'>
					<AlertTriangle className='h-7 w-7' />
				</div>
				<div className='space-y-2'>
					<h1 className='text-2xl font-bold text-slate-900'>
						Something went wrong
					</h1>
					<p className='text-sm text-slate-600'>
						An unexpected error interrupted rendering this page. You
						can retry loading it or return to the homepage.
					</p>
				</div>
				<div className='flex flex-wrap items-center justify-center gap-3'>
					<Button
						type='button'
						onClick={() => reset()}
						className='bg-blue-600 text-white hover:bg-blue-700'>
						<RotateCcw className='mr-2 h-4 w-4' />
						Try Again
					</Button>
					<Button asChild variant='outline'>
						<Link href='/'>
							<Home className='mr-2 h-4 w-4' />
							Back to Home
						</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
