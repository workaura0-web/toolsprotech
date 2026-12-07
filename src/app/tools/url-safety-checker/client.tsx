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
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
	Shield,
	AlertTriangle,
	CheckCircle,
	ExternalLink,
	Globe,
} from "lucide-react";
import { toast } from "sonner";
import { analyzeUrlSafety, type SafetyResult } from "@/lib/url-safety";

export default function URLSafetyChecker() {
	const [url, setUrl] = useState("");
	const [isChecking, setIsChecking] = useState(false);
	const [result, setResult] = useState<SafetyResult | null>(null);

	const checkURL = async () => {
		if (!url.trim()) {
			toast.error("Please enter a URL to check");
			return;
		}

		setIsChecking(true);
		try {
			const nextResult = analyzeUrlSafety(url);
			setResult(nextResult);
			toast.success("URL safety check completed!");
		} catch {
			toast.error("Please enter a valid URL");
		} finally {
			setIsChecking(false);
		}
	};

	const getStatusColor = (status: string) => {
		switch (status) {
			case "safe":
				return "text-green-600";
			case "suspicious":
				return "text-yellow-600";
			case "dangerous":
				return "text-red-600";
			default:
				return "text-gray-600";
		}
	};

	const getStatusIcon = (status: string) => {
		switch (status) {
			case "safe":
				return <CheckCircle className='h-5 w-5 text-green-600' />;
			case "suspicious":
				return <AlertTriangle className='h-5 w-5 text-yellow-600' />;
			case "dangerous":
				return <AlertTriangle className='h-5 w-5 text-red-600' />;
			default:
				return <Shield className='h-5 w-5 text-gray-600' />;
		}
	};

	const safeHref =
		result && /^https?:\/\//i.test(result.url) ? result.url : undefined;

	return (
		<div className='container mx-auto px-4 py-8'>
			<div className='max-w-4xl mx-auto'>
				<div className='text-center mb-8'>
					<h1 className='text-4xl font-bold mb-4'>
						URL Safety Checker
					</h1>
					<p className='text-xl text-muted-foreground'>
						Check if a website is safe to visit before clicking
					</p>
				</div>

				<div className='grid gap-6 lg:grid-cols-2'>
					<Card>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Globe className='h-5 w-5' />
								URL to Check
							</CardTitle>
							<CardDescription>
								Enter any website URL to analyze its safety
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							<div>
								<Label htmlFor='url'>Website URL</Label>
								<Input
									id='url'
									placeholder='https://example.com or example.com'
									value={url}
									onChange={(e) => setUrl(e.target.value)}
								/>
								<p className='text-xs text-muted-foreground mt-1'>
									Enter the full URL or just the domain name
								</p>
							</div>

							<Button
								type='button'
								onClick={checkURL}
								disabled={isChecking || !url.trim()}
								className='w-full'>
								{isChecking ? (
									<>
										<Shield className='h-4 w-4 mr-2 animate-pulse' />
										Checking Safety...
									</>
								) : (
									<>
										<Shield className='h-4 w-4 mr-2' />
										Check URL Safety
									</>
								)}
							</Button>

							{isChecking && (
								<div className='space-y-2'>
									<div className='flex items-center justify-between text-sm'>
										<span>Analyzing URL...</span>
										<span>Please wait</span>
									</div>
									<Progress
										value={50}
										className='animate-pulse'
									/>
								</div>
							)}
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Shield className='h-5 w-5' />
								Safety Report
							</CardTitle>
							<CardDescription>
								Detailed security analysis of the URL
							</CardDescription>
						</CardHeader>
						<CardContent>
							{result ? (
								<div className='space-y-6'>
									<div className='text-center'>
										<div className='flex items-center justify-center gap-2 mb-2'>
											{getStatusIcon(result.status)}
											<span
												className={`text-2xl font-bold ${getStatusColor(
													result.status
												)}`}>
												{result.score}/100
											</span>
										</div>
										<Badge
											variant={
												result.status === "safe"
													? "default"
													: "destructive"
											}
											className='mb-2'>
											{result.status.toUpperCase()}
										</Badge>
										<p className='text-sm text-muted-foreground'>
											Safety Score
										</p>
									</div>

									<div className='space-y-3'>
										<h4 className='font-medium'>
											Security Checks:
										</h4>
										<div className='space-y-2 text-sm'>
											<div className='flex items-center gap-2'>
												{result.checks.https ? (
													<CheckCircle className='h-4 w-4 text-green-600' />
												) : (
													<AlertTriangle className='h-4 w-4 text-red-600' />
												)}
												<span>HTTPS Encryption</span>
											</div>
											<div className='flex items-center gap-2'>
												{result.checks.validDomain ? (
													<CheckCircle className='h-4 w-4 text-green-600' />
												) : (
													<AlertTriangle className='h-4 w-4 text-red-600' />
												)}
												<span>
													{result.isIPHost
														? "Uses Raw IP Address (Not a Domain)"
														: "Valid Domain Format"}
												</span>
											</div>
											<div className='flex items-center gap-2'>
												{result.checks
													.noSuspiciousKeywords ? (
													<>
														<CheckCircle className='h-4 w-4 text-green-600' />
														<span>
															No Suspicious Keywords
														</span>
													</>
												) : (
													<>
														<AlertTriangle className='h-4 w-4 text-red-600' />
														<span className='text-red-700 font-medium'>
															Suspicious Keywords Found ({result.matchedKeywords.join(", ")})
														</span>
													</>
												)}
											</div>
											<div className='flex items-center gap-2'>
												{result.checks
													.notBlacklisted ? (
													<CheckCircle className='h-4 w-4 text-green-600' />
												) : (
													<AlertTriangle className='h-4 w-4 text-red-600' />
												)}
												<span>Not Blacklisted</span>
											</div>
										</div>
									</div>

									{result.warnings.length > 0 && (
										<div className='space-y-2'>
											<h4 className='font-medium text-red-700'>
												Warnings:
											</h4>
											<ul className='space-y-1 text-sm text-red-600'>
												{result.warnings.map(
													(warning, index) => (
														<li
															key={index}
															className='flex items-start gap-2'>
															<AlertTriangle className='h-3 w-3 mt-1 flex-shrink-0' />
															<span>
																{warning}
															</span>
														</li>
													)
												)}
											</ul>
										</div>
									)}

									<div className='flex gap-2'>
										{result.status === "safe" && safeHref && (
											<Button asChild className='flex-1'>
												<a
													href={safeHref}
													target='_blank'
													rel='noopener noreferrer'>
													<ExternalLink className='h-4 w-4 mr-2' />
													Visit Safely
												</a>
											</Button>
										)}
										<Button
											type='button'
											onClick={() => setResult(null)}
											variant='outline'
											className='flex-1'>
											Check Another URL
										</Button>
									</div>
								</div>
							) : (
								<div className='text-center py-12 text-muted-foreground'>
									<Shield className='h-12 w-12 mx-auto mb-4 opacity-50' />
									<p>Enter a URL to see safety analysis</p>
								</div>
							)}
						</CardContent>
					</Card>
				</div>

				<Card className='mt-6'>
					<CardHeader>
						<CardTitle>Online Safety Tips</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='grid md:grid-cols-2 gap-6'>
							<div>
								<h4 className='font-medium mb-3'>
									Red Flags to Watch For:
								</h4>
								<ul className='space-y-2 text-sm text-muted-foreground'>
									<li>
										• URLs with suspicious keywords or
										misspellings
									</li>
									<li>
										• Non-HTTPS websites requesting personal
										info
									</li>
									<li>
										• Shortened URLs from unknown sources
									</li>
									<li>
										• Urgent messages demanding immediate
										action
									</li>
									<li>
										• Offers that seem too good to be true
									</li>
								</ul>
							</div>
							<div>
								<h4 className='font-medium mb-3'>
									Best Practices:
								</h4>
								<ul className='space-y-2 text-sm text-muted-foreground'>
									<li>
										• Always verify URLs before clicking
									</li>
									<li>
										• Look for HTTPS and valid certificates
									</li>
									<li>• Use reputable antivirus software</li>
									<li>
										• Keep browsers and security tools
										updated
									</li>
									<li>• When in doubt, don&apos;t click</li>
								</ul>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
