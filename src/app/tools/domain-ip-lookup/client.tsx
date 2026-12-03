"use client";

import type React from "react";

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
import {
	Globe,
	Server,
	Search,
	AlertCircle,
	Copy,
	ShieldAlert,
} from "lucide-react";
import { toast } from "sonner";
import { isValidDomain } from "@/lib/validation";
import { copyTextToClipboard } from "@/lib/clipboard";
import LogoLoader from "@/components/logo-loader";

interface IPInfo {
	domain?: string;
	ipAddress: string;
	originAvailable?: boolean;
	ipRole?: string;
	ipVersion: string;
	asn: string;
	organization?: string;
	isCdnProxy?: boolean;
	cdnProvider?: string | null;
	note?: string;
	dnsRecords?: Array<{
		type: number;
		data: string;
		ttl: number;
	}>;
}

export default function DomainIPLookup() {
	const [domain, setDomain] = useState("");
	const [loading, setLoading] = useState(false);
	const [ipInfo, setIpInfo] = useState<IPInfo | null>(null);
	const [error, setError] = useState("");

	const lookupDomainIP = async () => {
		if (!domain.trim()) {
			setError("Please enter a domain name");
			return;
		}

		const cleanDomain = domain
			.trim()
			.toLowerCase()
			.replace(/^https?:\/\//, "")
			.replace(/^www\./, "")
			.split("/")[0]
			.split("?")[0]
			.split("#")[0];

		if (!isValidDomain(cleanDomain)) {
			setError("Please enter a valid domain name (e.g., example.com or sub.example.com)");
			return;
		}

		setLoading(true);
		setError("");
		setIpInfo(null);

		try {
			const response = await fetch(
				`/api/ip-lookup?domain=${encodeURIComponent(cleanDomain)}`,
				{
					method: "GET",
					headers: {
						Accept: "application/json",
					},
					signal: AbortSignal.timeout(15000),
				}
			);

			if (!response.ok) {
				const errorData = await response.json().catch(() => ({}));
				throw new Error(
					errorData.error ||
						`HTTP ${response.status}: ${response.statusText}`
				);
			}

			const data = await response.json();

			if (data.error) {
				throw new Error(data.error);
			}

			setIpInfo(data);
			if (data.ipAddress === "IP unavailable") {
				toast.info("IP unavailable", {
					description: data.note || `No public DNS A records were returned for ${cleanDomain}.`,
				});
			} else if (data.isCdnProxy) {
				toast.success("CDN edge IP retrieved!", {
					description: `${data.ipRole || `CDN edge IP — ${data.cdnProvider || "CDN"}`} resolved for ${cleanDomain}`,
				});
			} else {
				toast.success("IP information retrieved!", {
					description: `Resolved origin IP (${data.ipAddress}) for ${cleanDomain}`,
				});
			}
		} catch (err) {
			const errorMessage =
				err instanceof Error
					? err.message
					: "Failed to retrieve IP information. Please try again.";
			setError(errorMessage);
			toast.error("Error", {
				description: errorMessage,
			});
		} finally {
			setLoading(false);
		}
	};

	const copyToClipboard = async (text: string) => {
		const ok = await copyTextToClipboard(text);
		if (ok) {
			toast.success("IP address copied to clipboard.");
		} else {
			toast.error("Unable to copy IP address.");
		}
	};

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") {
			lookupDomainIP();
		}
	};

	const getDNSRecordType = (type: number): string => {
		const types: { [key: number]: string } = {
			1: "A",
			2: "NS",
			5: "CNAME",
			6: "SOA",
			15: "MX",
			16: "TXT",
			28: "AAAA",
		};
		return types[type] || `Type ${type}`;
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4'>
			<div className='max-w-4xl mx-auto'>
				<div className='text-center mb-8'>
					<h1 className='text-4xl font-bold text-gray-900 mb-4'>
						Domain IP Lookup
					</h1>
					<p className='text-xl text-gray-600'>
						Resolve authoritative DNS IP addresses, ASN ownership, and DNS records
					</p>
				</div>

				<Card className='mb-6'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<Globe className='w-5 h-5' />
							IP Address Lookup
						</CardTitle>
						<CardDescription>
							Enter a domain or subdomain to inspect its authoritative IP address, ASN, and DNS records
						</CardDescription>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div>
							<Label htmlFor='domain'>Domain Name</Label>
							<div className='flex gap-2 mt-1'>
								<Input
									id='domain'
									value={domain}
									onChange={(e) => setDomain(e.target.value)}
									onKeyDown={handleKeyPress}
									placeholder='iana.org'
									className='flex-1'
								/>
								<Button
									type='button'
									onClick={lookupDomainIP}
									disabled={loading}>
									{loading ? (
										<LogoLoader variant='compact' label='Looking up...' />
									) : (
										<>
											<Search className='w-4 h-4 mr-2' />
											Lookup
										</>
									)}
								</Button>
							</div>
							{error && (
								<p className='text-red-500 text-sm mt-2 flex items-center gap-1'>
									<AlertCircle className='w-4 h-4 shrink-0' />
									{error}
								</p>
							)}
						</div>
					</CardContent>
				</Card>

				{loading && (
					<Card className='mb-6'>
						<CardContent className='py-6'>
							<LogoLoader variant='inline' label='Querying authoritative DNS nameservers...' />
						</CardContent>
					</Card>
				)}

				{ipInfo && (
					<div className='space-y-6'>
						{ipInfo.ipAddress === "IP unavailable" ? (
							<div className='rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 flex items-start gap-3'>
								<ShieldAlert className='w-5 h-5 text-amber-600 shrink-0 mt-0.5' />
								<div>
									<p className='font-semibold'>No Public DNS A Records</p>
									<p className='mt-1 text-xs leading-relaxed text-amber-800'>
										{ipInfo.note ||
											"IP unavailable — no public DNS A records were returned for this domain."}
									</p>
								</div>
							</div>
						) : ipInfo.isCdnProxy ? (
							<div className='rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900 flex items-start gap-3'>
								<ShieldAlert className='w-5 h-5 text-blue-600 shrink-0 mt-0.5' />
								<div>
									<p className='font-semibold'>
										{ipInfo.ipRole || `CDN edge IP — ${ipInfo.cdnProvider || "Edge Network"}`}
									</p>
									<p className='mt-1 text-xs leading-relaxed text-blue-800'>
										{ipInfo.note ||
											`Public DNS routes through ${ipInfo.cdnProvider || "a CDN proxy"}, so the A record IP(s) shown are CDN edge addresses alongside the authoritative nameservers below.`}
									</p>
								</div>
							</div>
						) : null}

						<Card>
							<CardHeader>
								<CardTitle className='flex items-center gap-2'>
									<Server className='w-5 h-5' />
									DNS &amp; Network Details
								</CardTitle>
							</CardHeader>
							<CardContent className='space-y-5'>
								<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
									<div>
										<Label className='text-sm font-medium text-gray-500'>
											Domain
										</Label>
										<p className='text-lg font-semibold mt-0.5'>
											{ipInfo.domain}
										</p>
									</div>

									<div>
										<Label className='text-sm font-medium text-gray-500'>
											Resolved IP Address
										</Label>
										<div className='flex flex-wrap items-center gap-2 mt-0.5'>
											<p className='text-lg font-mono bg-gray-100 px-3 py-1 rounded'>
												{ipInfo.ipAddress}
											</p>
											{ipInfo.ipAddress !== "IP unavailable" && (
												<Badge variant={ipInfo.isCdnProxy ? "secondary" : "default"}>
													{ipInfo.ipRole ||
														(ipInfo.isCdnProxy
															? `CDN edge IP — ${ipInfo.cdnProvider || "CDN"}`
															: "Origin IP")}
												</Badge>
											)}
											{ipInfo.ipAddress !== "IP unavailable" && (
												<Button
													type='button'
													size='sm'
													variant='outline'
													aria-label='Copy IP address'
													onClick={() =>
														copyToClipboard(
															ipInfo.ipAddress
														)
													}>
													<Copy className='w-3 h-3' />
												</Button>
											)}
										</div>
									</div>

									<div>
										<Label className='text-sm font-medium text-gray-500'>
											IP Version
										</Label>
										<div className='mt-1'>
											<Badge variant='secondary'>
												{ipInfo.ipVersion}
											</Badge>
										</div>
									</div>

									<div>
										<Label className='text-sm font-medium text-gray-500'>
											ASN
										</Label>
										<p className='text-lg mt-0.5'>{ipInfo.asn}</p>
									</div>

									<div>
										<Label className='text-sm font-medium text-gray-500'>
											Network Organization
										</Label>
										<p className='text-lg mt-0.5'>
											{ipInfo.organization || "Unavailable"}
										</p>
									</div>

									<div>
										<Label className='text-sm font-medium text-gray-500'>
											IP Classification
										</Label>
										<p className='text-lg mt-0.5'>
											{ipInfo.ipAddress === "IP unavailable"
												? "No public A record"
												: ipInfo.ipRole ||
													(ipInfo.isCdnProxy
														? `CDN edge IP — ${ipInfo.cdnProvider}`
														: "Origin IP (Direct Authoritative Host)")}
										</p>
									</div>
								</div>

								{ipInfo.dnsRecords &&
									ipInfo.dnsRecords.length > 0 && (
										<div>
											<Label className='text-sm font-medium text-gray-500'>
												DNS Records
											</Label>
											<div className='space-y-2 mt-1.5'>
												{ipInfo.dnsRecords.map(
													(record, index) => (
														<div
															key={index}
															className='text-sm bg-gray-50 p-2.5 rounded font-mono'>
															<span className='font-semibold'>
																{getDNSRecordType(
																	record.type
																)}
																:
															</span>{" "}
															{record.data}
															<span className='text-gray-500 ml-2 font-sans'>
																(TTL:{" "}
																{record.ttl}s)
															</span>
														</div>
													)
												)}
											</div>
										</div>
									)}
							</CardContent>
						</Card>
					</div>
				)}

				<Card className='mt-6'>
					<CardHeader>
						<CardTitle>Understanding DNS &amp; IP Lookup Results</CardTitle>
					</CardHeader>
					<CardContent>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600'>
							<div>
								<h4 className='font-semibold text-gray-900 mb-2'>
									DNS Resolution Behavior
								</h4>
								<ul className='space-y-1'>
									<li>
										• <strong>Authoritative A Records:</strong>{" "}
										Queried directly from the domain&apos;s nameservers
									</li>
									<li>
										• <strong>IPv4 vs IPv6:</strong>{" "}
										32-bit dotted vs 128-bit hex addresses
									</li>
									<li>
										• <strong>ASN:</strong>{" "}
										Autonomous System Number identifying the network operator
									</li>
								</ul>
							</div>
							<div>
								<h4 className='font-semibold text-gray-900 mb-2'>
									CDN &amp; Edge Proxy Detection
								</h4>
								<ul className='space-y-1'>
									<li>
										• Domains behind CDNs publish edge A records, labelled as CDN edge IP
									</li>
									<li>
										• Authoritative nameservers (NS) and all public A records are listed together
									</li>
									<li>
										• Private and loopback IP ranges are blocked for safety
									</li>
								</ul>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
