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

export interface ToolSEOData {
	slug: string;
	title: string;
	metaTitle: string;
	metaDescription: string;
	keywords: string[];
	category: "SEO" | "Calculator" | "Text" | "Image" | "PDF" | "Security" | "Developer" | "Generator";
	quickDefinition: string;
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
}
