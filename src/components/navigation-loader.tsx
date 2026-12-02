"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";

export default function NavigationLoader() {
	const pathname = usePathname();
	const [isNavigating, setIsNavigating] = useState(false);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		setIsNavigating(false);
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
			timeoutRef.current = null;
		}
	}, [pathname]);

	useEffect(() => {
		const handleDocumentClick = (event: MouseEvent) => {
			if (
				event.defaultPrevented ||
				event.button !== 0 ||
				event.metaKey ||
				event.ctrlKey ||
				event.shiftKey ||
				event.altKey
			) {
				return;
			}

			const target = event.target as HTMLElement | null;
			const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
			if (!anchor) return;
			if (anchor.target && anchor.target !== "_self") return;
			if (anchor.hasAttribute("download")) return;

			const href = anchor.getAttribute("href");
			if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
				return;
			}

			try {
				const url = new URL(anchor.href, window.location.href);
				if (url.origin !== window.location.origin) return;
				if (url.pathname === window.location.pathname) return;

				setIsNavigating(true);
				if (timeoutRef.current) clearTimeout(timeoutRef.current);
				timeoutRef.current = setTimeout(() => {
					setIsNavigating(false);
				}, 5000);
			} catch {
				// Ignore malformed hrefs
			}
		};

		document.addEventListener("click", handleDocumentClick, true);
		return () => {
			document.removeEventListener("click", handleDocumentClick, true);
			if (timeoutRef.current) clearTimeout(timeoutRef.current);
		};
	}, []);

	if (!isNavigating) return null;

	return (
		<div className='pointer-events-none fixed inset-x-0 top-0 z-[60]' aria-hidden='true'>
			<div className='h-1 w-full overflow-hidden bg-blue-100/70'>
				<div className='animate-tpt-progress h-full w-1/2 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600' />
			</div>
			<div className='fixed bottom-5 left-5 flex items-center gap-2.5 rounded-full border border-blue-100 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-sm'>
				<span className='relative flex h-6 w-6 items-center justify-center'>
					<span className='animate-tpt-orbit absolute inset-0 rounded-md border-2 border-blue-200 border-t-blue-600' />
					<span className='flex h-4 w-4 items-center justify-center rounded bg-gradient-to-br from-blue-600 to-purple-600'>
						<Zap className='h-2.5 w-2.5 text-white' />
					</span>
				</span>
				<span className='text-xs font-semibold text-slate-700'>Loading ToolsProTech...</span>
			</div>
		</div>
	);
}
