"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { TrendingUp, Search, BarChart3 } from "lucide-react";
import {
	analyzeKeywordDensityText,
	type KeywordDensityItem,
	type KeywordDensityReport,
} from "@/lib/keyword-density";

export default function KeywordDensityChecker() {
	const [text, setText] = useState("");
	const [targetKeyword, setTargetKeyword] = useState("");
	const [excludeStopWords, setExcludeStopWords] = useState(true);
	const [analysis, setAnalysis] = useState<KeywordDensityReport | null>(null);

	const runAnalysis = (sourceText: string, target: string, filterStopWords: boolean) => {
		const nextAnalysis = analyzeKeywordDensityText(sourceText, target, filterStopWords);
		if (nextAnalysis) {
			setAnalysis(nextAnalysis);
		}
	};

	const analyzeKeywordDensity = () => {
		runAnalysis(text, targetKeyword, excludeStopWords);
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-6xl'>
				<div className='text-center mb-8'>
					<div className='w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4'>
						<TrendingUp className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-3xl font-bold mb-2 text-gray-800'>
						Keyword Density Checker
					</h1>
					<p className='text-gray-600'>
						Analyze keyword density and optimize your content for
						SEO
					</p>
				</div>

				<div className='mb-8 rounded-2xl border border-blue-200 bg-blue-50 p-5 shadow-sm'>
					<h2 className='text-xl font-semibold text-blue-900 mb-3'>Why use this tool</h2>
					<div className='grid gap-4 md:grid-cols-3'>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-blue-800 mb-1'>What it does</p>
							<p className='text-sm text-slate-600'>Checks how often a keyword appears in your content so you can spot weak relevance or over-optimization before publishing.</p>
						</div>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-blue-800 mb-1'>Who should use it</p>
							<p className='text-sm text-slate-600'>Perfect for bloggers, SEO teams, content writers, and website owners optimizing search pages.</p>
						</div>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-blue-800 mb-1'>Limitations</p>
							<p className='text-sm text-slate-600'>Density is only one signal. Readability, topic relevance, and quality still matter more than a single percentage.</p>
						</div>
					</div>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
					{/* Input Section */}
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle>Content Analysis</CardTitle>
							<CardDescription>
								Enter your content and target keyword for
								analysis
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							<div className='space-y-2'>
								<Label>Target Keyword or Phrase (Optional)</Label>
								<Input
									placeholder='e.g., seo tools'
									value={targetKeyword}
									onChange={(e) =>
										setTargetKeyword(e.target.value)
									}
								/>
							</div>

							<div className='space-y-2'>
								<Label>Content Text</Label>
								<Textarea
									placeholder='Paste your content here for keyword density analysis...'
									value={text}
									onChange={(e) => setText(e.target.value)}
									className='min-h-64 resize-none'
								/>
							</div>

							<div className='flex items-center space-x-2'>
								<Checkbox
									id='exclude-stop-words'
									checked={excludeStopWords}
									onCheckedChange={(checked) => {
										const next = Boolean(checked);
										setExcludeStopWords(next);
										if (analysis && text.trim()) {
											runAnalysis(text, targetKeyword, next);
										}
									}}
								/>
								<Label
									htmlFor='exclude-stop-words'
									className='text-sm font-normal cursor-pointer'>
									Exclude common English stop words (the, and, is, of, ...)
								</Label>
							</div>

							<Button
								type='button'
								onClick={analyzeKeywordDensity}
								disabled={!text.trim()}
								className='w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
								size='lg'>
								<Search className='w-4 h-4 mr-2' />
								Analyze Keyword Density
							</Button>
						</CardContent>
					</Card>

					{/* Results Section */}
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle className='flex items-center gap-2'>
								<BarChart3 className='w-5 h-5' />
								Analysis Results
							</CardTitle>
							<CardDescription>
								Keyword density analysis and recommendations
							</CardDescription>
						</CardHeader>
						<CardContent>
							{analysis ? (
								<div className='space-y-6'>
									{/* Overview Stats */}
									<div className='grid grid-cols-3 gap-4'>
										<div className='bg-blue-50 p-4 rounded-lg text-center'>
											<p className='text-sm text-blue-600'>
												Total Words
											</p>
											<p className='text-xl font-bold text-blue-800'>
												{analysis.totalWords}
											</p>
										</div>
										<div className='bg-green-50 p-4 rounded-lg text-center'>
											<p className='text-sm text-green-600'>
												Unique Words
											</p>
											<p className='text-xl font-bold text-green-800'>
												{analysis.uniqueWords}
											</p>
										</div>
										<div className='bg-purple-50 p-4 rounded-lg text-center'>
											<p className='text-sm text-purple-600'>
												Reading Time
											</p>
											<p className='text-lg font-bold text-purple-800'>
												{analysis.readingTimeLabel}
											</p>
										</div>
									</div>

									{/* Target Keyword Analysis */}
									{analysis.targetAnalysis && (
										<div className='bg-yellow-50 p-4 rounded-lg border border-yellow-200'>
											<h3 className='font-semibold text-yellow-800 mb-2'>
												Target Keyword: &quot;
												{
													analysis.targetAnalysis
														.keyword
												}
												&quot;
											</h3>
											<div className='grid grid-cols-2 gap-4 mb-2'>
												<div>
													<p className='text-sm text-yellow-600'>
														Count
													</p>
													<p className='text-lg font-bold text-yellow-800'>
														{
															analysis
																.targetAnalysis
																.count
														}
													</p>
												</div>
												<div>
													<p className='text-sm text-yellow-600'>
														{analysis.targetAnalysis.isPhrase ? "Phrase Density" : "Density"}
													</p>
													<p className='text-lg font-bold text-yellow-800'>
														{analysis.targetAnalysis.density}%{" "}
														<span className='text-xs font-normal text-yellow-700'>
															({analysis.targetAnalysis.count}/{analysis.targetAnalysis.denominator}{" "}
															{analysis.targetAnalysis.isPhrase ? "n-grams" : "words"})
														</span>
													</p>
												</div>
											</div>
											<p
												className={`text-sm font-medium ${analysis.targetAnalysis.recommendation.color}`}>
												{
													analysis.targetAnalysis
														.recommendation.text
												}
											</p>
										</div>
									)}

									{/* Top Keywords */}
									<div>
										<h3 className='font-semibold text-gray-800 mb-3'>
											Top Keywords by Density {excludeStopWords ? "(Stop Words Filtered)" : "(All Words)"}
										</h3>
										<div className='space-y-2 max-h-56 overflow-y-auto'>
											{analysis.keywordDensities.map(
												(
													item: KeywordDensityItem,
													index: number
												) => (
													<div
														key={index}
														className='flex items-center justify-between p-3 bg-gray-50 rounded-lg'>
														<div className='flex items-center gap-3'>
															<span className='text-sm font-medium text-gray-500'>
																#{index + 1}
															</span>
															<span className='font-medium text-gray-800'>
																{item.word}
															</span>
														</div>
														<div className='text-right'>
															<p className='font-bold text-blue-600'>
																{item.density}%
															</p>
															<p className='text-xs text-gray-500'>
																{item.count}/{analysis.totalWords} words
															</p>
														</div>
													</div>
												)
											)}
										</div>
									</div>

									{(analysis.twoWordPhrases.length > 0 || analysis.threeWordPhrases.length > 0) && (
										<div className='grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t'>
											{analysis.twoWordPhrases.length > 0 && (
												<div>
													<h4 className='text-sm font-semibold text-gray-800'>
														2-Word Phrases
													</h4>
													<p className='text-[11px] text-gray-500 mb-2'>
														Density: occurrences ÷ {analysis.totalBigrams} total bigrams
													</p>
													<div className='space-y-1.5 max-h-40 overflow-y-auto'>
														{analysis.twoWordPhrases.map((p, idx) => (
															<div
																key={idx}
																className='flex items-center justify-between text-xs p-2 bg-gray-50 rounded'>
																<span className='font-medium text-gray-700 truncate mr-2'>{p.word}</span>
																<span className='text-blue-600 font-semibold whitespace-nowrap'>
																	{p.count} of {analysis.totalBigrams} bigrams ({p.density}%)
																</span>
															</div>
														))}
													</div>
												</div>
											)}
											{analysis.threeWordPhrases.length > 0 && (
												<div>
													<h4 className='text-sm font-semibold text-gray-800'>
														3-Word Phrases
													</h4>
													<p className='text-[11px] text-gray-500 mb-2'>
														Density: occurrences ÷ {analysis.totalTrigrams} total trigrams
													</p>
													<div className='space-y-1.5 max-h-40 overflow-y-auto'>
														{analysis.threeWordPhrases.map((p, idx) => (
															<div
																key={idx}
																className='flex items-center justify-between text-xs p-2 bg-gray-50 rounded'>
																<span className='font-medium text-gray-700 truncate mr-2'>{p.word}</span>
																<span className='text-blue-600 font-semibold whitespace-nowrap'>
																	{p.count} of {analysis.totalTrigrams} trigrams ({p.density}%)
																</span>
															</div>
														))}
													</div>
												</div>
											)}
										</div>
									)}
								</div>
							) : (
								<div className='text-center py-12 text-gray-400'>
									<TrendingUp className='w-16 h-16 mx-auto mb-4' />
									<p>
										Enter your content to analyze keyword
										density
									</p>
								</div>
							)}
						</CardContent>
					</Card>
				</div>

				{/* SEO Tips */}
				<Card className='shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50 mt-8'>
					<CardContent className='p-6'>
						<h3 className='font-semibold text-gray-800 mb-4'>
							💡 SEO Keyword Density Tips:
						</h3>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600'>
							<ul className='space-y-2'>
								<li>
									• <strong>Ideal density:</strong> 1-3% for
									primary keywords
								</li>
								<li>
									• <strong>Avoid keyword stuffing:</strong>{" "}
									Over 5% can hurt rankings
								</li>
								<li>
									• <strong>Use variations:</strong> Include
									synonyms and related terms
								</li>
								<li>
									• <strong>Natural placement:</strong>{" "}
									Keywords should flow naturally
								</li>
							</ul>
							<ul className='space-y-2'>
								<li>
									• <strong>Focus on quality:</strong> Content
									value over keyword count
								</li>
								<li>
									• <strong>Long-tail keywords:</strong> Often
									more effective than single words
								</li>
								<li>
									• <strong>Context matters:</strong> Semantic
									relevance is important
								</li>
								<li>
									• <strong>Monitor competitors:</strong>{" "}
									Analyze top-ranking content
								</li>
							</ul>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
