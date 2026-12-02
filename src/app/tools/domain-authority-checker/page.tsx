import type { Metadata } from "next";
import { getToolMetadata, generateToolJsonLd } from "@/lib/tools-metadata";
import DomainAuthorityCheckerClient from "./client";

export const metadata: Metadata = getToolMetadata("domain-authority-checker");

export default function Page() {
	const jsonLd = generateToolJsonLd("domain-authority-checker");
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<DomainAuthorityCheckerClient />
		</>
	);
}
