"use client";

import { useCallback, useEffect, useState } from "react";
import {
	DEFAULT_DISPLAY_CURRENCY,
	DISPLAY_CURRENCY_CHANGE_EVENT,
	DISPLAY_CURRENCY_STORAGE_KEY,
	isDisplayCurrencyCode,
	normalizeDisplayCurrency,
	type DisplayCurrencyCode,
} from "@/lib/currency";

export function readStoredDisplayCurrency(): DisplayCurrencyCode {
	if (typeof window === "undefined") {
		return DEFAULT_DISPLAY_CURRENCY;
	}
	try {
		const raw = window.localStorage.getItem(DISPLAY_CURRENCY_STORAGE_KEY);
		return raw ? normalizeDisplayCurrency(raw) : DEFAULT_DISPLAY_CURRENCY;
	} catch {
		return DEFAULT_DISPLAY_CURRENCY;
	}
}

export function writeStoredDisplayCurrency(code: DisplayCurrencyCode): void {
	if (typeof window === "undefined") {
		return;
	}
	try {
		window.localStorage.setItem(DISPLAY_CURRENCY_STORAGE_KEY, code);
	} catch {
		// Ignore storage quota or private-browsing errors
	}
	window.dispatchEvent(
		new CustomEvent<DisplayCurrencyCode>(DISPLAY_CURRENCY_CHANGE_EVENT, {
			detail: code,
		})
	);
}

export function useDisplayCurrency() {
	const [currency, setCurrencyState] = useState<DisplayCurrencyCode>(
		DEFAULT_DISPLAY_CURRENCY
	);
	const [hydrated, setHydrated] = useState(false);

	useEffect(() => {
		const stored = readStoredDisplayCurrency();
		setCurrencyState(stored);
		setHydrated(true);

		const handleStorage = (e: StorageEvent) => {
			if (e.key === DISPLAY_CURRENCY_STORAGE_KEY && isDisplayCurrencyCode(e.newValue)) {
				setCurrencyState(e.newValue);
			}
		};

		const handleCustomEvent = (e: Event) => {
			const custom = e as CustomEvent<DisplayCurrencyCode>;
			if (isDisplayCurrencyCode(custom.detail)) {
				setCurrencyState(custom.detail);
			}
		};

		window.addEventListener("storage", handleStorage);
		window.addEventListener(DISPLAY_CURRENCY_CHANGE_EVENT, handleCustomEvent);
		return () => {
			window.removeEventListener("storage", handleStorage);
			window.removeEventListener(DISPLAY_CURRENCY_CHANGE_EVENT, handleCustomEvent);
		};
	}, []);

	const setCurrency = useCallback((next: DisplayCurrencyCode) => {
		setCurrencyState(next);
		writeStoredDisplayCurrency(next);
	}, []);

	return { currency, setCurrency, hydrated };
}
