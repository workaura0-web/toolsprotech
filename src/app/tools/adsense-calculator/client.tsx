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
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { DollarSign, Calculator, TrendingUp, BarChart3 } from "lucide-react";
import { toast } from "sonner";
import CurrencySelector from "@/components/currency-selector";
import { useDisplayCurrency } from "@/hooks/use-display-currency";
import { formatCurrencyAmount, getDisplayCurrencyMeta } from "@/lib/currency";

interface RevenueCalculation {
	dailyRevenue: number;
	weeklyRevenue: number;
	monthlyRevenue: number;
	yearlyRevenue: number;
	ctr: number;
	cpc: number;
	rpm: number;
	impressions: number;
	clicks: number;
}

export default function AdSenseCalculator() {
	const { currency, setCurrency } = useDisplayCurrency();
	const currencyMeta = getDisplayCurrencyMeta(currency);
	const [pageViews, setPageViews] = useState("");
	const [ctr, setCtr] = useState("");
	const [cpc, setCpc] = useState("");
	const [niche, setNiche] = useState("");
	const [trafficTier, setTrafficTier] = useState("");
	const [formError, setFormError] = useState("");
	const [calculation, setCalculation] = useState<RevenueCalculation | null>(
		null
	);

	const niches = [
		{ value: "finance", label: "Finance & Insurance", multiplier: 1.5 },
		{ value: "health", label: "Health & Medical", multiplier: 1.3 },
		{ value: "technology", label: "Technology", multiplier: 1.2 },
		{ value: "business", label: "Business", multiplier: 1.1 },
		{ value: "education", label: "Education", multiplier: 1.0 },
		{ value: "lifestyle", label: "Lifestyle", multiplier: 0.9 },
		{ value: "entertainment", label: "Entertainment", multiplier: 0.8 },
		{ value: "gaming", label: "Gaming", multiplier: 0.7 },
		{ value: "general", label: "General", multiplier: 0.8 },
	];

	const trafficTiers = [
		{ value: "tier-1", label: "Tier 1 — High CPC (1.0x)", multiplier: 1.0 },
		{ value: "tier-2", label: "Tier 2 — Standard CPC (0.8x)", multiplier: 0.8 },
		{ value: "tier-3", label: "Tier 3 — Developing CPC (0.5x)", multiplier: 0.5 },
		{ value: "global", label: "General Global Mix (0.7x)", multiplier: 0.7 },
	];

	const calculateRevenue = () => {
		const views = Number.parseFloat(pageViews);
		const clickRate = Number.parseFloat(ctr);
		const costPerClick = Number.parseFloat(cpc);

		if (
			!pageViews.trim() ||
			Number.isNaN(views) ||
			views <= 0 ||
			!ctr.trim() ||
			Number.isNaN(clickRate) ||
			clickRate <= 0 ||
			clickRate > 100 ||
			!cpc.trim() ||
			Number.isNaN(costPerClick) ||
			costPerClick <= 0
		) {
			const msg =
				`Please enter valid positive numbers for Daily Page Views, CTR (0–100%), and CPC (${currencyMeta.symbol}).`;
			setFormError(msg);
			setCalculation(null);
			toast.error("Invalid Input", {
				description: msg,
			});
			return;
		}

		setFormError("");

		// Apply niche and traffic tier multipliers
		const nicheMultiplier =
			niches.find((n) => n.value === niche)?.multiplier || 1.0;
		const tierMultiplier =
			trafficTiers.find((t) => t.value === trafficTier)?.multiplier || 1.0;

		const adjustedCPC = costPerClick * nicheMultiplier * tierMultiplier;
		const adjustedCTR = clickRate;

		// Calculate daily metrics
		const dailyImpressions = views;
		const dailyClicks = (dailyImpressions * adjustedCTR) / 100;
		const dailyRevenue = dailyClicks * adjustedCPC;
		const rpm = (dailyRevenue / dailyImpressions) * 1000;

		const result: RevenueCalculation = {
			dailyRevenue: dailyRevenue,
			weeklyRevenue: dailyRevenue * 7,
			monthlyRevenue: dailyRevenue * 30,
			yearlyRevenue: dailyRevenue * 365,
			ctr: adjustedCTR,
			cpc: adjustedCPC,
			rpm: rpm,
			impressions: dailyImpressions,
			clicks: dailyClicks,
		};

		setCalculation(result);
		toast("Revenue calculated!", {
			description: `Estimated daily revenue: ${formatCurrencyAmount(
				dailyRevenue,
				currency,
				{ minimumFractionDigits: 2, maximumFractionDigits: 2 }
			)}`,
		});
	};

	const resetCalculator = () => {
		setPageViews("");
		setCtr("");
		setCpc("");
		setNiche("");
		setTrafficTier("");
		setFormError("");
		setCalculation(null);
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4'>
			<div className='max-w-6xl mx-auto'>
				<div className='text-center mb-8'>
					<h1 className='text-4xl font-bold text-gray-900 mb-4'>
						AdSense Revenue Calculator
					</h1>
					<p className='text-xl text-gray-600'>
						Estimate your potential AdSense earnings
					</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
					{/* Input Section */}
					<Card>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<Calculator className='w-5 h-5' />
								Revenue Calculator
							</CardTitle>
							<CardDescription>
								Enter your website metrics to estimate AdSense
								revenue
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							<CurrencySelector
								value={currency}
								onChange={setCurrency}
								label='Currency'
							/>

							<div>
								<Label htmlFor='pageviews'>
									Daily Page Views *
								</Label>
								<Input
									id='pageviews'
									type='number'
									min='1'
									value={pageViews}
									onChange={(e) => {
										setPageViews(e.target.value);
										if (formError) setFormError("");
									}}
									placeholder='e.g., 10000'
								/>
							</div>

							<div>
								<Label htmlFor='ctr'>
									CTR (Click Through Rate) % *
								</Label>
								<Input
									id='ctr'
									type='number'
									min='0.01'
									max='100'
									step='0.1'
									value={ctr}
									onChange={(e) => {
										setCtr(e.target.value);
										if (formError) setFormError("");
									}}
									placeholder='e.g., 2.0'
								/>
							</div>

							<div>
								<Label htmlFor='cpc'>
									CPC (Cost Per Click) ({currencyMeta.symbol}) *
								</Label>
								<Input
									id='cpc'
									type='number'
									min='0.01'
									step='0.01'
									value={cpc}
									onChange={(e) => {
										setCpc(e.target.value);
										if (formError) setFormError("");
									}}
									placeholder='e.g., 0.50'
								/>
							</div>

							{formError && (
								<div
									role='alert'
									className='rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700'>
									{formError}
								</div>
							)}

							<div>
								<Label htmlFor='niche'>Website Niche</Label>
								<Select value={niche} onValueChange={setNiche}>
									<SelectTrigger>
										<SelectValue placeholder='Select your niche' />
									</SelectTrigger>
									<SelectContent>
										{niches.map((n) => (
											<SelectItem
												key={n.value}
												value={n.value}>
												{n.label}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div>
								<Label htmlFor='traffic-tier'>
									Traffic Tier
								</Label>
								<Select
									value={trafficTier}
									onValueChange={setTrafficTier}>
									<SelectTrigger id='traffic-tier'>
										<SelectValue placeholder='Select traffic tier' />
									</SelectTrigger>
									<SelectContent>
										{trafficTiers.map((t) => (
											<SelectItem
												key={t.value}
												value={t.value}>
												{t.label}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div className='flex gap-2'>
								<Button
									type='button'
									onClick={calculateRevenue}
									className='flex-1'>
									<DollarSign className='w-4 h-4 mr-2' />
									Calculate Revenue
								</Button>
								<Button
									type='button'
									onClick={resetCalculator}
									variant='outline'>
									Reset
								</Button>
							</div>
						</CardContent>
					</Card>

					{/* Results Section */}
					<Card>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<TrendingUp className='w-5 h-5' />
								Revenue Estimates
							</CardTitle>
							<CardDescription>
								Projected AdSense earnings based on your inputs
							</CardDescription>
						</CardHeader>
						<CardContent>
							{calculation ? (
								<div className='space-y-6'>
									{/* Revenue Breakdown */}
									<div className='grid grid-cols-2 gap-4'>
										<div className='text-center p-4 bg-green-50 rounded-lg'>
											<div className='text-2xl font-bold text-green-600'>
												{formatCurrencyAmount(
													calculation.dailyRevenue,
													currency,
													{
														minimumFractionDigits: 2,
														maximumFractionDigits: 2,
													}
												)}
											</div>
											<div className='text-sm text-gray-600'>
												Daily
											</div>
										</div>
										<div className='text-center p-4 bg-blue-50 rounded-lg'>
											<div className='text-2xl font-bold text-blue-600'>
												{formatCurrencyAmount(
													calculation.weeklyRevenue,
													currency,
													{
														minimumFractionDigits: 2,
														maximumFractionDigits: 2,
													}
												)}
											</div>
											<div className='text-sm text-gray-600'>
												Weekly
											</div>
										</div>
										<div className='text-center p-4 bg-purple-50 rounded-lg'>
											<div className='text-2xl font-bold text-purple-600'>
												{formatCurrencyAmount(
													calculation.monthlyRevenue,
													currency,
													{
														minimumFractionDigits: 2,
														maximumFractionDigits: 2,
													}
												)}
											</div>
											<div className='text-sm text-gray-600'>
												Monthly
											</div>
										</div>
										<div className='text-center p-4 bg-orange-50 rounded-lg'>
											<div className='text-2xl font-bold text-orange-600'>
												{formatCurrencyAmount(
													calculation.yearlyRevenue,
													currency,
													{
														minimumFractionDigits: 2,
														maximumFractionDigits: 2,
													}
												)}
											</div>
											<div className='text-sm text-gray-600'>
												Yearly
											</div>
										</div>
									</div>

									{/* Metrics */}
									<div className='space-y-3'>
										<div className='flex justify-between items-center'>
											<Label className='text-sm font-medium text-gray-500'>
												Daily Impressions
											</Label>
											<span className='font-semibold'>
												{calculation.impressions.toLocaleString()}
											</span>
										</div>
										<div className='flex justify-between items-center'>
											<Label className='text-sm font-medium text-gray-500'>
												Daily Clicks
											</Label>
											<span className='font-semibold'>
												{calculation.clicks.toFixed(0)}
											</span>
										</div>
										<div className='flex justify-between items-center'>
											<Label className='text-sm font-medium text-gray-500'>
												CTR
											</Label>
											<span className='font-semibold'>
												{calculation.ctr.toFixed(2)}%
											</span>
										</div>
										<div className='flex justify-between items-center'>
											<Label className='text-sm font-medium text-gray-500'>
												CPC
											</Label>
											<span className='font-semibold'>
												{formatCurrencyAmount(
													calculation.cpc,
													currency,
													{
														minimumFractionDigits: 2,
														maximumFractionDigits: 2,
													}
												)}
											</span>
										</div>
										<div className='flex justify-between items-center'>
											<Label className='text-sm font-medium text-gray-500'>
												RPM
											</Label>
											<span className='font-semibold'>
												{formatCurrencyAmount(
													calculation.rpm,
													currency,
													{
														minimumFractionDigits: 2,
														maximumFractionDigits: 2,
													}
												)}
											</span>
										</div>
									</div>
								</div>
							) : (
								<div className='text-center py-8 text-gray-500'>
									<BarChart3 className='w-12 h-12 mx-auto mb-4 opacity-50' />
									<p>
										Enter your website metrics to see
										revenue estimates
									</p>
								</div>
							)}
						</CardContent>
					</Card>
				</div>

				{/* Tips and Information */}
				<div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6'>
					<Card>
						<CardHeader>
							<CardTitle>
								Tips to Increase AdSense Revenue
							</CardTitle>
						</CardHeader>
						<CardContent>
							<ul className='space-y-2 text-sm text-gray-600'>
								<li>
									• <strong>Optimize ad placement:</strong>{" "}
									Place ads above the fold and within content
								</li>
								<li>
									• <strong>Improve CTR:</strong> Use
									responsive ad units and experiment with
									sizes
								</li>
								<li>
									•{" "}
									<strong>
										Target high-paying keywords:
									</strong>{" "}
									Focus on finance, insurance, and business
									topics
								</li>
								<li>
									• <strong>Increase traffic:</strong> Create
									quality content and improve SEO
								</li>
								<li>
									• <strong>Audience targeting:</strong>{" "}
									Focus on high-intent traffic tiers
								</li>
								<li>
									• <strong>Page speed:</strong> Faster
									loading pages improve user experience and ad
									performance
								</li>
							</ul>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Understanding AdSense Metrics</CardTitle>
						</CardHeader>
						<CardContent>
							<ul className='space-y-2 text-sm text-gray-600'>
								<li>
									• <strong>CTR:</strong> Percentage of
									visitors who click on ads (typical: 1-3%)
								</li>
								<li>
									• <strong>CPC:</strong> Amount earned per
									click (varies by niche and traffic tier)
								</li>
								<li>
									• <strong>RPM:</strong> Revenue per 1000
									impressions
								</li>
								<li>
									• <strong>Impressions:</strong> Number of
									times ads are displayed
								</li>
								<li>
									• <strong>Fill Rate:</strong> Percentage of
									ad requests that show ads
								</li>
								<li>
									• <strong>Viewability:</strong> Percentage
									of ads that are actually seen by users
								</li>
							</ul>
						</CardContent>
					</Card>
				</div>

				{/* Disclaimer */}
				<Card className='mt-6'>
					<CardHeader>
						<CardTitle>Important Disclaimer</CardTitle>
					</CardHeader>
					<CardContent>
						<p className='text-sm text-gray-600'>
							These calculations are estimates based on industry
							averages and your inputs. Actual AdSense revenue can
							vary significantly based on many factors including
							content quality, user engagement, seasonal trends,
							ad inventory, and Google&apos;s algorithms. This
							tool is for educational purposes only and should not
							be considered as guaranteed earnings projections.
						</p>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
