export interface TermsGeneratorInput {
	companyName: string;
	websiteUrl: string;
	contactEmail: string;
	businessType: string;
	hasUserAccounts: boolean;
	hasPayments: boolean;
	hasSubscriptions: boolean;
	hasUserContent: boolean;
	hasThirdPartyServices: boolean;
	hasAnalytics: boolean;
	hasCookies: boolean;
	hasAgeRestriction: boolean;
	minAge: string;
}

interface TermsSection {
	heading: string;
	body: string;
}

export function buildTermsAndConditions(
	input: TermsGeneratorInput,
	currentDate: string
): string {
	const company = input.companyName.trim();
	const rawWebsite = input.websiteUrl.trim();
	const website = /^https?:\/\//i.test(rawWebsite)
		? rawWebsite
		: `https://${rawWebsite}`;
	const email = input.contactEmail.trim();

	const serviceDescription =
		input.businessType === "ecommerce"
			? "an online marketplace for purchasing products and services"
			: input.businessType === "saas"
				? "software as a service solutions"
				: input.businessType === "blog"
					? "informational content and articles"
					: "online services and content";

	const sections: TermsSection[] = [
		{
			heading: "AGREEMENT TO TERMS",
			body: `These Terms and Conditions ("Terms") govern your use of the ${input.businessType} operated by ${company} ("we," "us," or "our") located at ${website} (the "Service").\n\nBy accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access the Service.`,
		},
		{
			heading: "ACCEPTANCE OF TERMS",
			body: `By accessing and using this ${input.businessType}, you accept and agree to be bound by the terms and provision of this agreement.`,
		},
		{
			heading: "DESCRIPTION OF SERVICE",
			body: `${company} provides ${serviceDescription} through our platform.`,
		},
	];

	if (input.hasUserAccounts) {
		sections.push({
			heading: "USER ACCOUNTS",
			body: `When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password and for all activities that occur under your account.\n\nYou agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.`,
		});
	}

	if (input.hasPayments || input.hasSubscriptions) {
		const paymentIntro = input.hasSubscriptions
			? "Our Service may include subscription-based features. By subscribing, you agree to pay the applicable fees on a recurring basis."
			: "Payment is required for certain features of our Service.";

		sections.push({
			heading: "PAYMENTS AND BILLING",
			body: `${paymentIntro}\n\nAll payments are processed securely through third-party payment processors. We do not store your payment information on our servers.\n\nRefunds may be available in accordance with our refund policy. Please contact us for specific refund requests.`,
		});
	}

	if (input.hasUserContent) {
		sections.push({
			heading: "USER CONTENT",
			body: `Our Service may allow you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material ("Content").\n\nYou are responsible for the Content that you post to the Service, including its legality, reliability, and appropriateness.\n\nBy posting Content to the Service, you grant us the right and license to use, modify, publicly perform, publicly display, reproduce, and distribute such Content on and through the Service.`,
		});
	}

	sections.push(
		{
			heading: "PROHIBITED USES",
			body: `You may not use our Service:\n- For any unlawful purpose or to solicit others to perform unlawful acts\n- To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances\n- To infringe upon or violate our intellectual property rights or the intellectual property rights of others\n- To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate\n- To submit false or misleading information\n- To upload or transmit viruses or any other type of malicious code`,
		},
		{
			heading: "INTELLECTUAL PROPERTY RIGHTS",
			body: `The Service and its original content, features, and functionality are and will remain the exclusive property of ${company} and its licensors. The Service is protected by copyright, trademark, and other laws.`,
		},
		{
			heading: "TERMINATION",
			body: `We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.\n\nUpon termination, your right to use the Service will cease immediately.`,
		}
	);

	if (input.hasAgeRestriction) {
		sections.push({
			heading: "AGE RESTRICTIONS",
			body: `Our Service is intended for users who are at least ${input.minAge} years of age. By using our Service, you represent and warrant that you are at least ${input.minAge} years old.`,
		});
	}

	if (input.hasThirdPartyServices) {
		sections.push({
			heading: "THIRD-PARTY SERVICES",
			body: `Our Service may contain links to third-party websites or services that are not owned or controlled by ${company}.\n\nWe have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.`,
		});
	}

	if (input.hasAnalytics || input.hasCookies) {
		const trackingParagraphs: string[] = [];
		if (input.hasAnalytics) {
			trackingParagraphs.push(
				"We use analytics services to help analyze how users use the Service. These services may collect information about your use of the Service and other websites."
			);
		}
		if (input.hasCookies) {
			trackingParagraphs.push(
				"We use cookies and similar tracking technologies to track activity on our Service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent."
			);
		}
		sections.push({
			heading: "ANALYTICS AND COOKIES",
			body: trackingParagraphs.join("\n\n"),
		});
	}

	sections.push(
		{
			heading: "DISCLAIMER",
			body: `The information on this ${input.businessType} is provided on an "as is" basis. To the fullest extent permitted by law, this Company:\n\n- Excludes all representations and warranties relating to this website and its contents\n- Excludes all liability for damages arising out of or in connection with your use of this website`,
		},
		{
			heading: "LIMITATION OF LIABILITY",
			body: `In no event shall ${company}, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the Service.`,
		},
		{
			heading: "CHANGES TO TERMS",
			body: `We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.`,
		},
		{
			heading: "CONTACT INFORMATION",
			body: `If you have any questions about these Terms and Conditions, please contact us at:\n\nEmail: ${email}\nWebsite: ${website}\n\nThis document was last updated on ${currentDate}.`,
		}
	);

	const numberedBody = sections
		.map((section, index) => `${index + 1}. ${section.heading}\n\n${section.body}`)
		.join("\n\n");

	return `TERMS AND CONDITIONS\n\nLast updated: ${currentDate}\n\n${numberedBody}`;
}
