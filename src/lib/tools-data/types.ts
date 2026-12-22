export interface ToolWorkedExample {
	title: string;
	inputSummary: string;
	outputSummary: string;
	explanation: string;
}

export interface ToolScreenPreview {
	caption: string;
	headerTitle: string;
	fields: Array<{ label: string; value: string }>;
	actionLabel: string;
	resultLabel: string;
	resultValue: string;
}

export interface ToolImageAsset {
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface ToolComparisonTable {
	caption: string;
	headers: string[];
	rows: string[][];
}

export interface ToolEdgeCase {
	title: string;
	detail: string;
}

export interface ToolDeepSection {
	heading: string;
	paragraphs: string[];
}

export interface ToolRelatedGuide {
	title: string;
	slug: string;
}

export interface ToolSEOData {
	slug: string;
	title: string;
	metaTitle: string;
	metaDescription: string;
	keywords: string[];
	category: "SEO" | "Calculator" | "Text" | "Image" | "PDF" | "Security" | "Developer" | "Generator";
	quickDefinition: string;
	directAnswer?: string;
	specificationSummary: string;
	syntaxOrFormula?: string;
	formulaTitle?: string;
	workedExample: ToolWorkedExample;
	screenPreview: ToolScreenPreview;
	keyFeatures: string[];
	howToSteps: { title: string; text: string }[];
	faqs: { question: string; answer: string }[];
	industryUseCases: string[];
	editorialNote: string;
	author: string;
	lastUpdated: string;
	clientSide: boolean;
	image?: ToolImageAsset;
	edgeCases?: ToolEdgeCase[];
	comparisonTable?: ToolComparisonTable;
	deepSections?: ToolDeepSection[];
	relatedGuides?: ToolRelatedGuide[];
	relatedToolSlugs?: string[];
}

export type ToolEnrichment = Partial<
	Pick<
		ToolSEOData,
		| "metaTitle"
		| "metaDescription"
		| "quickDefinition"
		| "directAnswer"
		| "specificationSummary"
		| "syntaxOrFormula"
		| "formulaTitle"
		| "workedExample"
		| "keyFeatures"
		| "howToSteps"
		| "faqs"
		| "industryUseCases"
		| "editorialNote"
		| "lastUpdated"
		| "image"
		| "edgeCases"
		| "comparisonTable"
		| "deepSections"
		| "relatedGuides"
		| "relatedToolSlugs"
	>
>;
