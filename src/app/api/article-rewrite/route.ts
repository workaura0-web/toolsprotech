import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { fallbackRewrite } from "@/lib/article-rewriter";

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
					standard: "Paraphrase smoothly with natural English grammar while keeping exact meaning intact.",
					creative: "Rewrite with engaging, idiomatic prose and dynamic sentence flow.",
					formal: "Rewrite into crisp, professional, publication-ready business or academic prose.",
					simple: "Rewrite in clear, plain everyday English, avoiding awkward synonyms or jargon.",
				};

				const instruction = modeInstructions[mode] || modeInstructions.standard;

				const prompt = `You are a professional editor. Rewrite the following text according to this style: ${instruction}
Preserve the factual meaning, entities, numbers, and natural English grammar. Output ONLY the rewritten text without preambles or notes.

Text to rewrite:
${text}`;

				const timeoutMs = 4000;
				const controller = new AbortController();
				const timer = setTimeout(() => controller.abort(), timeoutMs);

				try {
					const response = await Promise.race([
						ai.models.generateContent({
							model: "gemini-4-hydrogen",
							contents: prompt,
							config: {
								thinkingConfig: {
									thinkingLevel: ThinkingLevel.MINIMAL,
								},
								maxOutputTokens: 2048,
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
