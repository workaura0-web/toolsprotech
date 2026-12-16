"use client";

import { useMemo, useState } from "react";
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
import { Checkbox } from "@/components/ui/checkbox";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Copy, Check, Link2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { copyTextToClipboard } from "@/lib/clipboard";
import { generateSlug } from "@/lib/slug-generator";

export default function SlugGeneratorClient() {
	const [inputText, setInputText] = useState("");
	const [separator, setSeparator] = useState<"-" | "_">("-");
	const [lowercase, setLowercase] = useState(true);
	const [removeStopWords, setRemoveStopWords] = useState(false);
	const [keepNumbers, setKeepNumbers] = useState(true);
	const [maxLength, setMaxLength] = useState("0");
	const [copied, setCopied] = useState(false);

	const generatedSlug = useMemo(() => {
		const parsedMax = Number.parseInt(maxLength, 10);
		return generateSlug(inputText, {
			separator,
			lowercase,
			removeStopWords,
			keepNumbers,
			maxLength: Number.isNaN(parsedMax) || parsedMax < 0 ? 0 : parsedMax,
		});
	}, [inputText, separator, lowercase, removeStopWords, keepNumbers, maxLength]);

	const copySlug = async () => {
		if (!generatedSlug) {
			toast.error("Enter a title or phrase to generate a slug first");
			return;
		}
		const ok = await copyTextToClipboard(generatedSlug);
		if (ok) {
			setCopied(true);
			toast.success("URL slug copied to clipboard!");
			setTimeout(() => setCopied(false), 2000);
		} else {
			toast.error("Failed to copy URL slug");
		}
	};

	const loadSample = () => {
		setInputText("Fast Website Performance Checklist 2026");
		setCopied(false);
	};

	const clearInput = () => {
		setInputText("");
		setCopied(false);
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-4xl'>
				<div className='text-center mb-8'>
					<div className='w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4'>
						<Link2 className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-3xl font-bold mb-2 text-gray-900'>
						URL Slug Generator
					</h1>
					<p className='text-gray-600'>
						Convert article titles and headings into clean, readable URL slugs
					</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
					<Card className='shadow-lg border-0'>
						<CardHeader>
							<CardTitle>Title &amp; Formatting Options</CardTitle>
							<CardDescription>
								Enter a headline or phrase and configure slug formatting rules
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							<div>
								<Label htmlFor='slug-input'>Source Title or Text</Label>
								<Input
									id='slug-input'
									value={inputText}
									onChange={(e) => setInputText(e.target.value)}
									placeholder='Enter your page title or heading...'
									className='mt-1.5'
								/>
							</div>

							<div className='grid grid-cols-2 gap-4'>
								<div>
									<Label htmlFor='slug-separator'>
										Word Separator ({separator === "_" ? "Underscore (_)" : "Hyphen (-)"})
									</Label>
									<Select
										value={separator}
										onValueChange={(val) =>
											setSeparator(val === "_" ? "_" : "-")
										}>
										<SelectTrigger id='slug-separator' className='mt-1.5 w-full'>
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='-'>Hyphen (-)</SelectItem>
											<SelectItem value='_'>Underscore (_)</SelectItem>
										</SelectContent>
									</Select>
								</div>

								<div>
									<Label htmlFor='slug-max-length'>Max Length (0 = none)</Label>
									<Input
										id='slug-max-length'
										type='number'
										min='0'
										max='200'
										value={maxLength}
										onChange={(e) => setMaxLength(e.target.value)}
										className='mt-1.5'
									/>
								</div>
							</div>

							<div className='space-y-2.5 pt-1'>
								<div className='flex items-center space-x-2'>
									<Checkbox
										id='slug-lowercase'
										checked={lowercase}
										onCheckedChange={(v) => setLowercase(Boolean(v))}
									/>
									<Label htmlFor='slug-lowercase' className='text-sm font-normal'>
										Convert to lowercase
									</Label>
								</div>
								<div className='flex items-center space-x-2'>
									<Checkbox
										id='slug-stopwords'
										checked={removeStopWords}
										onCheckedChange={(v) => setRemoveStopWords(Boolean(v))}
									/>
									<Label htmlFor='slug-stopwords' className='text-sm font-normal'>
										Remove common stop words (and, the, of, for)
									</Label>
								</div>
								<div className='flex items-center space-x-2'>
									<Checkbox
										id='slug-numbers'
										checked={keepNumbers}
										onCheckedChange={(v) => setKeepNumbers(Boolean(v))}
									/>
									<Label htmlFor='slug-numbers' className='text-sm font-normal'>
										Preserve numbers
									</Label>
								</div>
							</div>

							<div className='grid grid-cols-2 gap-2'>
								<Button
									type='button'
									variant='outline'
									onClick={loadSample}>
									Load Sample
								</Button>
								<Button
									type='button'
									variant='outline'
									onClick={clearInput}>
									<RotateCcw className='w-4 h-4 mr-2' />
									Clear Input
								</Button>
							</div>
						</CardContent>
					</Card>

					<Card className='shadow-lg border-0'>
						<CardHeader>
							<CardTitle>Generated URL Slug</CardTitle>
							<CardDescription>
								Updates automatically as you type or adjust options
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							<div className='rounded-xl border border-slate-200 bg-slate-50 p-4'>
								<Label htmlFor='slug-output' className='text-xs text-slate-500 uppercase tracking-wider'>
									Slug Output
								</Label>
								<Input
									id='slug-output'
									readOnly
									value={generatedSlug}
									placeholder='your-generated-slug'
									className='mt-2 font-mono text-sm bg-white'
								/>
								{generatedSlug && (
									<p className='text-xs text-slate-500 mt-2 font-mono break-all'>
										Preview URL: https://example.com/{generatedSlug}
									</p>
								)}
							</div>

							<div className='flex items-center justify-between text-xs text-slate-500 px-1'>
								<span>Characters: {generatedSlug.length}</span>
								<span>
									Words:{" "}
									{generatedSlug
										? generatedSlug.split(separator).filter(Boolean).length
										: 0}
								</span>
							</div>

							<Button
								type='button'
								onClick={copySlug}
								disabled={!generatedSlug}
								className='w-full'>
								{copied ? (
									<>
										<Check className='w-4 h-4 mr-2' />
										Copied Slug!
									</>
								) : (
									<>
										<Copy className='w-4 h-4 mr-2' />
										Copy Slug
									</>
								)}
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
