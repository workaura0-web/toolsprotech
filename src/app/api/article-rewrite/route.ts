import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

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

function applyLexicon(sentence: string, map: Record<string, string>): string {
	let result = sentence;
	const entries = Object.entries(map).sort((a, b) => b[0].length - a[0].length);
	for (const [pattern, replacement] of entries) {
		const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		const regex = new RegExp(`\\b${escaped}\\b`, "gi");
		result = result.replace(regex, (matched) => matchCase(matched, replacement));
	}
	return result;
}

// Rule-based linguistic & structural paraphrasing fallback when GEMINI_API_KEY is not configured
function fallbackRewrite(text: string, mode: string): string {
	const sharedPhraseMap: Record<string, string> = {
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
	};

	const modeMaps: Record<string, Record<string, string>> = {
		standard: {
			"help": "assist",
			"helps": "assists",
			"helping": "assisting",
			"make": "create",
			"makes": "produces",
			"making": "creating",
			"use": "apply",
			"uses": "employs",
			"using": "leveraging",
			"show": "demonstrate",
			"shows": "illustrates",
			"start": "begin",
			"starts": "begins",
			"find": "locate",
			"get": "obtain",
			"give": "provide",
			"gives": "offers",
			"keep": "maintain",
			"need": "require",
			"needs": "requires",
			"want": "seek",
			"big": "significant",
			"small": "compact",
			"good": "effective",
			"better": "stronger",
			"best": "most effective",
			"bad": "poor",
			"fast": "quick",
			"quick": "rapid",
			"easy": "straightforward",
			"hard": "challenging",
			"important": "essential",
			"many": "multiple",
			"often": "frequently",
			"always": "consistently",
			"usually": "typically",
			"new": "modern",
			"build": "construct",
			"improve": "enhance",
			"improves": "enhances",
			"change": "adjust",
			"check": "verify",
			"write": "compose",
			"read": "review",
			"learn": "understand",
			"people": "individuals",
			"users": "visitors",
			"website": "platform",
			"websites": "platforms",
			"tool": "utility",
			"tools": "utilities",
			"article": "piece",
			"content": "material",
			"way": "approach",
			"problem": "issue",
			"solution": "remedy",
		},
		formal: {
			"don't": "do not",
			"can't": "cannot",
			"won't": "will not",
			"it's": "it is",
			"that's": "that is",
			"there's": "there is",
			"i'm": "I am",
			"you're": "you are",
			"we're": "we are",
			"they're": "they are",
			"get": "obtain",
			"make": "produce",
			"makes": "generates",
			"use": "utilize",
			"uses": "utilizes",
			"using": "employing",
			"help": "assist",
			"helps": "facilitates",
			"show": "demonstrate",
			"shows": "indicates",
			"find": "identify",
			"start": "commence",
			"end": "conclude",
			"big": "substantial",
			"small": "minimal",
			"good": "favorable",
			"better": "superior",
			"bad": "unfavorable",
			"fast": "expeditious",
			"slow": "gradual",
			"easy": "uncomplicated",
			"hard": "demanding",
			"important": "paramount",
			"many": "numerous",
			"often": "frequently",
			"think": "consider",
			"say": "state",
			"tell": "inform",
			"ask": "inquire",
			"fix": "rectify",
			"check": "examine",
			"need": "require",
			"give": "supply",
			"people": "individuals",
			"because": "since",
			"so": "therefore",
			"but": "however",
			"also": "furthermore",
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
			"subsequent to": "after",
			"prior to": "before",
			"substantial": "large",
			"numerous": "many",
			"individuals": "people",
			"purchase": "buy",
			"assist": "help",
			"obtain": "get",
			"require": "need",
			"modify": "change",
			"verify": "check",
			"implement": "apply",
			"comprehensive": "complete",
			"optimal": "best",
			"efficient": "fast",
			"straightforward": "simple",
			"generate": "create",
			"provide": "give",
			"ensure": "make sure",
			"however": "but",
			"therefore": "so",
		},
		creative: {
			"good": "compelling",
			"great": "remarkable",
			"big": "expansive",
			"small": "subtle",
			"fast": "swift",
			"slow": "unhurried",
			"make": "craft",
			"makes": "shapes",
			"build": "forge",
			"help": "empower",
			"helps": "empowers",
			"show": "reveal",
			"shows": "illuminates",
			"start": "launch",
			"find": "uncover",
			"get": "capture",
			"use": "harness",
			"uses": "harnesses",
			"important": "pivotal",
			"interesting": "captivating",
			"easy": "effortless",
			"hard": "intricate",
			"idea": "vision",
			"ideas": "concepts",
			"way": "path",
			"change": "transform",
			"improve": "elevate",
			"write": "pen",
			"story": "narrative",
			"people": "readers",
			"users": "creators",
			"often": "repeatedly",
		},
	};

	const creativeTransitions = [
		"Notably,",
		"In practice,",
		"Strikingly,",
		"From a broader angle,",
		"Significantly,",
	];

	const paragraphs = text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
	if (paragraphs.length === 0) return text;

	const rewrittenParagraphs = paragraphs.map((paragraph) => {
		const sentences = paragraph
			.split(/(?<=[.!?])\s+/)
			.map((s) => s.trim())
			.filter(Boolean);

		const activeMap = modeMaps[mode] || modeMaps.standard;

		const rewrittenSentences = sentences.map((sentence, idx) => {
			let s = applyLexicon(sentence, sharedPhraseMap);
			s = applyLexicon(s, activeMap);

			if (mode === "creative") {
				if (
					idx % 2 === 0 &&
					sentences.length > 1 &&
					!s.match(/^(However|Therefore|Moreover|In addition|Notably|Strikingly|In practice|Significantly)/i)
				) {
					const starter = creativeTransitions[idx % creativeTransitions.length];
					s = `${starter} ${s.charAt(0).toLowerCase() + s.slice(1)}`;
				}
			} else if (mode === "formal") {
				// Expand trailing ", but " clauses smoothly into "; however, "
				s = s.replace(/,\s+but\s+/gi, "; however, ");
			} else if (mode === "simple") {
				// Break long semicolon clauses into crisp separate sentences
				s = s.replace(/;\s+/g, ". ");
			}

			return s;
		});

		return rewrittenSentences.join(" ");
	});

	return rewrittenParagraphs.join("\n\n");
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const { text, mode = "standard" } = body;

		if (!text || typeof text !== "string" || !text.trim()) {
			return NextResponse.json(
				{ error: "Text content is required for rewriting." },
				{ status: 400 }
			);
		}

		if (text.length > 15000) {
			return NextResponse.json(
				{ error: "Content exceeds maximum length of 15,000 characters." },
				{ status: 400 }
			);
		}

		// Check for GEMINI_API_KEY
		const apiKey = process.env.GEMINI_API_KEY;

		if (apiKey) {
			try {
				const ai = new GoogleGenAI({
					apiKey,
					httpOptions: {
						headers: {
							"User-Agent": "aistudio-build",
						},
					},
				});

				const modeInstructions: Record<string, string> = {
					standard: "Paraphrase smoothly with natural vocabulary while keeping exact meaning intact.",
					creative: "Rewrite with engaging prose, vivid expression, and dynamic sentence flow.",
					formal: "Rewrite into professional, publication-ready academic or business prose.",
					simple: "Rewrite in clear, accessible plain language, eliminating jargon and complex sentence structures.",
				};

				const instruction = modeInstructions[mode] || modeInstructions.standard;

				const prompt = `You are a professional linguistic rewriter. Rewrite the following text according to this style: ${instruction}
Preserve the factual meaning, key entities, numbers, and intended message. Output ONLY the rewritten text without preambles or notes.

Text to rewrite:
${text}`;

				const timeoutMs = 6500;
				const controller = new AbortController();
				const timer = setTimeout(() => controller.abort(), timeoutMs);

				try {
					const response = await Promise.race([
						ai.models.generateContent({
							model: "gemini-4-hydrogen",
							contents: prompt,
							config: {
								thinkingConfig: {
									thinkingLevel: ThinkingLevel.LOW,
								},
								abortSignal: controller.signal,
							},
						}),
						new Promise<never>((_, reject) =>
							setTimeout(
								() => reject(new Error("AI rewrite timeout")),
								timeoutMs
							)
						),
					]);

					const rewritten = response.text?.trim();
					if (rewritten) {
						return NextResponse.json({
							rewrittenText: rewritten,
							mode,
							engine: "AI Neural Paraphraser",
							unchanged:
								rewritten.trim().toLowerCase() ===
								text.trim().toLowerCase(),
						});
					}
				} finally {
					clearTimeout(timer);
				}
			} catch (aiErr) {
				console.warn("Gemini rewriting failed, falling back to rule-based engine:", aiErr);
			}
		}

		// Fallback deterministic linguistic rewriter
		const rewritten = fallbackRewrite(text, mode);
		const unchanged = rewritten.trim().toLowerCase() === text.trim().toLowerCase();

		return NextResponse.json({
			rewrittenText: rewritten,
			mode,
			engine: "Linguistic Transformation Engine",
			unchanged,
		});
	} catch {
		return NextResponse.json(
			{ error: "Failed to rewrite article. Please try again." },
			{ status: 500 }
		);
	}
}
