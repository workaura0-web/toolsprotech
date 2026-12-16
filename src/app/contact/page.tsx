import type { Metadata } from "next";
import { SITE_NAME, SITE_OWNER, SITE_URL } from "@/lib/constant";
import ContactClient from "./client";

export const metadata: Metadata = {
	title: `Contact ${SITE_NAME} – Bug Reports, Feedback & Operator Info`,
	description: `Reach ${SITE_OWNER} for ${SITE_NAME} bug reports, calculation feedback, or privacy and policy questions via email or phone / WhatsApp.`,
	alternates: { canonical: `${SITE_URL}/contact` },
	openGraph: {
		title: `Contact ${SITE_NAME} – Bug Reports, Feedback & Operator Info`,
		description: `Reach ${SITE_OWNER} for ${SITE_NAME} bug reports, calculation feedback, or privacy and policy questions via email or phone / WhatsApp.`,
		url: `${SITE_URL}/contact`,
		siteName: SITE_NAME,
		type: "website",
	},
};

export default function ContactPage() {
	return <ContactClient />;
}
