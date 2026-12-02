import type { Metadata } from "next";
import { getToolMetadata, generateToolJsonLd } from "@/lib/tools-metadata";
import ToolClient from "./client";

export const metadata: Metadata = getToolMetadata("domain-age-checker");

export default function Page() {
	const jsonLd = generateToolJsonLd("domain-age-checker");
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<ToolClient />
		</>
	);
}
