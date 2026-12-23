export function computePercentOf(percentStr: string, numberStr: string): string {
	const percent = Number.parseFloat(percentStr);
	const number = Number.parseFloat(numberStr);
	if (Number.isNaN(percent) || Number.isNaN(number)) return "";
	return ((percent / 100) * number).toFixed(2);
}

export function computeWhatPercent(partStr: string, wholeStr: string): string {
	const part = Number.parseFloat(partStr);
	const whole = Number.parseFloat(wholeStr);
	if (Number.isNaN(part) || Number.isNaN(whole) || whole === 0) return "";
	return ((part / whole) * 100).toFixed(2);
}

export function computePercentChange(originalStr: string, newStr: string): string {
	const original = Number.parseFloat(originalStr);
	const newValue = Number.parseFloat(newStr);
	if (Number.isNaN(original) || Number.isNaN(newValue) || original === 0) return "";
	return (((newValue - original) / original) * 100).toFixed(2);
}

/**
 * Symmetric percentage difference: |A - B| / ((A + B) / 2) * 100.
 * Returns "" when either input is invalid or their average is 0.
 */
export function computePercentDifference(valueAStr: string, valueBStr: string): string {
	const a = Number.parseFloat(valueAStr);
	const b = Number.parseFloat(valueBStr);
	if (Number.isNaN(a) || Number.isNaN(b)) return "";
	const average = (a + b) / 2;
	if (average === 0) return "";
	return (Math.abs(a - b) / Math.abs(average) * 100).toFixed(2);
}
