import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/constant";

export const metadata: Metadata = {
	title: `Free Online Tools Directory | ${SITE_NAME}`,
	description:
		"Explore 50 free online web tools for SEO, calculations, text formatting, image compression, PDF operations, security, and web development. No signup required.",
	alternates: {
		canonical: `${SITE_URL}/tools`,
	},
};

export default function ToolsLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return <>{children}</>;
}