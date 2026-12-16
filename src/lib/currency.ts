export type DisplayCurrencyCode = "USD" | "PKR" | "INR" | "EUR" | "GBP";

export interface DisplayCurrencyMeta {
	code: DisplayCurrencyCode;
	symbol: string;
	shortLabel: string;
	name: string;
	numberLocale: "en-US" | "en-IN";
	emiSliderMinLabel: string;
	emiSliderMaxLabel: string;
}

export const DEFAULT_DISPLAY_CURRENCY: DisplayCurrencyCode = "USD";
export const DISPLAY_CURRENCY_STORAGE_KEY = "toolsprotech_display_currency";
export const DISPLAY_CURRENCY_CHANGE_EVENT = "toolsprotech:display-currency-change";

export const DISPLAY_CURRENCIES: readonly DisplayCurrencyMeta[] = [
	{
		code: "USD",
		symbol: "$",
		shortLabel: "USD $",
		name: "US Dollar",
		numberLocale: "en-US",
		emiSliderMinLabel: "$100K",
		emiSliderMaxLabel: "$10M",
	},
	{
		code: "PKR",
		symbol: "Rs",
		shortLabel: "PKR Rs",
		name: "Pakistani Rupee",
		numberLocale: "en-IN",
		emiSliderMinLabel: "Rs 1L",
		emiSliderMaxLabel: "Rs 1Cr",
	},
	{
		code: "INR",
		symbol: "₹",
		shortLabel: "INR ₹",
		name: "Indian Rupee",
		numberLocale: "en-IN",
		emiSliderMinLabel: "₹1L",
		emiSliderMaxLabel: "₹1Cr",
	},
	{
		code: "EUR",
		symbol: "€",
		shortLabel: "EUR €",
		name: "Euro",
		numberLocale: "en-US",
		emiSliderMinLabel: "€100K",
		emiSliderMaxLabel: "€10M",
	},
	{
		code: "GBP",
		symbol: "£",
		shortLabel: "GBP £",
		name: "British Pound",
		numberLocale: "en-US",
		emiSliderMinLabel: "£100K",
		emiSliderMaxLabel: "£10M",
	},
] as const;

const DISPLAY_CURRENCY_MAP: Record<DisplayCurrencyCode, DisplayCurrencyMeta> = {
	USD: DISPLAY_CURRENCIES[0],
	PKR: DISPLAY_CURRENCIES[1],
	INR: DISPLAY_CURRENCIES[2],
	EUR: DISPLAY_CURRENCIES[3],
	GBP: DISPLAY_CURRENCIES[4],
};

export function isDisplayCurrencyCode(value: unknown): value is DisplayCurrencyCode {
	return typeof value === "string" && value in DISPLAY_CURRENCY_MAP;
}

export function normalizeDisplayCurrency(value: unknown): DisplayCurrencyCode {
	if (typeof value === "string") {
		const upper = value.trim().toUpperCase();
		if (isDisplayCurrencyCode(upper)) {
			return upper;
		}
	}
	return DEFAULT_DISPLAY_CURRENCY;
}

export function getDisplayCurrencyMeta(code: DisplayCurrencyCode): DisplayCurrencyMeta {
	return DISPLAY_CURRENCY_MAP[code] || DISPLAY_CURRENCY_MAP[DEFAULT_DISPLAY_CURRENCY];
}

export function formatCurrencyAmount(
	amount: number,
	code: DisplayCurrencyCode,
	options?: {
		minimumFractionDigits?: number;
		maximumFractionDigits?: number;
	}
): string {
	const meta = getDisplayCurrencyMeta(code);
	const safeAmount = Number.isFinite(amount) ? amount : 0;
	const minDigits = options?.minimumFractionDigits ?? 0;
	const maxDigits = Math.max(minDigits, options?.maximumFractionDigits ?? 0);

	const absFormatted = new Intl.NumberFormat(meta.numberLocale, {
		minimumFractionDigits: minDigits,
		maximumFractionDigits: maxDigits,
	}).format(Math.abs(safeAmount));

	const prefix = meta.code === "PKR" ? `${meta.symbol} ` : meta.symbol;
	return safeAmount < 0 ? `-${prefix}${absFormatted}` : `${prefix}${absFormatted}`;
}

export function formatConvertedCurrencyValue(
	value: number,
	currencyCode: string,
	symbol: string,
	decimals = 2
): string {
	const upper = currencyCode.toUpperCase();
	const locale = upper === "PKR" || upper === "INR" ? "en-IN" : "en-US";
	const safeVal = Number.isFinite(value) ? value : 0;
	const formattedNum = new Intl.NumberFormat(locale, {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals,
	}).format(Math.abs(safeVal));

	const needsSpace = symbol.length > 1 || symbol === "Rs";
	const prefix = needsSpace ? `${symbol} ` : symbol;
	return safeVal < 0 ? `-${prefix}${formattedNum}` : `${prefix}${formattedNum}`;
}
