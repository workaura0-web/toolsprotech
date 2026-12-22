import type { Metadata } from "next";
import { getToolMetadata, generateToolJsonLd } from "@/lib/tools-metadata";
import ToolGuide from "@/components/tool-guide";
import ToolClient from "./client";

export const metadata: Metadata = getToolMetadata("png-to-jpg");

export default function Page() {
	const jsonLd = generateToolJsonLd("png-to-jpg");
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<ToolClient />
			<ToolGuide slug="png-to-jpg" />
		</>
	);
}
