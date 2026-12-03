const STOP_WORDS = new Set([
	"a",
	"an",
	"and",
	"are",
	"as",
	"at",
	"be",
	"by",
	"for",
	"from",
	"in",
	"is",
	"it",
	"of",
	"on",
	"or",
	"that",
	"the",
	"this",
	"to",
	"with",
]);

export interface SlugOptions {
	separator?: "-" | "_";
	lowercase?: boolean;
	removeStopWords?: boolean;
	keepNumbers?: boolean;
	maxLength?: number;
}

export function generateSlug(input: string, options: SlugOptions = {}): string {
	const {
		separator = "-",
		lowercase = true,
		removeStopWords = false,
		keepNumbers = true,
		maxLength = 0,
	} = options;

	if (!input.trim()) return "";

	let normalized = input
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "");

	if (lowercase) {
		normalized = normalized.toLowerCase();
	}

	const allowedPattern = keepNumbers ? /[^a-zA-Z0-9\s_-]+/g : /[^a-zA-Z\s_-]+/g;
	normalized = normalized.replace(allowedPattern, " ");

	let tokens = normalized
		.split(/[\s_-]+/)
		.map((t) => t.trim())
		.filter(Boolean);

	if (removeStopWords) {
		tokens = tokens.filter((token) => !STOP_WORDS.has(token.toLowerCase()));
	}

	let slug = tokens.join(separator);

	if (maxLength > 0 && slug.length > maxLength) {
		slug = slug.slice(0, maxLength);
		const trimmed = slug.replace(new RegExp(`\\${separator}+$`), "");
		slug = trimmed;
	}

	return slug;
}
