import type { Metadata } from "next";
import ToolGuide from "@/components/tool-guide";
import { SITE_NAME, SITE_URL } from "@/lib/constant";

export const metadata: Metadata = {
	title: `Free Online Tools Directory – ${SITE_NAME}`,
	description:
		"Explore 48 free online web tools for SEO, calculations, text formatting, image compression, PDF operations, and web development. No signup required.",
	alternates: {
		canonical: `${SITE_URL}/tools`,
	},
};

export default function ToolsLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<>
			{children}
			<ToolGuide />
		</>
	);
}