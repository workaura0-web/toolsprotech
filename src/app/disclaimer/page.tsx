import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Info, Shield, FileText } from "lucide-react";
import {
	SITE_EMAIL,
	SITE_LAST_UPDATED,
	SITE_NAME,
	SITE_OWNER,
	SITE_URL,
} from "@/lib/constant";

export const metadata = {
	title: `Disclaimer - ${SITE_NAME}`,
	description: `Important information about the use of tools, accuracy limits, and reference guides on ${SITE_NAME}.`,
	alternates: { canonical: `${SITE_URL}/disclaimer` },
};

export default function DisclaimerPage() {
	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-4xl'>
				<div className='text-center mb-12'>
					<div className='w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4'>
						<AlertTriangle className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-4xl font-bold mb-4 text-gray-800'>
						Disclaimer
					</h1>
					<p className='text-xl text-gray-600'>
						Important limitations and guidance for using the tools on{" "}
						{SITE_NAME}.
					</p>
				</div>

				<div className='space-y-8'>
					<Card className='shadow-xl border-0 border-l-4 border-l-red-500'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<AlertTriangle className='w-5 h-5 text-red-600' />
								General Disclaimer
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								The utilities and informational guides on{" "}
								{SITE_NAME} are provided for general utility and
								educational purposes only. While we work to keep
								formulas and lookups accurate, {SITE_OWNER}{" "}
								makes no representations or warranties of any
								kind, express or implied, regarding
								completeness, accuracy, reliability, or
								availability.
							</p>
							<p className='text-gray-600'>
								Any reliance you place on tool outputs or guides
								is at your own risk. Neither {SITE_NAME} nor{" "}
								{SITE_OWNER} will be liable for any loss or
								damage arising out of or in connection with the
								use of this website.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<FileText className='w-5 h-5 text-blue-600' />
								Tool Accuracy and Outputs
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								Users should verify critical results
								independently before relying on them:
							</p>
							<ul className='text-gray-600 space-y-2'>
								<li>
									• Financial, AdSense, BMI, and GPA outputs
									are mathematical estimates and not official
									statements
								</li>
								<li>
									• Generated Privacy Policy and Terms drafts
									are starter templates only and are not
									legal advice
								</li>
								<li>
									• Currency and domain lookups depend on
									external data providers whose feeds may lag
									or be unavailable
								</li>
								<li>
									• Lexical and two-document text checks run
									locally and do not query live search-engine
									web indexes
								</li>
							</ul>
						</CardContent>
					</Card>

					<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
						<Card className='shadow-xl border-0'>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<Shield className='w-5 h-5 text-green-600' />
									Security Reminders
								</CardTitle>
							</CardHeader>
							<CardContent>
								<ul className='text-gray-600 space-y-2 text-sm'>
									<li>
										• Store generated passwords in a trusted
										password manager
									</li>
									<li>
										• Scan generated QR codes before
										printing or publishing
									</li>
									<li>
										• Avoid submitting confidential secrets
										into online lookup tools
									</li>
									<li>
										• Verify formatted JSON, Base64, or
										meta tags before production deployment
									</li>
								</ul>
							</CardContent>
						</Card>

						<Card className='shadow-xl border-0'>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<Info className='w-5 h-5 text-purple-600' />
									No Professional Advice
								</CardTitle>
							</CardHeader>
							<CardContent>
								<p className='text-gray-600 mb-3 text-sm'>
									Our tools do not replace qualified
									professionals, including:
								</p>
								<ul className='text-gray-600 space-y-2 text-sm'>
									<li>• Financial or tax advisors</li>
									<li>• Medical or healthcare providers</li>
									<li>• Licensed legal counsel</li>
									<li>• Academic registrars</li>
								</ul>
							</CardContent>
						</Card>
					</div>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle>Third-Party Data Sources</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600'>
								Several tools query public or API-based third
								parties (including RDAP/WHOIS registries, IP
								lookup providers, and public currency reference
								feeds). {SITE_NAME} does not control external
								providers and is not responsible for their
								uptime, accuracy, or policies.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50'>
						<CardHeader>
							<CardTitle>Updates &amp; Contact</CardTitle>
						</CardHeader>
						<CardContent>
							<p className='text-gray-600 mb-4'>
								We may update this Disclaimer at any time by
								updating the calendar date below.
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
