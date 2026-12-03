export type UsernameStyle = "adjective-noun" | "noun-adjective" | "mixed" | "random";

export interface UsernameOptions {
	baseName?: string;
	style?: UsernameStyle;
	includeNumbers?: boolean;
	includeSymbols?: boolean;
	count?: number;
}

const ADJECTIVES = [
	"Amazing", "Brilliant", "Creative", "Dynamic", "Epic", "Fantastic",
	"Cosmic", "Stellar", "Swift", "Bold", "Clever", "Daring",
	"Elite", "Fierce", "Golden", "Heroic", "Intense", "Mighty",
	"Noble", "Omega", "Prime", "Quantum", "Rapid", "Silent",
	"Pixel", "Cyber", "Lunar", "Solar", "Hyper", "Neon",
];

const NOUNS = [
	"Tiger", "Eagle", "Dragon", "Griffin", "Wolf", "Lion",
	"Falcon", "Panther", "Viper", "Thunder", "Storm", "Blaze",
	"Frost", "Shadow", "Warrior", "Knight", "Hunter", "Ranger",
	"Scout", "Pilot", "Coder", "Legend", "Hero", "Pulse",
	"Craft", "Forge", "Spark", "Byte", "Core", "Nova",
];

const SUFFIXES = [
	"Pulse", "Craft", "Forge", "Spark", "Byte", "Core",
	"Vibe", "Wave", "Flux", "Echo", "Drift", "Zone",
	"Hub", "Lab", "Quest", "Peak", "Works", "Studio",
];

const SEPARATORS = ["_", "-", "."];

function capitalizeBase(raw: string): string {
	const cleaned = raw.trim().replace(/[^a-zA-Z0-9]+/g, "");
	if (!cleaned) return "";
	return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function pick<T>(list: readonly T[]): T {
	return list[Math.floor(Math.random() * list.length)];
}

export function generateCreativeUsernames(options: UsernameOptions = {}): string[] {
	const {
		baseName = "",
		style = "random",
		includeNumbers = true,
		includeSymbols = false,
		count = 12,
	} = options;

	const cleanBase = capitalizeBase(baseName);
	const usernames: string[] = [];
	const seen = new Set<string>();
	let attempts = 0;
	const maxAttempts = count * 20;

	while (usernames.length < count && attempts < maxAttempts) {
		attempts++;
		const sep = includeSymbols ? pick(SEPARATORS) : "";
		let handle = "";

		if (cleanBase) {
			const adj = pick(ADJECTIVES.filter((w) => w.toLowerCase() !== cleanBase.toLowerCase()));
			const suffix = pick(SUFFIXES.filter((w) => w.toLowerCase() !== cleanBase.toLowerCase()));
			const noun = pick(NOUNS.filter((w) => w.toLowerCase() !== cleanBase.toLowerCase()));

			const patternIndex = usernames.length % 4;
			if (style === "adjective-noun") {
				handle =
					patternIndex % 2 === 0
						? `${cleanBase}${sep}${suffix}`
						: `${adj}${sep}${cleanBase}`;
			} else if (style === "noun-adjective") {
				handle =
					patternIndex % 2 === 0
						? `${cleanBase}${sep}${adj}`
						: `${noun}${sep}${cleanBase}`;
			} else {
				switch (patternIndex) {
					case 0:
						handle = `${cleanBase}${sep}${suffix}`;
						break;
					case 1:
						handle = `${adj}${sep}${cleanBase}`;
						break;
					case 2:
						handle = `${cleanBase}${sep}${noun}`;
						break;
					default:
						handle = `${pick(ADJECTIVES)}${sep}${cleanBase}${sep}${pick(SUFFIXES)}`;
						break;
				}
			}
		} else {
			const adj = pick(ADJECTIVES);
			const noun = pick(NOUNS);
			switch (style) {
				case "adjective-noun":
					handle = `${adj}${sep}${noun}`;
					break;
				case "noun-adjective":
					handle = `${noun}${sep}${adj}`;
					break;
				case "mixed":
					handle = Math.random() > 0.5 ? `${adj}${sep}${noun}` : `${noun}${sep}${adj}`;
					break;
				default:
					handle =
						usernames.length % 2 === 0
							? `${adj}${sep}${noun}`
							: `${adj}${sep}${pick(SUFFIXES)}`;
					break;
			}
		}

		if (includeNumbers) {
			const num = Math.floor(Math.random() * 90) + 10;
			const digits = Math.random() > 0.35 ? num : Math.floor(Math.random() * 900) + 100;
			handle = `${handle}${includeSymbols && Math.random() > 0.5 ? sep : ""}${digits}`;
		}

		if (!seen.has(handle.toLowerCase())) {
			seen.add(handle.toLowerCase());
			usernames.push(handle);
		}
	}

	return usernames;
}
