const STOP_WORDS = new Set([
	"a", "about", "above", "after", "again", "against", "all", "am", "an", "and",
	"any", "are", "as", "at", "be", "because", "been", "before", "being", "below",
	"between", "both", "but", "by", "can", "could", "did", "do", "does", "doing",
	"down", "during", "each", "few", "for", "from", "further", "had", "has", "have",
	"having", "he", "her", "here", "hers", "herself", "him", "himself", "his", "how",
	"i", "if", "in", "into", "is", "it", "its", "itself", "just", "me", "more",
	"most", "my", "myself", "no", "nor", "not", "now", "of", "off", "on", "once",
	"only", "or", "other", "our", "ours", "ourselves", "out", "over", "own", "same",
	"she", "should", "so", "some", "such", "than", "that", "the", "their", "theirs",
	"them", "themselves", "then", "there", "these", "they", "this", "those", "through",
	"to", "too", "under", "until", "up", "very", "was", "we", "were", "what",
	"when", "where", "which", "while", "who", "whom", "why", "will", "with", "would",
	"you", "your", "yours", "yourselves",
]);

export type KeywordDensityItem = {
	word: string;
	count: number;
	wordShareCount: number;
	density: string;
};

export type TargetKeywordAnalysis = {
	keyword: string;
	count: number;
	wordShareCount: number;
	denominator: number;
	isPhrase: boolean;
	phraseLength: number;
	density: string;
	recommendation: { text: string; color: string };
};

export type KeywordDensityReport = {
	totalWords: number;
	totalBigrams: number;
	totalTrigrams: number;
	uniqueWords: number;
	keywordDensities: KeywordDensityItem[];
	twoWordPhrases: KeywordDensityItem[];
	threeWordPhrases: KeywordDensityItem[];
	targetAnalysis: TargetKeywordAnalysis | null;
	readingTimeLabel: string;
};

export function getKeywordRecommendation(density: number): { text: string; color: string } {
	if (density === 0) return { text: "Keyword not found", color: "text-red-600" };
	if (density < 1) return { text: "Too low - consider adding more", color: "text-yellow-600" };
	if (density <= 3) return { text: "Good density range", color: "text-green-600" };
	if (density <= 5) return { text: "Slightly high - consider reducing", color: "text-yellow-600" };
	return { text: "Too high - reduce keyword usage", color: "text-red-600" };
}

