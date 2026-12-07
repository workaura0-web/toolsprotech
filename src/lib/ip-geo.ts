const CONTINENT_CODE_MAP: Record<string, string> = {
	AF: "Africa",
	AN: "Antarctica",
	AS: "Asia",
	EU: "Europe",
	NA: "North America",
	OC: "Oceania",
	SA: "South America",
};

const COUNTRY_TO_CONTINENT: Record<string, string> = {
	// North America
	US: "North America",
	CA: "North America",
	MX: "North America",
	CR: "North America",
	PA: "North America",
	JM: "North America",
	DO: "North America",
	PR: "North America",
	// South America
	BR: "South America",
	AR: "South America",
	CL: "South America",
	CO: "South America",
	PE: "South America",
	VE: "South America",
	EC: "South America",
	UY: "South America",
	// Europe
	GB: "Europe",
	UK: "Europe",
	DE: "Europe",
	FR: "Europe",
	ES: "Europe",
	IT: "Europe",
	NL: "Europe",
	SE: "Europe",
	NO: "Europe",
	DK: "Europe",
	FI: "Europe",
	PL: "Europe",
	CH: "Europe",
	AT: "Europe",
	BE: "Europe",
	IE: "Europe",
	PT: "Europe",
	CZ: "Europe",
	RO: "Europe",
	UA: "Europe",
	// Asia
	IN: "Asia",
	PK: "Asia",
	BD: "Asia",
	JP: "Asia",
	CN: "Asia",
	KR: "Asia",
	SG: "Asia",
	MY: "Asia",
	ID: "Asia",
	TH: "Asia",
	VN: "Asia",
	PH: "Asia",
	AE: "Asia",
	SA: "Asia",
	TR: "Asia",
	IL: "Asia",
	TW: "Asia",
	HK: "Asia",
	// Oceania
	AU: "Oceania",
	NZ: "Oceania",
	FJ: "Oceania",
	// Africa
	ZA: "Africa",
	NG: "Africa",
	EG: "Africa",
	KE: "Africa",
	MA: "Africa",
	GH: "Africa",
	ET: "Africa",
};

export function resolveContinentName(
	rawContinent?: string | null,
	countryCode?: string | null
): string {
	const cleaned = (rawContinent || "").trim();
	if (cleaned) {
		const upper = cleaned.toUpperCase();
		if (CONTINENT_CODE_MAP[upper]) {
			return CONTINENT_CODE_MAP[upper];
		}
		if (upper !== "GLOBAL" && upper !== "UNKNOWN" && upper !== "UN") {
			return cleaned;
		}
	}

	const cc = (countryCode || "").trim().toUpperCase();
	if (cc && COUNTRY_TO_CONTINENT[cc]) {
		return COUNTRY_TO_CONTINENT[cc];
	}

	return "Unknown";
}
