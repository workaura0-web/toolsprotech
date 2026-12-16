"use client";

import { useState } from "react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Copy, Download, Check, FileText, Shield, Globe, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { copyTextToClipboard } from "@/lib/clipboard";
import { buildTermsAndConditions } from "@/lib/terms-generator";

interface TermsData {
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

export default function TermsConditionsGenerator() {
	const [formData, setFormData] = useState<TermsData>({
		companyName: "",
		websiteUrl: "",
		contactEmail: "",
		businessType: "website",
		hasUserAccounts: false,
		hasPayments: false,
		hasSubscriptions: false,
		hasUserContent: false,
		hasThirdPartyServices: false,
		hasAnalytics: false,
		hasCookies: false,
		hasAgeRestriction: false,
		minAge: "13",
	});

	const [generatedTerms, setGeneratedTerms] = useState("");
	const [copied, setCopied] = useState(false);
	const [formError, setFormError] = useState("");

	const generateTerms = () => {
		const company = formData.companyName.trim();
		let website = formData.websiteUrl.trim();
		const email = formData.contactEmail.trim();

		if (!company || !website || !email) {
			const msg = "Please fill in Company Name, Website URL, and Contact Email.";
			setFormError(msg);
			toast.error(msg);
			return;
		}

		if (!/^https?:\/\//i.test(website)) {
			website = `https://${website}`;
		}

		setFormError("");

		const currentDate = new Date().toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
		});

		const terms = buildTermsAndConditions(formData, currentDate);