export function analyzeKeywordDensityText(
	sourceText: string,
	target: string,
	filterStopWords: boolean
): KeywordDensityReport | null {
	if (!sourceText.trim()) return null;

	const allWords = sourceText.toLowerCase().match(/\b[a-z0-9']+\b/g) || [];
	const totalWords = allWords.length;
	if (totalWords === 0) return null;

	const totalBigrams = Math.max(0, totalWords - 1);
	const totalTrigrams = Math.max(0, totalWords - 2);

	const filteredWords = filterStopWords
		? allWords.filter((w) => !STOP_WORDS.has(w) && w.length > 1)
		: allWords;

	const wordCount: Record<string, number> = {};
	for (const word of filteredWords) {
		wordCount[word] = (wordCount[word] || 0) + 1;
	}

	const keywordDensities: KeywordDensityItem[] = Object.entries(wordCount)
		.sort(([, a], [, b]) => b - a)
		.slice(0, 20)
		.map(([word, count]) => ({
			word,
			count,
			wordShareCount: count,
			density: ((count / totalWords) * 100).toFixed(2),
		}));

	const twoWordMap: Record<string, number> = {};
	const twoWordRawMap: Record<string, number> = {};
	for (let i = 0; i < allWords.length - 1; i++) {
		const w1 = allWords[i];
		const w2 = allWords[i + 1];
		const phrase = `${w1} ${w2}`;
		twoWordRawMap[phrase] = (twoWordRawMap[phrase] || 0) + 1;
		if (filterStopWords && STOP_WORDS.has(w1) && STOP_WORDS.has(w2)) continue;
		twoWordMap[phrase] = (twoWordMap[phrase] || 0) + 1;
	}
	const twoWordEntries = Object.entries(twoWordMap);
	const repeatedTwoWord = twoWordEntries.filter(([, count]) => count > 1);
	const chosenTwoWord =
		repeatedTwoWord.length > 0
			? repeatedTwoWord
			: twoWordEntries.length > 0
			? twoWordEntries
			: Object.entries(twoWordRawMap);

	const twoWordPhrases: KeywordDensityItem[] =
		totalBigrams > 0
			? chosenTwoWord
					.sort(([, a], [, b]) => b - a)
					.slice(0, 10)
					.map(([word, count]) => ({
						word,
						count,
						wordShareCount: Math.min(totalWords, count * 2),
						density: ((count / totalBigrams) * 100).toFixed(2),
					}))
			: [];

	const threeWordMap: Record<string, number> = {};
	const threeWordRawMap: Record<string, number> = {};
	for (let i = 0; i < allWords.length - 2; i++) {
		const w1 = allWords[i];
		const w2 = allWords[i + 1];
		const w3 = allWords[i + 2];
		const phrase = `${w1} ${w2} ${w3}`;
		threeWordRawMap[phrase] = (threeWordRawMap[phrase] || 0) + 1;
		if (
			filterStopWords &&
			STOP_WORDS.has(w1) &&
			STOP_WORDS.has(w2) &&
			STOP_WORDS.has(w3)
		) {
			continue;
		}
		threeWordMap[phrase] = (threeWordMap[phrase] || 0) + 1;
	}
	const threeWordEntries = Object.entries(threeWordMap);
	const chosenThreeWord =
		threeWordEntries.length > 0 ? threeWordEntries : Object.entries(threeWordRawMap);

	// Always return 3-word n-grams when totalWords >= 3 (even if every trigram appears once)
	const threeWordPhrases: KeywordDensityItem[] =
		totalTrigrams > 0
			? chosenThreeWord
					.sort(([, a], [, b]) => b - a)
					.slice(0, 10)
					.map(([word, count]) => ({
						word,
						count,
						wordShareCount: Math.min(totalWords, count * 3),
						density: ((count / totalTrigrams) * 100).toFixed(2),
					}))
			: [];

	let targetAnalysis: TargetKeywordAnalysis | null = null;
	if (target.trim()) {
		const targetWords = target.toLowerCase().match(/\b[a-z0-9']+\b/g) || [];
		const phraseLength = Math.max(1, targetWords.length);
		const isPhrase = phraseLength > 1;
		const denominator = Math.max(1, allWords.length - phraseLength + 1);
		let targetCount = 0;
		if (phraseLength === 1 && targetWords.length === 1) {
			targetCount = allWords.filter((w) => w === targetWords[0]).length;
		} else if (isPhrase && allWords.length >= phraseLength) {
			for (let i = 0; i <= allWords.length - phraseLength; i++) {
				if (targetWords.every((tw, offset) => allWords[i + offset] === tw)) {
					targetCount++;
				}
			}
		}

		const wordShareCount = Math.min(totalWords, targetCount * phraseLength);
		const targetDensity = ((targetCount / denominator) * 100).toFixed(2);

		targetAnalysis = {
			keyword: target.trim(),
			count: targetCount,
			wordShareCount,
			denominator,
			isPhrase,
			phraseLength,
			density: targetDensity,
			recommendation: getKeywordRecommendation(Number.parseFloat(targetDensity)),
		};
	}

	const readingTimeLabel =
		totalWords < 200
			? `< 1 min (~${Math.max(1, Math.round((totalWords / 200) * 60))} sec)`
			: `${Math.ceil(totalWords / 200)}m`;

	return {
		totalWords,
		totalBigrams,
		totalTrigrams,
		uniqueWords: new Set(allWords).size,
		keywordDensities,
		twoWordPhrases,
		threeWordPhrases,
		targetAnalysis,
		readingTimeLabel,
	};
}
