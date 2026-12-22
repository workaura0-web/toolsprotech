import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Home, Wrench } from "lucide-react";
import { SITE_NAME } from "@/lib/constant";

export const metadata: Metadata = {
	title: `Page Not Found | ${SITE_NAME}`,
	description: `The requested page could not be found on ${SITE_NAME}. Browse all 50 free online tools or return to the homepage.`,
	robots: { index: false, follow: false },
};

export default function NotFound() {
	return (
		<div className='min-h-[60vh] bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4 py-16'>
			<title>{`Page Not Found | ${SITE_NAME}`}</title>
			<div className='max-w-md w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg space-y-5'>
				<div className='mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-blue-600'>
					<Search className='h-7 w-7' />
				</div>
				<div className='space-y-2'>
					<h1 className='text-2xl font-bold text-slate-900'>
						Page Not Found
					</h1>
					<p className='text-sm text-slate-600'>
						The page or guide you requested does not exist or may
						have been moved. Browse all 50 tools or return home.
					</p>
				</div>
				<div className='flex flex-wrap items-center justify-center gap-3'>
					<Button asChild className='bg-blue-600 text-white hover:bg-blue-700'>
						<Link href='/tools'>
							<Wrench className='mr-2 h-4 w-4' />
							Browse All Tools
						</Link>
					</Button>
					<Button asChild variant='outline'>
						<Link href='/'>
							<Home className='mr-2 h-4 w-4' />
							Home
						</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
