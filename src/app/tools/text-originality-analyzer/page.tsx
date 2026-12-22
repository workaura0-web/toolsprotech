import type { Metadata } from "next";
import { getToolMetadata, generateToolJsonLd } from "@/lib/tools-metadata";
import ToolGuide from "@/components/tool-guide";
import ToolClient from "./client";

export const metadata: Metadata = getToolMetadata("text-originality-analyzer");

export default function Page() {
	const jsonLd = generateToolJsonLd("text-originality-analyzer");
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<ToolClient />
			<ToolGuide slug="text-originality-analyzer" />
		</>
	);
}
