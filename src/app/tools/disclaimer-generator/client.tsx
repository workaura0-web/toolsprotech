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
import {
	Copy,
	Download,
	Check,
	FileText,
	Shield,
	AlertTriangle,
	AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { copyTextToClipboard } from "@/lib/clipboard";
import {
	buildDisclaimerText,
	type DisclaimerData,
} from "@/lib/disclaimer-generator";

export default function DisclaimerGenerator() {
	const [formData, setFormData] = useState<DisclaimerData>({
		companyName: "",
		websiteUrl: "",
		contactEmail: "",
		disclaimerType: "general",
		hasAffiliate: false,
		hasMedical: false,
		hasFinancial: false,
		hasLegal: false,
		hasEducational: false,
		hasPersonalOpinions: false,
		hasExternalLinks: false,
		hasAccuracy: false,
		hasAvailability: false,
	});

	const [generatedDisclaimer, setGeneratedDisclaimer] = useState("");
	const [copied, setCopied] = useState(false);
	const [formError, setFormError] = useState("");

	const generateDisclaimer = () => {
		const company = formData.companyName.trim();
		const website = formData.websiteUrl.trim();

		if (!company || !website) {
			const msg = "Please fill in Company/Website Name and Website URL.";
			setFormError(msg);
			toast.error("Missing Information", {
				description: msg,
			});
			return;
		}

		setFormError("");

		const currentDate = new Date().toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
		});

		const disclaimer = buildDisclaimerText(formData, currentDate);
		setGeneratedDisclaimer(disclaimer);
		toast.success("Disclaimer generated successfully");
	};

	const copyToClipboard = async () => {
		const ok = await copyTextToClipboard(generatedDisclaimer);
		if (ok) {
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
			toast.success("Disclaimer copied to clipboard");
		} else {
			toast.error("Failed to copy to clipboard");
		}
	};

	const downloadDisclaimer = () => {
		const blob = new Blob([generatedDisclaimer], { type: "text/plain" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${formData.companyName.replace(
			/\s+/g,
			"_"
		)}_Disclaimer.txt`;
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
						Disclaimer Generator
					</h1>
					<p className='text-gray-600'>
						Create professional disclaimers to protect your website
						and business
					</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
					{/* Input Section */}
					<div className='space-y-6'>
						<Card>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<FileText className='w-5 h-5' />
									Basic Information
								</CardTitle>
								<CardDescription>
									Enter your website details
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
										Contact Email (Optional)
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
									<Label htmlFor='disclaimer-type'>
										Disclaimer Type
									</Label>
									<Select
										value={formData.disclaimerType}
										onValueChange={(value) =>
											setFormData({
												...formData,
												disclaimerType: value,
											})
										}>
										<SelectTrigger>
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='general'>
												General Website
											</SelectItem>
											<SelectItem value='blog'>
												Blog/Content Site
											</SelectItem>
											<SelectItem value='ecommerce'>
												E-commerce
											</SelectItem>
											<SelectItem value='service'>
												Service Provider
											</SelectItem>
											<SelectItem value='educational'>
												Educational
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
									Disclaimer Sections
								</CardTitle>
								<CardDescription>
									Select the sections to include in your
									disclaimer
								</CardDescription>
							</CardHeader>
							<CardContent className='space-y-4'>
								<div className='grid grid-cols-1 gap-3'>
									<div className='flex items-center space-x-2'>
										<Checkbox
											id='accuracy'
											checked={formData.hasAccuracy}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasAccuracy:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='accuracy'>
											Information accuracy disclaimer
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='availability'
											checked={formData.hasAvailability}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasAvailability:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='availability'>
											Website availability disclaimer
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='external-links'
											checked={formData.hasExternalLinks}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasExternalLinks:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='external-links'>
											External links disclaimer
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='affiliate'
											checked={formData.hasAffiliate}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasAffiliate:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='affiliate'>
											Affiliate links disclaimer
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='personal-opinions'
											checked={
												formData.hasPersonalOpinions
											}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasPersonalOpinions:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='personal-opinions'>
											Personal opinions disclaimer
										</Label>
									</div>

									<div className='flex items-center space-x-2'>
										<Checkbox
											id='educational'
											checked={formData.hasEducational}
											onCheckedChange={(checked) =>
												setFormData({
													...formData,
													hasEducational:
														checked as boolean,
												})
											}
										/>
										<Label htmlFor='educational'>
											Educational content disclaimer
										</Label>
									</div>
								</div>

								<div className='border-t pt-4'>
									<h4 className='font-medium mb-3 text-red-600 flex items-center gap-2'>
										<AlertTriangle className='w-4 h-4' />
										Professional Advice Disclaimers
									</h4>
									<div className='grid grid-cols-1 gap-3'>
										<div className='flex items-center space-x-2'>
											<Checkbox
												id='medical'
												checked={formData.hasMedical}
												onCheckedChange={(checked) =>
													setFormData({
														...formData,
														hasMedical:
															checked as boolean,
													})
												}
											/>
											<Label htmlFor='medical'>
												Medical advice disclaimer
											</Label>
										</div>

										<div className='flex items-center space-x-2'>
											<Checkbox
												id='financial'
												checked={formData.hasFinancial}
												onCheckedChange={(checked) =>
													setFormData({
														...formData,
														hasFinancial:
															checked as boolean,
													})
												}
											/>
											<Label htmlFor='financial'>
												Financial advice disclaimer
											</Label>
										</div>

										<div className='flex items-center space-x-2'>
											<Checkbox
												id='legal'
												checked={formData.hasLegal}
												onCheckedChange={(checked) =>
													setFormData({
														...formData,
														hasLegal:
															checked as boolean,
													})
												}
											/>
											<Label htmlFor='legal'>
												Legal advice disclaimer
											</Label>
										</div>
									</div>
								</div>

								{formError && (
									<div className='rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 flex items-center gap-2'>
										<AlertCircle className='w-4 h-4 shrink-0 text-red-600' />
										<span>{formError}</span>
									</div>
								)}
								<Button
									type='button'
									onClick={generateDisclaimer}
									className='w-full'>
									Generate Disclaimer
								</Button>
							</CardContent>
						</Card>

						{/* Warning */}
						<Card className='border-orange-200 bg-orange-50'>
							<CardHeader>
								<CardTitle className='flex items-center gap-2 text-orange-800'>
									<AlertTriangle className='w-5 h-5' />
									Important Legal Notice
								</CardTitle>
							</CardHeader>
							<CardContent className='space-y-3 text-sm text-orange-700'>
								<p>
									<strong>
										This tool provides general disclaimer
										templates only.
									</strong>
								</p>
								<p>
									• Consult with a qualified attorney for
									legal advice
								</p>
								<p>• Laws vary by jurisdiction and industry</p>
								<p>
									• Review and customize the disclaimer for
									your specific needs
								</p>
								<p>
									• Update your disclaimer regularly as your
									business evolves
								</p>
							</CardContent>
						</Card>
					</div>

					{/* Results Section */}
					<div className='space-y-6'>
						{generatedDisclaimer && (
							<Card>
								<CardHeader>
									<CardTitle className='flex items-center justify-between'>
										Generated Disclaimer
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
												onClick={downloadDisclaimer}
												size='sm'>
												<Download className='w-4 h-4 mr-2' />
												Download
											</Button>
										</div>
									</CardTitle>
									<CardDescription>
										Your customized disclaimer document
									</CardDescription>
								</CardHeader>
								<CardContent>
									<Textarea
										value={generatedDisclaimer}
										readOnly
										className='font-mono text-sm h-96'
									/>
								</CardContent>
							</Card>
						)}

						{!generatedDisclaimer && (
							<Card>
								<CardContent className='text-center py-12'>
									<FileText className='w-12 h-12 text-gray-400 mx-auto mb-4' />
									<h3 className='text-lg font-medium text-gray-900 mb-2'>
										No Disclaimer Generated Yet
									</h3>
									<p className='text-gray-500'>
										Fill in your information to generate a
										disclaimer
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
