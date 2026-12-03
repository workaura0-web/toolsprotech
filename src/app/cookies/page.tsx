import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CookiePreferenceControl from "@/components/cookie-preference-control";
import { Cookie, Settings, Shield, Info } from "lucide-react";
import {
	SITE_EMAIL,
	SITE_LAST_UPDATED,
	SITE_NAME,
	SITE_OWNER,
} from "@/lib/constant";

export const metadata = {
	title: `Cookie Policy | ${SITE_NAME}`,
	description: `Cookie and browser-storage disclosures and preference controls for ${SITE_NAME}.`,
};

export default function CookiesPage() {
	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-4xl'>
				<div className='text-center mb-12'>
					<div className='w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4'>
						<Cookie className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-4xl font-bold mb-4 text-gray-800'>
						Cookie Policy
					</h1>
					<p className='text-xl text-gray-600'>
						How {SITE_NAME} uses browser storage, current
						advertising status, and how to manage your preference.
					</p>
				</div>

				<div className='space-y-8'>
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Info className='w-5 h-5 text-blue-600' />
								What Cookies and Browser Storage Do
							</CardTitle>
						</CardHeader>
						<CardContent className='prose prose-gray max-w-none'>
							<p className='text-gray-600 mb-4'>
								Cookies and browser local storage are small
								entries saved by your web browser so a website
								can remember choices between page visits.
							</p>
							<p className='text-gray-600'>
								On {SITE_NAME}, we save your response to our
								cookie notice banner locally in{" "}
								<code>localStorage</code> so you are not asked
								on every page. We do not run a separate
								first-party analytics cookie product.
							</p>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Settings className='w-5 h-5 text-green-600' />
								Manage Your Cookie Notice Preference
							</CardTitle>
						</CardHeader>
						<CardContent className='space-y-4'>
							<p className='text-sm text-gray-600'>
								Your current selection controls whether the
								cookie notice banner remains dismissed on this
								browser. You can update or reset your preference
								below anytime, or manage browser cookies
								directly in your browser settings. See our{" "}
								<Link
									href='/privacy'
									className='font-medium text-blue-600 underline'>
									Privacy Policy
								</Link>{" "}
								for full data handling details.
							</p>
							<CookiePreferenceControl />
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle>
								Categories &amp; Current Advertising Status
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className='space-y-6'>
								<div className='border-l-4 border-blue-500 pl-4'>
									<h3 className='font-semibold text-gray-800 mb-2'>
										Essential Notice &amp; Tool State
									</h3>
									<p className='text-gray-600 text-sm'>
										We store{" "}
										<code>toolsprotech-cookie-consent</code>{" "}
										(&quot;accepted&quot; or &quot;declined&quot;)
										in browser <code>localStorage</code> so
										the notice banner remembers your choice.
									</p>
								</div>

								<div className='border-l-4 border-green-500 pl-4'>
									<h3 className='font-semibold text-gray-800 mb-2'>
										No First-Party Analytics Cookies
									</h3>
									<p className='text-gray-600 text-sm'>
										This site does not currently operate a
										separate first-party analytics tracking
										cookie system.
									</p>
								</div>

								<div className='border-l-4 border-amber-500 pl-4'>
									<h3 className='font-semibold text-gray-800 mb-2'>
										Advertising Status
									</h3>
									<p className='text-gray-600 text-sm'>
										<strong>
											Advertisements are not currently
											displayed on {SITE_NAME}.
										</strong>{" "}
										If advertising (such as Google AdSense)
										is enabled later, this Cookie Policy and
										our Privacy Policy will be updated
										before ads serve so any third-party
										advertising cookies and opt-out controls
										are documented accurately.
									</p>
								</div>
							</div>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Shield className='w-5 h-5 text-blue-600' />
								Browser-Level Controls
							</CardTitle>
						</CardHeader>
						<CardContent>
							<p className='text-gray-600 mb-3 text-sm'>
								In addition to the preference control above, you
								can configure your web browser to block, clear,
								or prompt before storing cookies or site data:
							</p>
							<ul className='text-gray-600 space-y-2 text-sm'>
								<li>
									<strong>Clear Site Data:</strong> Delete
									stored cookies and local storage entries at
									any time
								</li>
								<li>
									<strong>Block Third-Party Cookies:</strong>{" "}
									Restrict cross-site cookies in browser
									privacy settings
								</li>
								<li>
									<strong>Private / Incognito Windows:</strong>{" "}
									Automatically discard session storage when
									you close the window
								</li>
							</ul>
						</CardContent>
					</Card>

					<Card className='shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50'>
						<CardHeader>
							<CardTitle>
								Operator &amp; Cookie Policy Contact
							</CardTitle>
						</CardHeader>
						<CardContent>
							<p className='text-gray-600 mb-4'>
								If you have questions about cookies or browser
								storage on {SITE_NAME}, contact the operator:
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