		setGeneratedTerms(terms);
		toast.success("Terms and Conditions generated successfully");
	};

	const copyToClipboard = async () => {
		const ok = await copyTextToClipboard(generatedTerms);
		if (ok) {
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
			toast.success("Terms and Conditions copied to clipboard");
		} else {
			toast.error("Failed to copy to clipboard");
		}
	};

	const downloadTerms = () => {
		const blob = new Blob([generatedTerms], { type: "text/plain" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${formData.companyName.replace(
			/\s+/g,
			"_"
		)}_Terms_and_Conditions.txt`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};

	return (
		<div className='min-h-screen bg-gray-50 py-8 px-4'>
			<div className='max-w-6xl mx-auto'>
				<div className='text-center mb-8'>
					<h1 className='text-3xl font-bold text-gray-900 mb-2'>
						Terms & Conditions Generator
					</h1>
					<p className='text-gray-600'>
						Create professional terms and conditions for your
						website or business
					</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
					{/* Input Section */}
					<div className='space-y-6'>
						<Card>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<FileText className='w-5 h-5' />
									Business Information
								</CardTitle>
								<CardDescription>
									Enter your business details to generate
									customized terms
								</CardDescription>
							</CardHeader>
							<CardContent className='space-y-4'>
								<div>
									<Label htmlFor='company-name'>
										Company/Website Name *
									</Label>
									<Input
										id='company-name'
										value={formData.companyName}
										onChange={(e) =>
											setFormData({
												...formData,
												companyName: e.target.value,
											})
										}
										placeholder='Your Company Name'
									/>
								</div>

								<div>
									<Label htmlFor='website-url'>
										Website URL *
									</Label>
									<Input
										id='website-url'
										value={formData.websiteUrl}
										onChange={(e) =>
											setFormData({
												...formData,
												websiteUrl: e.target.value,
											})
										}
										placeholder='https://yourwebsite.com'
									/>
								</div>

								<div>
									<Label htmlFor='contact-email'>
										Contact Email *
									</Label>
									<Input
										id='contact-email'
										type='email'
										value={formData.contactEmail}
										onChange={(e) =>
											setFormData({
												...formData,
												contactEmail: e.target.value,
											})
										}
										placeholder='contact@yourcompany.com'
									/>
								</div>

								<div>
									<Label htmlFor='business-type'>
										Business Type
									</Label>
									<Select
										value={formData.businessType}
										onValueChange={(value) =>
											setFormData({
												...formData,
												businessType: value,
											})
										}>
										<SelectTrigger id='business-type'>
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='website'>
												Website
											</SelectItem>
											<SelectItem value='ecommerce'>
												E-commerce
											</SelectItem>
											<SelectItem value='saas'>
												SaaS
											</SelectItem>
											<SelectItem value='blog'>
												Blog
											</SelectItem>
											<SelectItem value='marketplace'>
												Marketplace
											</SelectItem>
											<SelectItem value='mobile app'>
												Mobile App
											</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</CardContent>
						</Card>

						<Card>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<Shield className='w-5 h-5' />
									Service Features
								</CardTitle>
								<CardDescription>
									Select the features your service includes
								</CardDescription>
							</CardHeader>
							<CardContent className='space-y-4'>
								<div className='grid grid-cols-1 gap-3'>
									<div className='flex items-center space-x-2'>
										<Checkbox
											id='user-accounts'
											checked={formData.hasUserAccounts}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasUserAccounts:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='user-accounts'>
											User accounts/registration
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='payments'
											checked={formData.hasPayments}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasPayments:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='payments'>
											Payment processing
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='subscriptions'
											checked={formData.hasSubscriptions}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasSubscriptions:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='subscriptions'>
											Subscription services
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='user-content'
											checked={formData.hasUserContent}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasUserContent:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='user-content'>
											User-generated content
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='third-party'
											checked={
												formData.hasThirdPartyServices
											}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasThirdPartyServices:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='third-party'>
											Third-party services
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='analytics'
											checked={formData.hasAnalytics}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasAnalytics:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='analytics'>
											Analytics tracking
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='cookies'
											checked={formData.hasCookies}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasCookies:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='cookies'>Cookies</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='age-restriction'
											checked={formData.hasAgeRestriction}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasAgeRestriction:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='age-restriction'>
											Age restrictions
										</Label>
									</div>

									{formData.hasAgeRestriction && (
										<div className='ml-6'>
											<Label htmlFor='min-age'>
												Minimum Age
											</Label>
											<Select
												value={formData.minAge}
												onValueChange={(value) =>
													setFormData({
														...formData,
														minAge: value,
													})
												}>
												<SelectTrigger>
													<SelectValue />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value='13'>
														13 years
													</SelectItem>
													<SelectItem value='16'>
														16 years
													</SelectItem>
													<SelectItem value='18'>
														18 years
													</SelectItem>
													<SelectItem value='21'>
														21 years
													</SelectItem>
												</SelectContent>
											</Select>
										</div>
									)}
								</div>

								{formError && (
									<div className='rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-center gap-2'>
										<AlertCircle className='w-4 h-4 shrink-0 text-red-600' />
										<span>{formError}</span>
									</div>
								)}
								<Button
									type='button'
									onClick={generateTerms}
									className='w-full'>
									Generate Terms & Conditions
								</Button>
							</CardContent>
						</Card>

						{/* Tips */}
						<Card>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<Globe className='w-5 h-5' />
									Important Notes
								</CardTitle>
							</CardHeader>
							<CardContent className='space-y-3 text-sm'>
								<div className='flex items-start gap-2'>
									<div className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></div>
									<p>
										<strong>Legal Review:</strong> Have a
										lawyer review your terms before
										publishing
									</p>
								</div>
								<div className='flex items-start gap-2'>
									<div className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></div>
									<p>
										<strong>Regular Updates:</strong> Review
										and update your terms regularly
									</p>
								</div>
								<div className='flex items-start gap-2'>
									<div className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></div>
									<p>
										<strong>Clear Display:</strong> Make
										terms easily accessible on your website
									</p>
								</div>
								<div className='flex items-start gap-2'>
									<div className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></div>
									<p>
										<strong>User Acceptance:</strong>{" "}
										Require users to accept terms before
										using your service
									</p>
								</div>
							</CardContent>
						</Card>
					</div>

					{/* Results Section */}
					<div className='space-y-6'>
						{generatedTerms && (
							<Card>
								<CardHeader>
									<CardTitle className='flex items-center justify-between'>
										Generated Terms & Conditions
										<div className='flex gap-2'>
											<Button
												onClick={copyToClipboard}
												size='sm'
												variant='outline'>
												{copied ? (
													<Check className='w-4 h-4 mr-2' />
												) : (
													<Copy className='w-4 h-4 mr-2' />
												)}
												{copied ? "Copied!" : "Copy"}
											</Button>
											<Button
												onClick={downloadTerms}
												size='sm'>
												<Download className='w-4 h-4 mr-2' />
												Download
											</Button>
										</div>
									</CardTitle>
									<CardDescription>
										Your customized terms and conditions
										document
									</CardDescription>
								</CardHeader>
								<CardContent>
									<Textarea
										value={generatedTerms}
										readOnly
										className='font-mono text-sm h-96'
									/>
								</CardContent>
							</Card>
						)}

						{!generatedTerms && (
							<Card>
								<CardContent className='text-center py-12'>
									<FileText className='w-12 h-12 text-gray-400 mx-auto mb-4' />
									<h3 className='text-lg font-medium text-gray-900 mb-2'>
										No Terms Generated Yet
									</h3>
									<p className='text-gray-500'>
										Fill in your business information to
										generate terms and conditions
									</p>
								</CardContent>
							</Card>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
