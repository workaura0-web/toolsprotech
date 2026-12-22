import type { Metadata } from "next";
import { getToolMetadata, generateToolJsonLd } from "@/lib/tools-metadata";
import ToolGuide from "@/components/tool-guide";
import ToolClient from "./client";

export const metadata: Metadata = getToolMetadata("image-resizer");

export default function Page() {
	const jsonLd = generateToolJsonLd("image-resizer");
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<ToolClient />
			<ToolGuide slug="image-resizer" />
		</>
	);
}
