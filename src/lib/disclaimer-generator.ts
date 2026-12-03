export interface DisclaimerData {
	companyName: string;
	websiteUrl: string;
	contactEmail: string;
	disclaimerType: string;
	hasAffiliate: boolean;
	hasMedical: boolean;
	hasFinancial: boolean;
	hasLegal: boolean;
	hasEducational: boolean;
	hasPersonalOpinions: boolean;
	hasExternalLinks: boolean;
	hasAccuracy: boolean;
	hasAvailability: boolean;
}

export function buildDisclaimerText(formData: DisclaimerData, currentDate: string): string {
	const company = formData.companyName.trim();
	let website = formData.websiteUrl.trim();
	if (!/^https?:\/\//i.test(website)) {
		website = `https://${website}`;
	}

	let disclaimer = `DISCLAIMER

Last updated: ${currentDate}

The information contained on ${website} (the "Service") is for general information purposes only.

${company} assumes no responsibility for errors or omissions in the contents of the Service.

`;

	if (formData.hasAccuracy) {
		disclaimer += `ACCURACY OF INFORMATION

While we strive to keep the information up to date and correct, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose.

`;
	}

	if (formData.hasAvailability) {
		disclaimer += `WEBSITE AVAILABILITY

We make every effort to keep the website up and running smoothly. However, ${company} takes no responsibility for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control.

`;
	}

	if (formData.hasExternalLinks) {
		disclaimer += `EXTERNAL LINKS

Our Service may contain links to external websites that are not provided or maintained by or in any way affiliated with ${company}.

Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.

`;
	}

	if (formData.hasMedical) {
		disclaimer += `MEDICAL DISCLAIMER

The information on this website is not intended or implied to be a substitute for professional medical advice, diagnosis, or treatment. All content, including text, graphics, images, and information, contained on or available through this website is for general information purposes only.

${company} makes no representation and assumes no responsibility for the accuracy of information contained on or available through this website, and such information is subject to change without notice.

You are encouraged to confirm any information obtained from or through this website with other sources, and review all information regarding any medical condition or treatment with your physician.

NEVER DISREGARD PROFESSIONAL MEDICAL ADVICE OR DELAY SEEKING MEDICAL TREATMENT BECAUSE OF SOMETHING YOU HAVE READ ON OR ACCESSED THROUGH THIS WEBSITE.

`;
	}

	if (formData.hasFinancial) {
		disclaimer += `FINANCIAL DISCLAIMER

The information provided on this website does not constitute investment advice, financial advice, trading advice, or any other sort of advice and you should not treat any of the website's content as such.

${company} does not recommend that any cryptocurrency should be bought, sold, or held by you. Do conduct your own due diligence and consult your financial advisor before making any investment decisions.

Past performance is not indicative of future results. Any investment or trading is risky, and you may lose some or all of your money.

`;
	}

	if (formData.hasLegal) {
		disclaimer += `LEGAL DISCLAIMER

The information provided on this website is not intended as legal advice. While we strive to provide accurate and up-to-date information, laws vary by jurisdiction and change frequently.

You should not act upon this information without seeking professional legal counsel. ${company} disclaims any liability for actions taken based on the information provided on this website.

For specific legal advice, please consult with a qualified attorney in your jurisdiction.

`;
	}

	if (formData.hasEducational) {
		disclaimer += `EDUCATIONAL DISCLAIMER

The content provided on this website is for educational and informational purposes only. It is not intended to be a substitute for professional advice, whether medical, legal, financial, or otherwise.

While we make every effort to provide accurate and up-to-date information, we make no guarantees about the completeness, accuracy, or reliability of the information provided.

`;
	}

	if (formData.hasAffiliate) {
		disclaimer += `AFFILIATE DISCLAIMER

This website contains affiliate links, which means we may receive a commission if you click a link and purchase something that we have recommended. While clicking these links won't cost you any extra money, they will help us keep this site up and running.

Please note that we only recommend products and services that we believe will add value to our readers. We are independently owned and the opinions expressed here are our own.

`;
	}

	if (formData.hasPersonalOpinions) {
		disclaimer += `PERSONAL OPINIONS

The views and opinions expressed on this website are purely those of the authors and do not necessarily reflect the official policy or position of ${company}.

Any content provided by our bloggers or authors are of their opinion and are not intended to malign any religion, ethnic group, club, organization, company, individual, or anyone or anything.

`;
	}

	disclaimer += `LIMITATION OF LIABILITY

In no event shall ${company}, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way connected with your use of this website whether such liability is under contract.

${company}, including its officers, directors, and employees shall not be held liable for any indirect, consequential, or special liability arising out of or in any way related to your use of this website.

CHANGES TO DISCLAIMER

We reserve the right to update this disclaimer at any time. When we do, we will revise the updated date at the top of this page.

CONTACT INFORMATION

If you have any questions about this disclaimer, please contact us at:
${formData.contactEmail.trim() ? `Email: ${formData.contactEmail.trim()}\n` : ""}Website: ${website}

This disclaimer was last updated on ${currentDate}.`;

	return disclaimer;
}
