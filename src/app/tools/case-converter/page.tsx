import type { Metadata } from "next";
import { getToolMetadata, generateToolJsonLd } from "@/lib/tools-metadata";
import ToolGuide from "@/components/tool-guide";
import ToolClient from "./client";

export const metadata: Metadata = getToolMetadata("case-converter");

export default function Page() {
	const jsonLd = generateToolJsonLd("case-converter");
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<ToolClient />
			<ToolGuide slug="case-converter" />
		</>
	);
}
