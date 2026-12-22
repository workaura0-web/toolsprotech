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
	authors: [{ name: SITE_AUTHOR }],
	creator: SITE_AUTHOR,
	publisher: SITE_AUTHOR,
	metadataBase: new URL(SITE_URL),
	alternates: { canonical: SITE_URL },
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	category: "technology",
	formatDetection: { telephone: false },
	openGraph: {
		type: "website",
		locale: "en_US",
		url: SITE_URL,
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		siteName: SITE_NAME,
		images: [
			{
				url: `${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`,
				width: 1200,
				height: 675,
				alt: `${SITE_NAME} — 50 free online web utilities`,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		images: [`${SITE_URL}/images/blog/best-free-seo-tools-for-bloggers.webp`],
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
