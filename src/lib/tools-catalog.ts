import { toolsData } from "./tools-data";

export const UNIFIED_CATEGORIES = [
	"SEO",
	"Calculator",
	"Text",
	"Image",
	"PDF",
	"Security",
	"Developer",
	"Generator",
] as const;

export type UnifiedCategory = (typeof UNIFIED_CATEGORIES)[number];

export interface UnifiedToolSummary {
	slug: string;
	name: string;
	category: UnifiedCategory;
	href: string;
}

export function getUnifiedTools(): UnifiedToolSummary[] {
	return Object.values(toolsData).map((tool) => ({
		slug: tool.slug,
		name: tool.title,
		category: tool.category as UnifiedCategory,
		href: `/tools/${tool.slug}`,
	}));
}
