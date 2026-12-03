export function calculateDomainAge(
	registrationDate: string,
	referenceDate: Date = new Date()
): string {
	const reg = new Date(registrationDate);
	if (Number.isNaN(reg.getTime())) {
		return "Unavailable";
	}

	const now = referenceDate.getTime() >= reg.getTime() ? referenceDate : reg;

	let years = now.getUTCFullYear() - reg.getUTCFullYear();
	let months = now.getUTCMonth() - reg.getUTCMonth();
	let days = now.getUTCDate() - reg.getUTCDate();

	if (days < 0) {
		months -= 1;
		const daysInPreviousMonth = new Date(
			Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0)
		).getUTCDate();
		days += daysInPreviousMonth;
	}

	if (months < 0) {
		years -= 1;
		months += 12;
	}

	if (years > 0) {
		return `${years} year${years === 1 ? "" : "s"}, ${months} month${months === 1 ? "" : "s"}`;
	}

	if (months > 0) {
		return `${months} month${months === 1 ? "" : "s"}, ${days} day${days === 1 ? "" : "s"}`;
	}

	return `${days} day${days === 1 ? "" : "s"}`;
}
