import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Eye, Lock, Database } from "lucide-react";
import {
	SITE_EMAIL,
	SITE_LAST_UPDATED,
	SITE_NAME,
	SITE_OWNER,
} from "@/lib/constant";

export const metadata = {
	title: `Privacy Policy - ${SITE_NAME}`,
	description: `Learn how ${SITE_NAME} handles browser-side inputs, server lookup requests, and cookie notice preferences.`,
};

export default function PrivacyPage() {
	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-4xl'>
				<div className='text-center mb-12'>
					<div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4'>
						<Shield className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-4xl font-bold mb-4 text-gray-800'>
						Privacy Policy
					</h1>
					<p className='text-xl text-gray-600'>
						How {SITE_NAME} handles tool inputs, server lookups, and
						browser storage preferences.
					</p>
				</div>

				<div className='space-y-8'>
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Eye className='w-5 h-5 text-blue-600' />
								Information Handled by Our Tools
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								How your input is processed depends on the tool
								you open. Many calculators, text counters,
								password generators, QR code generators, image
								tools, and PDF utilities execute inside your
								browser. Server-dependent utilities—including
								Domain Age Checker, Domain IP Lookup, WordPress
								Detector, My IP Address, Currency Converter, and
								Article Rewriter—send the submitted query to a{" "}
								{SITE_NAME} API route so it can fetch or return
								a result.
							</p>
							<ul className='text-gray-600 space-y-2'>
								<li>
									<strong>Server lookup inputs:</strong>{" "}
									Submitted domains, URLs, IP addresses,
									currency pairs/amounts, or rewrite text are
									sent to the corresponding API route and,
									where applicable, forwarded to third-party
									lookup providers (such as RDAP/WHOIS,
									IP/ASN APIs, or reference exchange-rate
									feeds).
								</li>
								<li>
									<strong>Contact inquiries:</strong> If you
									email us directly at{" "}
									<a
										href={`mailto:${SITE_EMAIL}`}
										className='text-blue-600 underline hover:text-blue-800'>
										{SITE_EMAIL}
									</a>
									, we process only the details you send so we
									can reply to your message.
								</li>
							</ul>
							<p className='text-gray-600 mt-4'>
								Do not submit passwords, private keys, financial
								account numbers, or sensitive personal data into
								server lookup tools. Hosting infrastructure and
								external lookup providers process network
								requests under their own policies.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle>Advertising Status</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								<strong>
									Advertisements are not currently displayed
									on {SITE_NAME}.
								</strong>{" "}
								We do not presently serve ad units on our tool
								or blog pages.
							</p>
							<p className='text-gray-600'>
								If advertising (such as Google AdSense) is
								enabled in the future, we will update this
								Privacy Policy and our{" "}
								<Link
									href='/cookies'
									className='font-medium text-blue-600 underline'>
									Cookie Policy
								</Link>{" "}
								with accurate disclosures and partner links
								before ads begin serving.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Database className='w-5 h-5 text-green-600' />
								How We Use Information
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								Request data is used strictly to:
							</p>
							<ul className='text-gray-600 space-y-2'>
								<li>Return requested tool results</li>
								<li>
									Maintain security and enforce rate limits on
									API routes
								</li>
								<li>Respond to direct support inquiries</li>
								<li>Comply with applicable legal obligations</li>
							</ul>
							<p className='text-gray-600 mt-4'>
								We do not sell personal information to third
								parties.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Lock className='w-5 h-5 text-purple-600' />
								Data Security
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								Always access {SITE_NAME} over HTTPS so requests
								between your browser and our server are
								encrypted in transit. No internet service can
								guarantee absolute security, so avoid pasting
								confidential records into any online utility.
							</p>
						</CardContent>
					</Card>

					<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
						<Card className='shadow-xl border-0'>
							<CardHeader>
								<CardTitle>
									Cookies &amp; Preference Control
								</CardTitle>
							</CardHeader>
							<CardContent>
								<p className='text-gray-600 mb-3 text-sm'>
									We store your cookie notice choice locally in
									browser storage under{" "}
									<code>toolsprotech-cookie-consent</code>{" "}
									(&quot;accepted&quot; or &quot;declined&quot;)
									so the notice stays dismissed across page
									loads. We do not currently operate a
									first-party analytics tracking suite.
								</p>
								<p className='text-gray-600 text-sm'>
									You can view, change, or reset your
									preference anytime on our{" "}
									<Link
										href='/cookies'
										className='font-medium text-blue-600 underline'>
										Cookie Policy page
									</Link>
									, or clear site data in your browser
									settings.
								</p>
							</CardContent>
						</Card>

						<Card className='shadow-xl border-0'>
							<CardHeader>
								<CardTitle>Your Privacy Choices</CardTitle>
							</CardHeader>
							<CardContent>
								<p className='text-gray-600 mb-3 text-sm'>
									You may:
								</p>
								<ul className='text-gray-600 space-y-1 text-sm'>
									<li>
										• Accept, decline, or reset the cookie
										notice preference on{" "}
										<Link
											href='/cookies'
											className='underline text-blue-600'>
											/cookies
										</Link>
									</li>
									<li>
										• Block or delete cookies and local
										storage in your browser settings
									</li>
									<li>
										• Contact{" "}
										<a
											href={`mailto:${SITE_EMAIL}`}
											className='underline text-blue-600 hover:text-blue-800'>
											{SITE_EMAIL}
										</a>{" "}
										with privacy or data deletion questions
									</li>
								</ul>
							</CardContent>
						</Card>
					</div>

					<Card className='shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50'>
						<CardHeader>
							<CardTitle>
								Operator &amp; Privacy Contact
							</CardTitle>
						</CardHeader>
						<CardContent>
							<p className='text-gray-600 mb-4'>
								If you have questions about this Privacy Policy,
								contact the site operator:
							</p>
							<div className='space-y-1.5 text-sm text-gray-700'>
								<p>
									<strong>Operator / Owner:</strong>{" "}
									{SITE_OWNER}
								</p>
								<p>
									<strong>Contact Email:</strong>{" "}
									<a
										href={`mailto:${SITE_EMAIL}`}
										className='text-blue-600 underline hover:text-blue-800'>
										{SITE_EMAIL}
									</a>
								</p>
								<p>
									<strong>Last Updated:</strong>{" "}
									{SITE_LAST_UPDATED}
								</p>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
