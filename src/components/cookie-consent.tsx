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
			role='dialog'
			aria-label='Cookie Notice'
			className='fixed bottom-4 right-4 z-40 w-[calc(100%-2rem)] max-w-sm rounded-xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-md'>
			<div className='flex items-start justify-between gap-2'>
				<p className='text-sm font-semibold text-slate-900'>Cookie Notice</p>
				<button
					type='button'
					aria-label='Dismiss cookie notice'
					onClick={() => saveConsent("declined")}
					className='rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600'>
					<X className='h-4 w-4' />
				</button>
			</div>
			<p className='mt-1.5 text-xs leading-relaxed text-slate-600'>
				We save your cookie preference locally in your browser so this
				notice stays dismissed. Advertisements are not currently displayed on
				this site. Review or reset your choice anytime on our{" "}
				<Link href='/cookies' className='font-medium text-blue-600 underline hover:text-blue-700'>
					Cookie Policy
				</Link>{" "}
				or{" "}
				<Link href='/privacy' className='font-medium text-blue-600 underline hover:text-blue-700'>
					Privacy Policy
				</Link>{" "}
				pages.
			</p>
			<div className='mt-3 flex items-center justify-end gap-2'>
				<Button
					type='button'
					variant='outline'
					size='sm'
					onClick={() => saveConsent("declined")}
					className='border-slate-300 text-slate-700 hover:bg-slate-100'>
					Decline
				</Button>
				<Button
					type='button'
					size='sm'
					onClick={() => saveConsent("accepted")}
					className='bg-blue-600 text-white hover:bg-blue-700'>
					Accept
				</Button>
			</div>
		</div>
	);
}
