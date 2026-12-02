import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	SITE_ADDRESS,
	SITE_EMAIL,
	SITE_GOVERNING_LAW,
	SITE_LAST_UPDATED,
	SITE_NAME,
	SITE_OWNER,
} from "@/lib/constant";
import { FileText, Scale, AlertTriangle, Users } from "lucide-react";

export const metadata = {
	title: `Terms of Service - ${SITE_NAME}`,
	description: "Terms of Service governing your use of ToolsProTech.",
};

export default function TermsPage() {
	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-4xl'>
				<div className='text-center mb-12'>
					<div className='w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4'>
						<Scale className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-4xl font-bold mb-4 text-gray-800'>
						Terms of Service
					</h1>
					<p className='text-xl text-gray-600'>
						Please read these terms carefully before using {SITE_NAME}.
					</p>
				</div>

				<div className='space-y-8'>
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<FileText className='w-5 h-5 text-blue-600' />
								Acceptance of Terms
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								By accessing and using {SITE_NAME} (&quot;the
								Service&quot;), you accept and agree to be bound
								by the terms and provisions of this agreement.
								If you do not agree to these Terms, please do
								not use this website.
							</p>
							<p className='text-gray-600'>
								These Terms of Service (&quot;Terms&quot;)
								govern your access to our 50 web utilities and
								written guides. We reserve the right to update
								these Terms when needed; updated versions carry
								a new Last Updated calendar date below.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Users className='w-5 h-5 text-green-600' />
								Permitted Use &amp; Commercial Policy
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								You may use the interactive tools on {SITE_NAME}{" "}
								without registration for personal, educational,
								and internal workflow tasks. Commercial
								redistribution or automated commercial usage is
								governed by the operator policy below:
							</p>
							<p className='rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 mb-4'>
								Commercial Use Policy:{" "}
								[COMMERCIAL USE: ALLOWED / NOT ALLOWED — OWNER TO CONFIRM]
							</p>
							<p className='text-gray-600 mb-3'>
								Under this license, you may not:
							</p>
							<ul className='text-gray-600 space-y-2'>
								<li>
									• Copy, mirror, or redistribute the website
									source code, layout, or written guides as a
									competing directory
								</li>
								<li>
									• Attempt to reverse engineer, overload, or
									bypass protections on server API endpoints
								</li>
								<li>
									• Remove copyright or ownership notices from
									site materials
								</li>
								<li>
									• Use the service to violate any applicable
									laws or regulations
								</li>
							</ul>
							<p className='text-gray-600 mt-4'>
								Access may be restricted or terminated if you
								violate these restrictions.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<AlertTriangle className='w-5 h-5 text-orange-600' />
								Disclaimer
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								The tools and guides on {SITE_NAME} are provided
								on an &apos;as is&apos; and &apos;as
								available&apos; basis. {SITE_OWNER} makes no
								warranties, expressed or implied, including
								implied warranties of merchantability, fitness
								for a particular purpose, or non-infringement.
							</p>
							<p className='text-gray-600'>
								Outputs from financial calculators, health
								formulas, lexical checks, domain lookups, and
								legal document templates are informational aids
								only and should be verified independently before
								making legal, financial, medical, or production
								decisions.
							</p>
						</CardContent>
					</Card>

					<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
						<Card className='shadow-xl border-0'>
							<CardHeader>
								<CardTitle>Limitations of Liability</CardTitle>
							</CardHeader>
							<CardContent>
								<p className='text-gray-600 mb-3'>
									To the extent permitted by applicable law,{" "}
									{SITE_NAME} and its operator ({SITE_OWNER})
									shall not be liable for indirect or
									consequential damages including:
								</p>
								<ul className='text-gray-600 space-y-1 text-sm'>
									<li>• Loss of data or profit</li>
									<li>• Business interruption</li>
									<li>• Reliance on estimated calculations</li>
									<li>• Third-party API unavailability</li>
								</ul>
							</CardContent>
						</Card>

						<Card className='shadow-xl border-0'>
							<CardHeader>
								<CardTitle>Accuracy &amp; Changes</CardTitle>
							</CardHeader>
							<CardContent>
								<p className='text-gray-600 mb-3'>
									While we aim to keep tool formulas and
									reference feeds accurate:
								</p>
								<ul className='text-gray-600 space-y-1 text-sm'>
									<li>
										• Third-party lookups depend on upstream
										providers
									</li>
									<li>
										• Tools and guides may be updated or
										discontinued without notice
									</li>
									<li>
										• Users are responsible for verifying
										critical results
									</li>
								</ul>
							</CardContent>
						</Card>
					</div>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle>Prohibited Uses</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								You may not use our service:
							</p>
							<ul className='text-gray-600 space-y-2'>
								<li>
									• For any unlawful purpose or to solicit
									others to perform unlawful acts
								</li>
								<li>
									• To violate any applicable local, national,
									or international regulations
								</li>
								<li>
									• To infringe upon intellectual property or
									privacy rights of others
								</li>
								<li>
									• To probe, scan, or test vulnerabilities on
									third-party domains without authorization
								</li>
								<li>
									• To upload or transmit malicious payloads
									or automated abusive traffic
								</li>
								<li>
									• To scrape or abuse server lookup routes in
									violation of rate limits
								</li>
							</ul>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50'>
						<CardHeader>
							<CardTitle>
								Operator, Governing Law &amp; Contact
							</CardTitle>
						</CardHeader>
						<CardContent>
							<p className='text-gray-600 mb-4'>
								Questions about these Terms of Service may be
								directed to the site operator:
							</p>
							<div className='space-y-1.5 text-sm text-gray-700'>
								<p>
									<strong>Operator / Owner:</strong>{" "}
									{SITE_OWNER}
								</p>
								<p>
									<strong>Contact Email:</strong> {SITE_EMAIL}
								</p>
								<p>
									<strong>Contact Address:</strong>{" "}
									{SITE_ADDRESS}
								</p>
								<p>
									<strong>Governing Law:</strong>{" "}
									{SITE_GOVERNING_LAW}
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
