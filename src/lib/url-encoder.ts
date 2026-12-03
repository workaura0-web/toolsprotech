export type UrlEncodeScope = "component" | "uri";

export interface UrlTransformResult {
	output: string;
	error?: string;
}

export function transformUrlText(
	input: string,
	mode: "encode" | "decode",
	scope: UrlEncodeScope = "component",
	plusForSpaces = false
): UrlTransformResult {
	if (!input) {
		return { output: "" };
	}

	try {
		if (mode === "encode") {
			let encoded =
				scope === "uri" ? encodeURI(input) : encodeURIComponent(input);
			if (plusForSpaces && scope === "component") {
				encoded = encoded.replace(/%20/g, "+");
			}
			return { output: encoded };
		}

		const normalized = plusForSpaces ? input.replace(/\+/g, " ") : input;
		const decoded =
			scope === "uri"
				? decodeURI(normalized)
				: decodeURIComponent(normalized);
		return { output: decoded };
	} catch {
		return {
			output: "",
			error: "Invalid percent-encoded URL sequence. Check any incomplete '%' escapes.",
		};
	}
}
