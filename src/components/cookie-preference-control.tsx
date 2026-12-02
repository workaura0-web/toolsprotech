"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { COOKIE_CONSENT_STORAGE_KEY } from "@/components/cookie-consent";
import { toast } from "sonner";

type ConsentState = "accepted" | "declined" | "unset";

export default function CookiePreferenceControl() {
	const [status, setStatus] = useState<ConsentState>("unset");

	const readStatus = () => {
		try {
			const stored = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
			if (stored === "accepted" || stored === "declined") {
				setStatus(stored);
			} else {
				setStatus("unset");
			}
		} catch {
			setStatus("unset");
		}
	};

	useEffect(() => {
		readStatus();
		window.addEventListener("toolsprotech-consent-updated", readStatus);
		return () => {
			window.removeEventListener("toolsprotech-consent-updated", readStatus);
		};
	}, []);

	const updatePreference = (value: "accepted" | "declined" | null) => {
		try {
			if (value === null) {
				window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
				setStatus("unset");
				toast.info("Cookie preference cleared. The notice banner will reappear.");
			} else {
				window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
				setStatus(value);
				toast.success(
					value === "accepted"
						? "Cookie preference saved as Accepted."
						: "Cookie preference saved as Declined."
				);
			}
			window.dispatchEvent(new Event("toolsprotech-consent-updated"));
		} catch {
			toast.error("Browser storage is unavailable in this session.");
		}
	};

	const statusLabel =
		status === "accepted"
			? "Accepted"
			: status === "declined"
				? "Declined"
				: "Not yet set";

	return (
		<div className='rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3'>
			<div className='flex flex-wrap items-center justify-between gap-2'>
				<div className='text-sm text-slate-700'>
					Current browser notice preference:{" "}
					<span className='font-semibold text-slate-900'>{statusLabel}</span>
				</div>
				<span className='text-xs font-mono text-slate-500'>
					key: {COOKIE_CONSENT_STORAGE_KEY}
				</span>
			</div>
			<div className='flex flex-wrap gap-2'>
				<Button
					type='button'
					size='sm'
					variant={status === "accepted" ? "default" : "outline"}
					onClick={() => updatePreference("accepted")}>
					Accept
				</Button>
				<Button
					type='button'
					size='sm'
					variant={status === "declined" ? "default" : "outline"}
					onClick={() => updatePreference("declined")}>
					Decline
				</Button>
				<Button
					type='button'
					size='sm'
					variant='ghost'
					onClick={() => updatePreference(null)}>
					Reset Preference
				</Button>
			</div>
		</div>
	);
}
