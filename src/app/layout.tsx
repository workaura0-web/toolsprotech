import type React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Toaster } from "sonner";
import {
	SITE_AUTHOR,
	SITE_DESCRIPTION,
	SITE_NAME,
	SITE_TITLE,
	SITE_URL,
} from "@/lib/constant";
import SiteStructuredData from "@/components/site-structured-data";
import CookieConsent from "@/components/cookie-consent";
import NavigationLoader from "@/components/navigation-loader";

const plusJakarta = Plus_Jakarta_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
};

export const metadata: Metadata = {
	title: SITE_TITLE,
	description: SITE_DESCRIPTION,
	keywords:
		"free online tools, SEO tools, calculators, text tools, image tools, PDF tools, developer tools",
	authors: [{ name: SITE_AUTHOR }],
	creator: SITE_AUTHOR,
	publisher: SITE_AUTHOR,
	metadataBase: new URL(SITE_URL),
	alternates: { canonical: SITE_URL },
	robots: "index, follow",
	category: "technology",
	formatDetection: { telephone: false },
	openGraph: {
		type: "website",
		locale: "en_US",
		url: SITE_URL,
		title: SITE_TITLE,
		description:
			"Boost your productivity with our collection of powerful, free online tools.",
		siteName: SITE_NAME,
	},
	twitter: {
		card: "summary_large_image",
		title: SITE_TITLE,
		description:
			"Boost your productivity with our collection of powerful, free online tools.",
		creator: SITE_AUTHOR,
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang='en' suppressHydrationWarning>
			<body className={plusJakarta.className} suppressHydrationWarning>
				<Script
					async
					src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7588044687720129'
					crossOrigin='anonymous'
					strategy='afterInteractive'
				/>
				<SiteStructuredData />
				<NavigationLoader />
				<Header />
				<CookieConsent />
				{children}
				<Toaster position='bottom-center' visibleToasts={1} duration={2500} />
				<Footer />
			</body>
		</html>
	);
}
