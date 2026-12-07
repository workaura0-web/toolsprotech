function matchCase(original: string, replacement: string): string {
	if (!original) return replacement;
	if (original === original.toUpperCase() && original.length > 1) {
		return replacement.toUpperCase();
	}
	if (original[0] === original[0].toUpperCase()) {
		return replacement.charAt(0).toUpperCase() + replacement.slice(1);
	}
	return replacement;
}

function applySinglePassMap(sentence: string, map: Record<string, string>): string {
	const entries = Object.entries(map).sort((a, b) => b[0].length - a[0].length);
	if (entries.length === 0) return sentence;

	const lookup = new Map<string, string>();
	const patterns: string[] = [];
	for (const [pattern, replacement] of entries) {
		lookup.set(pattern.toLowerCase(), replacement);
		patterns.push(pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
	}

	const combined = new RegExp(`\\b(?:${patterns.join("|")})\\b`, "gi");
	return sentence.replace(combined, (matched) => {
		const replacement = lookup.get(matched.toLowerCase());
		return replacement ? matchCase(matched, replacement) : matched;
	});
}

// Grammatically safe phrase-first linguistic paraphrasing fallback (used when GEMINI_API_KEY is absent or times out)
export function fallbackRewrite(text: string, mode: string = "standard"): string {
	const modePhraseMaps: Record<string, Record<string, string>> = {
		standard: {
			"fast websites": "websites that load quickly",
			"fast website": "a website that loads quickly",
			"slow websites": "websites that take too long to load",
			"keep visitors engaged": "hold visitors' attention",
			"keep users engaged": "hold users' attention",
			"keep readers engaged": "hold readers' attention",
			"help lower": "help reduce",
			"helps lower": "helps reduce",
			"help reduce": "help lower",
			"helps reduce": "helps lower",
			"help improve": "help strengthen",
			"helps improve": "helps strengthen",
			"help build": "help establish",
			"help prevent": "help avoid",
			"make it easy to": "make it straightforward to",
			"easy to use": "straightforward to navigate",
			"save time": "cut down on manual work",
			"play a key role": "serve an important function",
			"play an important role": "serve an important function",
			"in order to": "to",
			"due to the fact that": "because",
			"on the other hand": "conversely",
			"as a result": "consequently",
			"for example": "for instance",
			"in addition": "moreover",
			"a lot of": "many",
			"lots of": "numerous",
			"at the present time": "currently",
			"in the event that": "if",
			"make sure": "ensure",
			"find out": "discover",
			"look at": "examine",
			"work on": "develop",
		},
		formal: {
			"fast websites": "high-speed websites",
			"fast website": "a high-speed website",
			"keep visitors engaged": "sustain visitor engagement",
			"keep users engaged": "sustain user engagement",
			"keep readers engaged": "sustain reader engagement",
			"help lower": "help minimize",
			"helps lower": "helps minimize",
			"help reduce": "help minimize",
			"help improve": "help enhance",
			"easy to use": "intuitive to operate",
			"in order to": "to",
			"due to the fact that": "because",
			"on the other hand": "conversely",
			"as a result": "consequently",
			"for example": "for instance",
			"in addition": "furthermore",
			"a lot of": "numerous",
			"lots of": "numerous",
			"at the present time": "presently",
			"in the event that": "if",
			"make sure": "ensure",
			"find out": "ascertain",
			"look at": "evaluate",
			"work on": "refine",
			"don't": "do not",
			"can't": "cannot",
			"won't": "will not",
			"it's": "it is",
			"that's": "that is",
			"there's": "there is",
		},
		simple: {
			"fast websites": "quick-loading sites",
			"fast website": "a quick-loading site",
			"keep visitors engaged": "keep readers interested",
			"keep users engaged": "keep people interested",
			"keep readers engaged": "keep readers interested",
			"help lower": "help cut",
			"helps lower": "helps cut",
			"help reduce": "help cut",
			"subsequent to": "after",
			"prior to": "before",
			"in order to": "to",
			"due to the fact that": "because",
			"as a result": "so",
			"for example": "like",
			"in addition": "also",
			"at the present time": "now",
			"in the event that": "if",
		},
		creative: {
			"fast websites": "snappy, responsive sites",
			"fast website": "a snappy, responsive site",
			"keep visitors engaged": "hold readers' attention",
			"keep users engaged": "capture users' focus",
			"keep readers engaged": "draw readers in",
			"help lower": "help bring down",
			"helps lower": "helps bring down",
			"help reduce": "help trim",
			"in order to": "to",
			"due to the fact that": "because",
			"on the other hand": "by contrast",
			"as a result": "in turn",
			"for example": "for instance",
			"in addition": "beyond that",
			"make sure": "ensure",
			"find out": "uncover",
		},
	};

	const modeWordMaps: Record<string, Record<string, string>> = {
		standard: {
			"demonstrates": "illustrates",
			"shows": "illustrates",
			"starts": "begins",
			"need": "require",
			"needs": "requires",
			"important": "essential",
			"often": "frequently",
			"always": "consistently",
			"usually": "typically",
			"improve": "enhance",
			"improves": "enhances",
			"check": "verify",
			"learn": "understand",
			"content": "material",
			"problem": "issue",
			"solution": "remedy",
			"useful": "practical",
			"effective": "reliable",
			"significant": "notable",
		},
		formal: {
			"shows": "indicates",
			"starts": "commences",
			"need": "require",
			"needs": "requires",
			"important": "essential",
			"many": "numerous",
			"often": "frequently",
			"usually": "typically",
			"check": "examine",
			"fix": "resolve",
			"people": "individuals",
			"because": "since",
			"but": "however",
			"also": "moreover",
			"useful": "valuable",
			"good": "effective",
			"big": "substantial",
			"small": "modest",
		},
		simple: {
			"utilize": "use",
			"utilizes": "uses",
			"demonstrate": "show",
			"demonstrates": "shows",
			"facilitate": "help",
			"commence": "start",
			"terminate": "end",
			"consequently": "so",
			"furthermore": "also",
			"moreover": "also",
			"nevertheless": "still",
			"approximately": "about",
			"substantial": "large",
			"numerous": "many",
			"individuals": "people",
			"purchase": "buy",
			"obtain": "get",
			"require": "need",
			"modify": "change",
			"verify": "check",
			"implement": "use",
			"comprehensive": "complete",
			"optimal": "best",
			"straightforward": "simple",
			"generate": "create",
			"provide": "give",
			"ensure": "make sure",
			"however": "but",
			"therefore": "so",
		},
		creative: {
			"great": "remarkable",
			"good": "compelling",
			"big": "expansive",
			"small": "focused",
			"slow": "sluggish",
			"shows": "highlights",
			"important": "vital",
			"interesting": "engaging",
			"easy": "effortless",
			"hard": "demanding",
			"ideas": "concepts",
			"improve": "elevate",
			"story": "narrative",
			"often": "regularly",
		},
	};

	const creativeTransitions = [
		"In practice,",
		"Notably,",
		"Significantly,",
	];

	const paragraphs = text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
	if (paragraphs.length === 0) return text;

	const activePhrases = modePhraseMaps[mode] || modePhraseMaps.standard;
	const activeWords = modeWordMaps[mode] || modeWordMaps.standard;
	const combinedMap = { ...activeWords, ...activePhrases };

	const rewrittenParagraphs = paragraphs.map((paragraph) => {
		const sentences = paragraph
			.split(/(?<=[.!?])\s+/)
			.map((s) => s.trim())
			.filter(Boolean);

		const rewrittenSentences = sentences.map((sentence, idx) => {
			let s = applySinglePassMap(sentence, combinedMap);

			if (mode === "creative") {
				if (
					idx % 2 === 1 &&
					sentences.length > 1 &&
					!s.match(/^(However|Therefore|Moreover|In addition|Notably|Strikingly|In practice|Significantly)/i)
				) {
					const starter = creativeTransitions[idx % creativeTransitions.length];
					s = `${starter} ${s.charAt(0).toLowerCase() + s.slice(1)}`;
				}
			} else if (mode === "formal") {
				s = s.replace(/,\s+but\s+/gi, "; however, ");
			} else if (mode === "simple") {
				s = s.replace(/;\s+/g, ". ");
			}

			return s;
		});

		return rewrittenSentences.join(" ");
	});

	return rewrittenParagraphs.join("\n\n");
}
