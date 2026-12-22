import { SITE_AUTHOR, SITE_LAST_UPDATED } from "@/lib/constant";
import type { ToolEnrichment, ToolSEOData } from "./tools-data/types";
import { seoToolsData } from "./tools-data/seo";
import { calculatorToolsData } from "./tools-data/calculators";
import { textToolsData } from "./tools-data/text";
import { mediaToolsData } from "./tools-data/media";
import { devSecurityLegalToolsData } from "./tools-data/dev-security-legal";
import { seoSecurityEnrichment } from "./tools-enrichment/seo-security";
import { calculatorsEnrichment } from "./tools-enrichment/calculators";
import { textEnrichment } from "./tools-enrichment/text";
import { imagePdfEnrichment } from "./tools-enrichment/image-pdf";
import { devGeneratorEnrichment } from "./tools-enrichment/dev-generator";

export type {
	ToolSEOData,
	ToolWorkedExample,
	ToolScreenPreview,
	ToolImageAsset,
	ToolComparisonTable,
	ToolEdgeCase,
	ToolDeepSection,
	ToolRelatedGuide,
	ToolEnrichment,
} from "./tools-data/types";

const baseToolsData: Record<string, ToolSEOData> = {
	...seoToolsData,
	...calculatorToolsData,
	...textToolsData,
	...mediaToolsData,
	...devSecurityLegalToolsData,
};

const allEnrichments: Record<string, ToolEnrichment> = {
	...seoSecurityEnrichment,
	...calculatorsEnrichment,
	...textEnrichment,
	...imagePdfEnrichment,
	...devGeneratorEnrichment,
};

function mergeTool(base: ToolSEOData, enrichment?: ToolEnrichment): ToolSEOData {
	if (!enrichment) return base;
	return {
		...base,
		...enrichment,
		faqs: enrichment.faqs ?? base.faqs,
	};
}

export const toolsData: Record<string, ToolSEOData> = Object.fromEntries(
	Object.entries(baseToolsData).map(([slug, tool]) => [
		slug,
		mergeTool(tool, allEnrichments[slug]),
	])
);

export function getToolData(slug: string): ToolSEOData {
	if (toolsData[slug]) {
		return toolsData[slug];
	}

	const specialWords: Record<string, string> = {
		adsense: "AdSense",
		base64: "Base64",
		bmi: "BMI",
		emi: "EMI",
		gpa: "GPA",
		ip: "IP",
		jpg: "JPG",
		json: "JSON",
		pdf: "PDF",
		png: "PNG",
		qr: "QR",
		seo: "SEO",
		url: "URL",
		uuid: "UUID",
		whatsapp: "WhatsApp",
		wordpress: "WordPress",
	};

	const formattedTitle = slug
		.split("-")
		.map((w) => specialWords[w] ?? w.charAt(0).toUpperCase() + w.slice(1))
		.join(" ");

	return {
		slug,
		title: formattedTitle,
		metaTitle: `${formattedTitle} – Free Online Tool | ToolsProTech`,
		metaDescription: `Use the free ${formattedTitle.toLowerCase()} online at ToolsProTech with step-by-step instructions, worked examples, and practical FAQs.`,
		keywords: [formattedTitle.toLowerCase()],
		category: "Developer",
		quickDefinition: `The ${formattedTitle} utility helps you run everyday web, formatting, or calculation tasks directly from your browser without signing in.`,
		specificationSummary: `Inputs entered into ${formattedTitle} are processed locally or via the matching API route to return structured output:`,
		workedExample: {
			title: `Illustrative ${formattedTitle} workflow`,
			inputSummary: `Enter your input values into the ${formattedTitle} form fields above.`,
			outputSummary: `Inspect the formatted output card and copy or download the result.`,
			explanation: `Adjust options as needed and verify important outputs before publishing.`,
		},
		screenPreview: {
			caption: `Static interface preview — ${formattedTitle}`,
			headerTitle: formattedTitle,
			fields: [{ label: "Input Field", value: "Sample input value" }],
			actionLabel: "Run Tool",
			resultLabel: "Output preview",
			resultValue: "Formatted output appears below the controls",
		},
		keyFeatures: [
			"Free to use without account registration",
			"Responsive layout for desktop and mobile browsers",
			"Copy or download outputs directly",
		],
		howToSteps: [
			{ title: "Enter Your Input", text: `Provide your data inside the ${formattedTitle} editor.` },
			{ title: "Choose Options", text: "Set any available format or mode controls." },
			{ title: "Copy or Download Output", text: "Review the result and transfer it to your workflow." },
		],
		faqs: [
			{ question: `Is ${formattedTitle} free to use?`, answer: `Yes, ${formattedTitle} is available without registration or subscription charges.` },
			{ question: "Does this page work on phones and tablets?", answer: "Yes, controls scale cleanly across desktop, tablet, and mobile viewports." },
			{ question: "Where should I report a bug on this tool?", answer: "Use the Contact page to send reproducible details so the issue can be investigated." },
		],
		industryUseCases: [
			"Everyday web and document formatting workflows",
			"Student and academic exercises",
			"Developer and publisher quick checks",
		],
		editorialNote: `${formattedTitle} is maintained as part of the 50-tool directory on ToolsProTech.`,
		author: SITE_AUTHOR,
		lastUpdated: SITE_LAST_UPDATED,
		clientSide: true,
	};
}
