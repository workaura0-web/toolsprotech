export interface RgbColor {
	r: number;
	g: number;
	b: number;
}

export interface HslColor {
	h: number;
	s: number;
	l: number;
}

export function normalizeHexColor(hex: string): string {
	const cleaned = hex.trim().replace(/^#/, "");
	if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
		const expanded = cleaned
			.split("")
			.map((ch) => ch + ch)
			.join("");
		return `#${expanded.toUpperCase()}`;
	}
	if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
		return `#${cleaned.toUpperCase()}`;
	}
	return "#3B82F6";
}

export function hexToRgb(hex: string): RgbColor {
	const normalized = normalizeHexColor(hex);
	return {
		r: Number.parseInt(normalized.slice(1, 3), 16),
		g: Number.parseInt(normalized.slice(3, 5), 16),
		b: Number.parseInt(normalized.slice(5, 7), 16),
	};
}

export function hexToHslValues(hex: string): [number, number, number] {
	const { r: rRaw, g: gRaw, b: bRaw } = hexToRgb(hex);
	const r = rRaw / 255;
	const g = gRaw / 255;
	const b = bRaw / 255;

	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	let h = 0;
	let s = 0;
	const l = (max + min) / 2;

	if (max !== min) {
		const d = max - min;
		s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

		switch (max) {
			case r:
				h = (g - b) / d + (g < b ? 6 : 0);
				break;
			case g:
				h = (b - r) / d + 2;
				break;
			case b:
				h = (r - g) / d + 4;
				break;
		}
		h /= 6;
	}

	return [h * 360, s * 100, l * 100];
}

export function formatRgbString(hex: string): string {
	const { r, g, b } = hexToRgb(hex);
	return `rgb(${r}, ${g}, ${b})`;
}

export function formatHslString(hex: string): string {
	const [h, s, l] = hexToHslValues(hex);
	return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}

export interface WcagCompliance {
	ratio: number;
	ratioFormatted: string;
	normalAA: boolean;
	normalAAA: boolean;
	largeAA: boolean;
	largeAAA: boolean;
}

function srgbChannelToLinear(channel: number): number {
	const s = channel / 255;
	return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/**
 * WCAG 2.1 relative luminance for an sRGB hex color (0.0 black .. 1.0 white).
 */
export function getRelativeLuminance(hex: string): number {
	const { r, g, b } = hexToRgb(hex);
	const R = srgbChannelToLinear(r);
	const G = srgbChannelToLinear(g);
	const B = srgbChannelToLinear(b);
	return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/**
 * WCAG 2.1 contrast ratio between two hex colors (1.0 .. 21.0).
 */
export function getContrastRatio(hexA: string, hexB: string): number {
	const l1 = getRelativeLuminance(hexA);
	const l2 = getRelativeLuminance(hexB);
	const lighter = Math.max(l1, l2);
	const darker = Math.min(l1, l2);
	return (lighter + 0.05) / (darker + 0.05);
}

export function getWcagCompliance(ratio: number): WcagCompliance {
	return {
		ratio,
		ratioFormatted: `${ratio.toFixed(2)}:1`,
		normalAA: ratio >= 4.5,
		normalAAA: ratio >= 7.0,
		largeAA: ratio >= 3.0,
		largeAAA: ratio >= 4.5,
	};
}

export function isValidHexInput(hex: string): boolean {
	const cleaned = hex.trim().replace(/^#/, "");
	return /^[0-9a-fA-F]{3}$/.test(cleaned) || /^[0-9a-fA-F]{6}$/.test(cleaned);
}

