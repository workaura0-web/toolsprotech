import {
	SITE_DESCRIPTION,
	SITE_EMAIL,
	SITE_NAME,
	SITE_OWNER,
	SITE_PHONE,
	SITE_URL,
} from "@/lib/constant";

export default function SiteStructuredData() {
	const graph = [
		{
			"@type": "Organization",
			"@id": `${SITE_URL}/#organization`,
			name: SITE_NAME,
			url: SITE_URL,
			logo: {
				"@type": "ImageObject",
				url: `${SITE_URL}/images/brand-logo.webp`,
				width: 512,
				height: 512,
				caption: SITE_NAME,
			},
			founder: {
				"@type": "Organization",
				name: SITE_OWNER,
			},
			contactPoint: [
				{
					"@type": "ContactPoint",
					email: SITE_EMAIL,
					telephone: SITE_PHONE.replace(/[^\d+]/g, ""),
					contactType: "customer support",
				},
			],
		},
		{
			"@type": "WebSite",
			"@id": `${SITE_URL}/#website`,
			url: SITE_URL,
			name: SITE_NAME,
			description: SITE_DESCRIPTION,
			publisher: { "@id": `${SITE_URL}/#organization` },
			inLanguage: "en-US",
			potentialAction: {
				"@type": "SearchAction",
				target: {
					"@type": "EntryPoint",
					urlTemplate: `${SITE_URL}/tools?q={search_term_string}`,
				},
				"query-input": "required name=search_term_string",
			},
		},
	];

	return (
		<script
			type='application/ld+json'
			dangerouslySetInnerHTML={{
				__html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
			}}
		/>
	);
}