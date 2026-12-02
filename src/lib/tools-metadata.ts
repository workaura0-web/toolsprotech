import type { Metadata } from "next";
import { getToolData } from "@/lib/tools-data";
import { SITE_NAME, SITE_URL, SITE_AUTHOR } from "@/lib/constant";

export function getToolMetadata(slug: string): Metadata {
	const tool = getToolData(slug);
	const url = `${SITE_URL}/tools/${tool.slug}`;

	return {
		title: tool.metaTitle,
		description: tool.metaDescription,
		keywords: tool.keywords,
		authors: [{ name: SITE_AUTHOR }],
		creator: SITE_AUTHOR,
		publisher: SITE_NAME,
		alternates: {
			canonical: url,
		},
		robots: {
			index: true,
			follow: true,
			googleBot: {
				index: true,
				follow: true,
				"max-video-preview": -1,
				"max-image-preview": "large",
				"max-snippet": -1,
			},
		},
		openGraph: {
			type: "website",
			url,
			title: tool.metaTitle,
			description: tool.metaDescription,
			siteName: SITE_NAME,
			images: [
				{
					url: `${SITE_URL}/favicon.ico`,
					width: 1200,
					height: 630,
					alt: tool.title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: tool.metaTitle,
			description: tool.metaDescription,
		},
	};
}

export function generateToolJsonLd(slug: string) {
	const tool = getToolData(slug);
	const pageUrl = `${SITE_URL}/tools/${tool.slug}`;

	const webAppSchema = {
		"@context": "https://schema.org",
		"@type": "WebApplication",
		"@id": `${pageUrl}#webapp`,
		name: tool.title,
		url: pageUrl,
		description: tool.metaDescription,
		applicationCategory: `${tool.category}Application`,
		operatingSystem: "All",
		browserRequirements: "Requires modern web browser with JavaScript enabled",
		isAccessibleForFree: true,
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD",
			availability: "https://schema.org/InStock",
		},
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			url: SITE_URL,
		},
	};

	const howToSchema = {
		"@context": "https://schema.org",
		"@type": "HowTo",
		name: `How to use ${tool.title}`,
		description: `Step-by-step instructions on how to use the free ${tool.title} on ${SITE_NAME}.`,
		step: tool.howToSteps.map((s, index) => ({
			"@type": "HowToStep",
			position: index + 1,
			name: s.title,
			text: s.text,
		})),
	};

	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: tool.faqs.map((f) => ({
			"@type": "Question",
			name: f.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: f.answer,
			},
		})),
	};

	const breadcrumbSchema = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
			{ "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
			{ "@type": "ListItem", position: 3, name: tool.category, item: `${SITE_URL}/tools#${tool.category.toLowerCase()}` },
			{ "@type": "ListItem", position: 4, name: tool.title, item: pageUrl },
		],
	};

	return [webAppSchema, howToSchema, faqSchema, breadcrumbSchema];
}
