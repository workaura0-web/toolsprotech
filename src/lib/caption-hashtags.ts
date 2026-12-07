import { generateTopicalHashtags } from "./hashtag-generator";

const TONE_DEFAULT_TAGS: Record<string, string[]> = {
	motivational: ["#motivation", "#mindset", "#goals", "#progress", "#dailyfocus", "#growth"],
	funny: ["#humor", "#relatable", "#comedy", "#mood", "#funnymoments", "#laugh"],
	professional: ["#career", "#business", "#leadership", "#networking", "#strategy", "#productivity"],
	lifestyle: ["#lifestyle", "#mindfulness", "#wellness", "#simpleliving", "#balance", "#dailyhabit"],
	travel: ["#travel", "#wanderlust", "#adventure", "#explore", "#roadtrip", "#journey"],
	food: ["#foodie", "#homecooking", "#delicious", "#recipes", "#freshfood", "#kitchen"],
};

const TONE_TO_CATEGORY: Record<string, string> = {
	motivational: "lifestyle",
	funny: "general",
	professional: "business",
	lifestyle: "lifestyle",
	travel: "travel",
	food: "food",
};

const CURATED_CAPTION_TOPICS: Array<{ keywords: string[]; tags: string[] }> = [
	{
		keywords: ["remote", "wfh", "telecommute", "coworking", "async", "freelance"],
		tags: ["workfromhome", "remoteworklife", "digitalnomad", "productivity", "asyncwork"],
	},
	{
		keywords: ["work", "office", "career", "desk", "meeting", "focus"],
		tags: ["worklife", "productivity", "deepwork", "career", "workplace"],
	},
	{
		keywords: ["coffee", "espresso", "latte", "cafe", "tea", "matcha"],
		tags: ["coffeetime", "coffeelovers", "morningcoffee", "caffeine", "barista"],
	},
	{
		keywords: ["workout", "fitness", "gym", "run", "running", "yoga"],
		tags: ["fitness", "workout", "healthyliving", "training", "strengthtraining"],
	},
	{
		keywords: ["sunset", "sunrise", "beach", "mountain", "nature", "hiking"],
		tags: ["goldenhour", "naturephotography", "outdoors", "scenic", "skyview"],
	},
];

export function generateCaptionHashtags(topic: string, tone: string): string[] {
	const cleaned = topic.trim().toLowerCase().replace(/[^a-z0-9\s]/g, "");
	const words = cleaned.split(/\s+/).filter(Boolean);
	if (words.length === 0) {
		return TONE_DEFAULT_TAGS[tone] || TONE_DEFAULT_TAGS.motivational;
	}

	const combined = words.join("");
	const result: string[] = [];
	const seen = new Set<string>();

	const pushTag = (raw: string) => {
		const normalized = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
		if (!normalized) return;
		const tag = `#${normalized}`;
		if (!seen.has(tag)) {
			seen.add(tag);
			result.push(tag);
		}
	};

	pushTag(combined);
	if (words.length > 1) {
		for (const word of words) {
			if (word.length >= 3) pushTag(word);
		}
	}

	for (const cluster of CURATED_CAPTION_TOPICS) {
		if (cluster.keywords.some((kw) => combined.includes(kw) || words.includes(kw))) {
			for (const tag of cluster.tags) {
				pushTag(tag);
			}
		}
	}

	const category = TONE_TO_CATEGORY[tone] || "general";
	const topical = generateTopicalHashtags(topic, category, "instagram");
	for (const tag of [
		...topical.highReach,
		...topical.mediumNiche,
		...topical.lowCompetition,
	]) {
		pushTag(tag);
	}

	return result.slice(0, 6);
}
