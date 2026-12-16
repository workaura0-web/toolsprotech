"use client";

import type React from "react";
import {
	DISPLAY_CURRENCIES,
	type DisplayCurrencyCode,
} from "@/lib/currency";

interface CurrencySelectorProps {
	value: DisplayCurrencyCode;
	onChange: (code: DisplayCurrencyCode) => void;
	label?: string;
	className?: string;
}

export default function CurrencySelector({
	value,
	onChange,
	label = "Display Currency",
	className = "",
}: CurrencySelectorProps) {
	const handleKeyDown = (
		e: React.KeyboardEvent<HTMLButtonElement>,
		currentIndex: number
	) => {
		if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
		e.preventDefault();
		const delta = e.key === "ArrowRight" ? 1 : -1;
		const nextIndex =
			(currentIndex + delta + DISPLAY_CURRENCIES.length) %
			DISPLAY_CURRENCIES.length;
		const nextItem = DISPLAY_CURRENCIES[nextIndex];
		onChange(nextItem.code);
		const group = e.currentTarget.parentElement;
		const buttons = group?.querySelectorAll<HTMLButtonElement>('[role="radio"]');
		buttons?.[nextIndex]?.focus();
	};

	return (
		<div className={`space-y-1.5 ${className}`}>
			<div className='flex items-center justify-between gap-2'>
				<span className='text-xs font-semibold uppercase tracking-wider text-slate-600'>
					{label}
				</span>
				<span className='text-xs font-medium text-blue-700'>
					{DISPLAY_CURRENCIES.find((c) => c.code === value)?.name}
				</span>
			</div>
			<div
				role='radiogroup'
				aria-label={label}
				className='grid grid-cols-3 sm:grid-cols-5 gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1'>
				{DISPLAY_CURRENCIES.map((item, idx) => {
					const active = item.code === value;
					return (
						<button
							key={item.code}
							type='button'
							role='radio'
							aria-checked={active}
							tabIndex={active ? 0 : -1}
							onClick={() => onChange(item.code)}
							onKeyDown={(e) => handleKeyDown(e, idx)}
							className={`min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${
								active
									? "bg-white text-blue-700 shadow-xs ring-1 ring-blue-200"
									: "text-slate-600 hover:bg-white/60 hover:text-slate-900"
							}`}>
							<span className='inline-flex items-center justify-center gap-1 whitespace-nowrap'>
								<span>{item.code}</span>
								<span
									className={
										active ? "text-blue-600" : "text-slate-400"
									}>
									{item.symbol}
								</span>
							</span>
						</button>
					);
				})}
			</div>
		</div>
	);
}
