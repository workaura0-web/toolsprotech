"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const COOKIE_CONSENT_STORAGE_KEY = "toolsprotech-cookie-consent";

export default function CookieConsent() {
	const [visible, setVisible] = useState(false);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
		const syncVisibility = () => {
			try {
				const consent = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
				setVisible(!consent);
			} catch {
				setVisible(true);
			}
		};

		syncVisibility();
		window.addEventListener("toolsprotech-consent-updated", syncVisibility);
		return () => {
			window.removeEventListener("toolsprotech-consent-updated", syncVisibility);
		};
	}, []);

	const saveConsent = (value: "accepted" | "declined") => {
		try {
			window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
			window.dispatchEvent(new Event("toolsprotech-consent-updated"));
		} catch {
			// Ignore storage failures in restricted contexts
		}
		setVisible(false);
	};

	if (!mounted || !visible) {
		return null;
	}

	return (
		<div
			role='region'
			aria-label='Cookie Notice'
			className='w-full border-b border-blue-200 bg-blue-50/95 text-slate-800'>
			<div className='mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between'>
				<div className='min-w-0 flex-1'>
					<div className='flex items-center gap-2'>
						<p className='text-sm font-semibold text-slate-900'>Cookie Notice</p>
						<button
							type='button'
							aria-label='Dismiss cookie notice'
							onClick={() => saveConsent("declined")}
							className='ml-auto rounded p-1 text-slate-500 hover:bg-blue-100 hover:text-slate-700 sm:hidden'>
							<X className='h-4 w-4' />
						</button>
					</div>
					<p className='mt-0.5 text-xs leading-relaxed text-slate-600'>
						We store your cookie preference locally in your browser. Third-party
						advertising partners such as Google AdSense may use cookies (including
						the DoubleClick DART cookie) to serve and measure ads based on visits to
						this site and others. Manage personalization or review choices on our{" "}
						<Link href='/cookies' className='font-medium text-blue-700 underline hover:text-blue-800'>
							Cookie Policy
						</Link>{" "}
						or{" "}
						<Link href='/privacy' className='font-medium text-blue-700 underline hover:text-blue-800'>
							Privacy Policy
						</Link>{" "}
						pages.
					</p>
				</div>
				<div className='flex shrink-0 items-center justify-end gap-2'>
					<Button
						type='button'
						variant='outline'
						size='sm'
						onClick={() => saveConsent("declined")}
						className='border-slate-300 bg-white text-slate-700 hover:bg-slate-100'>
						Decline
					</Button>
					<Button
						type='button'
						size='sm'
						onClick={() => saveConsent("accepted")}
						className='bg-blue-600 text-white hover:bg-blue-700'>
						Accept
					</Button>
					<button
						type='button'
						aria-label='Dismiss cookie notice'
						onClick={() => saveConsent("declined")}
						className='hidden rounded p-1 text-slate-500 hover:bg-blue-100 hover:text-slate-700 sm:inline-flex'>
						<X className='h-4 w-4' />
					</button>
				</div>
			</div>
		</div>
	);
}
