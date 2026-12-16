"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
	DollarSign,
	ArrowUpDown,
	TrendingUp,
	AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import LogoLoader from "@/components/logo-loader";
import CurrencySelector from "@/components/currency-selector";
import { useDisplayCurrency } from "@/hooks/use-display-currency";
import {
	formatConvertedCurrencyValue,
	isDisplayCurrencyCode,
	type DisplayCurrencyCode,
} from "@/lib/currency";

interface ExchangeRate {
	from: string;
	to: string;
	rate: number;
	amount: number | null;
	convertedAmount: number | null;
	date: string;
	lastUpdated: string;
	provider?: string;
	error?: string;
}

export default function CurrencyConverter() {
	const {
		currency: preferredCurrency,
		setCurrency: setPreferredCurrency,
		hydrated,
	} = useDisplayCurrency();
	const hasSyncedInitialRef = useRef(false);
	const [amount, setAmount] = useState("1");
	const [fromCurrency, setFromCurrency] = useState("USD");
	const [toCurrency, setToCurrency] = useState("EUR");
	const [result, setResult] = useState("");
	const [exchangeRate, setExchangeRate] = useState<number | null>(null);
	const [lastUpdated, setLastUpdated] = useState("");
	const [rateDate, setRateDate] = useState("");
	const [rateSource, setRateSource] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const currencies = {
		USD: { symbol: "$" },
		EUR: { symbol: "€" },
		GBP: { symbol: "£" },
		JPY: { symbol: "¥" },
		PKR: { symbol: "Rs" },
		CAD: { symbol: "C$" },
		AUD: { symbol: "A$" },
		CHF: { symbol: "CHF" },
		CNY: { symbol: "¥" },
		INR: { symbol: "₹" },
		BRL: { symbol: "R$" },
		MXN: { symbol: "$" },
		KRW: { symbol: "₩" },
		SGD: { symbol: "S$" },
		HKD: { symbol: "HK$" },
		NZD: { symbol: "NZ$" },
		SEK: { symbol: "kr" },
		NOK: { symbol: "kr" },
		DKK: { symbol: "kr" },
		PLN: { symbol: "zł" },
		CZK: { symbol: "Kč" },
		HUF: { symbol: "Ft" },
		RUB: { symbol: "₽" },
		TRY: { symbol: "₺" },
		ZAR: { symbol: "R" },
	};

	const convert = useCallback(
		async (signal?: AbortSignal, notifyOnSuccess = false) => {
			const amountNum = Number.parseFloat(amount);
			if (Number.isNaN(amountNum) || amountNum < 0 || !fromCurrency || !toCurrency) {
				setResult("");
				return;
			}

			if (fromCurrency === toCurrency) {
				setResult(amountNum.toFixed(2));
				setExchangeRate(1);
				setLastUpdated(new Date().toLocaleTimeString());
				setRateDate(new Date().toISOString().split("T")[0]);
				setRateSource("Direct Parity");
				setError("");
				return;
			}

			setLoading(true);
			setError("");

			try {
				const response = await fetch(
					`/api/currency?from=${fromCurrency}&to=${toCurrency}&amount=${amountNum}`,
					{
						method: "GET",
						headers: {
							Accept: "application/json",
						},
						signal: signal ?? AbortSignal.timeout(15000),
					}
				);

				if (!response.ok) {
					const errorData = await response.json().catch(() => ({}));
					throw new Error(
						errorData.error ||
							`HTTP ${response.status}: ${response.statusText}`
					);
				}

				const data: ExchangeRate = await response.json();

				if (data.error) {
					throw new Error(data.error);
				}

				if (data.convertedAmount !== null) {
					setResult(data.convertedAmount.toFixed(2));
					setExchangeRate(data.rate);
					setLastUpdated(new Date(data.lastUpdated).toLocaleTimeString());
					setRateDate(data.date || "");
					setRateSource(data.provider || "Live FX Feed");
					if (notifyOnSuccess) {
						toast.success("Currency converted!", {
							description: `Live rate: 1 ${fromCurrency} = ${data.rate.toFixed(
								4
							)} ${toCurrency}`,
						});
					}
				}
			} catch (err) {
				if (err instanceof Error && err.name === "AbortError") {
					return;
				}
				const errorMessage =
					err instanceof Error
						? err.message
						: "Failed to convert currency. Please try again.";
				setError(errorMessage);
				toast.error("Conversion Error", {
					description: errorMessage,
				});
			} finally {
				if (!signal?.aborted) {
					setLoading(false);
				}
			}
		},
		[amount, fromCurrency, toCurrency]
	);

	const handleQuickCurrencyChange = (nextCode: DisplayCurrencyCode) => {
		setPreferredCurrency(nextCode);
		setFromCurrency(nextCode);
		if (nextCode === toCurrency) {
			setToCurrency(nextCode === "USD" ? "EUR" : "USD");
		}
	};

	useEffect(() => {
		if (!hydrated || hasSyncedInitialRef.current) return;
		hasSyncedInitialRef.current = true;
		if (preferredCurrency !== fromCurrency) {
			setFromCurrency(preferredCurrency);
			if (preferredCurrency === toCurrency) {
				setToCurrency(preferredCurrency === "USD" ? "EUR" : "USD");
			}
		}
	}, [hydrated, preferredCurrency, fromCurrency, toCurrency]);

	const swapCurrencies = () => {
		const nextFrom = toCurrency;
		const nextTo = fromCurrency;
		setFromCurrency(nextFrom);
		setToCurrency(nextTo);
		if (isDisplayCurrencyCode(nextFrom)) {
			setPreferredCurrency(nextFrom);
		}
	};

	useEffect(() => {
		if (!amount || !fromCurrency || !toCurrency) {
			setResult("");
			return;
		}
		const controller = new AbortController();
		const timer = setTimeout(() => {
			convert(controller.signal, false);
		}, 300);
		return () => {
			clearTimeout(timer);
			controller.abort();
		};
	}, [amount, fromCurrency, toCurrency, convert]);

	const popularPairs = [
		{ from: "USD", to: "EUR" },
		{ from: "USD", to: "PKR" },
		{ from: "USD", to: "INR" },
		{ from: "USD", to: "GBP" },
		{ from: "EUR", to: "GBP" },
		{ from: "GBP", to: "USD" },
	];

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-4xl'>
				<div className='text-center mb-8'>
					<div className='w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4'>
						<DollarSign className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-3xl font-bold mb-2 text-gray-800'>
						Currency Converter
					</h1>
					<p className='text-gray-600'>
						Convert between 25 major world currencies using public
						reference exchange rates
					</p>
				</div>

				<div className='mb-8 rounded-2xl border border-green-200 bg-green-50 p-5 shadow-sm'>
					<h2 className='text-xl font-semibold text-green-900 mb-3'>Why use this tool</h2>
					<div className='grid gap-4 md:grid-cols-3'>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-green-800 mb-1'>What it does</p>
							<p className='text-sm text-slate-600'>Converts a value between major currencies using reference rate data returned by public currency APIs.</p>
						</div>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-green-800 mb-1'>Who should use it</p>
							<p className='text-sm text-slate-600'>Helpful for travelers, shoppers, freelancers, and businesses comparing cross-border estimates.</p>
						</div>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-green-800 mb-1'>Limitations</p>
							<p className='text-sm text-slate-600'>Reference rates update periodically and differ from bank or card spreads, so use results as estimates rather than settlement quotes.</p>
						</div>
					</div>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
					{/* Converter */}
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle>Currency Conversion</CardTitle>
							<CardDescription>
								Convert between world currencies with reference
								exchange rates
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-6'>
							<CurrencySelector
								value={
									isDisplayCurrencyCode(fromCurrency)
										? fromCurrency
										: preferredCurrency
								}
								onChange={handleQuickCurrencyChange}
								label='Quick Base Currency'
							/>

							<div className='space-y-2'>
								<Label htmlFor='currency-amount'>Amount</Label>
								<Input
									id='currency-amount'
									type='number'
									min='0'
									step='any'
									placeholder='Enter amount'
									value={amount}
									onChange={(e) => setAmount(e.target.value)}
								/>
							</div>

							<div className='grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-3 items-end'>
								<div className='min-w-0 space-y-2'>
									<Label htmlFor='currency-from'>From</Label>
									<Select
										value={fromCurrency}
										onValueChange={(val) => {
											setFromCurrency(val);
											if (isDisplayCurrencyCode(val)) {
												setPreferredCurrency(val);
											}
										}}>
										<SelectTrigger id='currency-from' className='w-full min-w-0'>
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											{Object.entries(currencies).map(
												([code, currency]) => (
													<SelectItem
														key={code}
														value={code}>
														<span className='flex items-center gap-2'>
															<span className='font-medium'>{code}</span>
															<span className='text-gray-500'>
																({currency.symbol})
															</span>
														</span>
													</SelectItem>
												)
											)}
										</SelectContent>
									</Select>
								</div>

								<div className='flex justify-center'>
									<Button
										type='button'
										variant='outline'
										size='icon'
										aria-label='Swap currencies'
										onClick={swapCurrencies}
										disabled={loading}>
										<ArrowUpDown className='w-4 h-4' />
									</Button>
								</div>

								<div className='min-w-0 space-y-2'>
									<Label htmlFor='currency-to'>To</Label>
									<Select
										value={toCurrency}
										onValueChange={setToCurrency}>
										<SelectTrigger id='currency-to' className='w-full min-w-0'>
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											{Object.entries(currencies).map(
												([code, currency]) => (
													<SelectItem
														key={code}
														value={code}>
														<span className='flex items-center gap-2'>
															<span className='font-medium'>{code}</span>
															<span className='text-gray-500'>
																({currency.symbol})
															</span>
														</span>
													</SelectItem>
												)
											)}
										</SelectContent>
									</Select>
								</div>
							</div>

							{loading && (
								<div className='bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-lg'>
									<LogoLoader
										variant='inline'
										label='Fetching exchange rates...'
									/>
								</div>
							)}

							{error && (
								<div className='bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-lg'>
									<div className='text-center'>
										<AlertCircle className='w-8 h-8 mx-auto mb-2 text-red-500' />
										<p className='text-red-600 mb-2'>
											Conversion Error
										</p>
										<p className='text-sm text-red-500'>
											{error}
										</p>
									</div>
								</div>
							)}

							{result && !loading && !error && (
								<div className='bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg'>
									<div className='text-center'>
										<p className='text-sm text-gray-600 mb-2'>
											Converted Amount
										</p>
										<p className='text-3xl font-bold text-green-600 mb-2'>
											{formatConvertedCurrencyValue(
												Number.parseFloat(result),
												toCurrency,
												currencies[
													toCurrency as keyof typeof currencies
												].symbol,
												2
											)}
										</p>
										<p className='text-sm text-gray-600'>
											{
												currencies[
													fromCurrency as keyof typeof currencies
												].symbol
											}
											{amount} {fromCurrency} ={" "}
											{formatConvertedCurrencyValue(
												Number.parseFloat(result),
												toCurrency,
												currencies[
													toCurrency as keyof typeof currencies
												].symbol,
												2
											)}{" "}
											{toCurrency}
										</p>
										{exchangeRate && (
											<p className='text-xs text-gray-500 mt-2'>
												Reference Rate: 1 {fromCurrency} ={" "}
												{exchangeRate.toFixed(4)}{" "}
												{toCurrency}
											</p>
										)}
										{rateSource && (
											<p className='text-xs text-gray-500 mt-1'>
												Source: {rateSource}
												{rateDate ? ` • Rate date: ${rateDate}` : ""}
											</p>
										)}
									</div>
								</div>
							)}

							{lastUpdated && (
								<p className='text-xs text-gray-500 text-center'>
									Last checked: {lastUpdated}
								</p>
							)}
						</CardContent>
					</Card>

					{/* Popular Pairs */}
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<TrendingUp className='w-5 h-5' />
								Popular Currency Pairs
							</CardTitle>
							<CardDescription>
								Quick access to commonly converted pairs
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							{popularPairs.map((pair, index) => (
								<button
									type='button'
									key={index}
									onClick={() => {
										setFromCurrency(pair.from);
										setToCurrency(pair.to);
										setAmount((prev) => (prev.trim() ? prev : "1"));
										if (isDisplayCurrencyCode(pair.from)) {
											setPreferredCurrency(pair.from);
										}
									}}
									className='w-full text-left flex items-center justify-between p-4 bg-gray-50 hover:bg-blue-50 rounded-lg cursor-pointer transition-colors'>
									<div className='flex items-center gap-3'>
										<span className='inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700'>
											{pair.from}
										</span>
										<div>
											<p className='font-medium text-gray-800'>
												{pair.from} → {pair.to}
											</p>
											<p className='text-sm text-gray-600'>
												Convert {pair.from} to {pair.to}
											</p>
										</div>
									</div>
									<div className='text-right'>
										<p className='font-bold text-blue-600'>
											Load Pair
										</p>
										<p className='text-xs text-gray-500'>
											Click to convert
										</p>
									</div>
								</button>
							))}

							<div className='bg-green-50 p-4 rounded-lg border border-green-200'>
								<h3 className='font-semibold text-green-800 mb-2'>
									Reference Rate Sources
								</h3>
								<p className='text-sm text-green-700'>
									Exchange rates are fetched per request from
									public reference rate APIs (such as Frankfurter
									and Open Exchange Rates feeds) rather than
									live brokerage trading feeds.
								</p>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Currency Info */}
				<Card className='shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50 mt-8'>
					<CardContent className='p-6'>
						<h3 className='font-semibold text-gray-800 mb-4'>
							💱 Currency Exchange Tips:
						</h3>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600'>
							<ul className='space-y-2'>
								<li>
									• <strong>Reference rates:</strong> Rates come
									from external public currency reference feeds
									with source dates shown above
								</li>
								<li>
									• <strong>Settlement differences:</strong>{" "}
									Banks and card issuers apply their own spreads
								</li>
								<li>
									• <strong>Compare rates:</strong> Different
									providers offer different rates
								</li>
								<li>
									• <strong>Consider fees:</strong> Factor in
									transaction and conversion fees
								</li>
							</ul>
							<ul className='space-y-2'>
								<li>
									• <strong>Major currencies:</strong> USD,
									EUR, GBP, JPY are most liquid
								</li>
								<li>
									• <strong>Volatility:</strong> Some
									currencies are more volatile than others
								</li>
								<li>
									• <strong>Economic factors:</strong> Rates
									affected by economic news and events
								</li>
								<li>
									• <strong>Best practices:</strong> Monitor
									rates before making large conversions
								</li>
							</ul>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
