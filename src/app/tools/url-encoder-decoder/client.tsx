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
import { ArrowUpDown, Check, Copy, Globe, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { copyTextToClipboard } from "@/lib/clipboard";
import { transformUrlText, type UrlEncodeScope } from "@/lib/url-encoder";

export default function UrlEncoderDecoderClient() {
	const [inputText, setInputText] = useState(
		"https://example.com/search?q=fast web tools&sort=popular"
	);
	const [mode, setMode] = useState<"encode" | "decode">("encode");
	const [scope, setScope] = useState<UrlEncodeScope>("component");
	const [plusForSpaces, setPlusForSpaces] = useState(false);
	const [copied, setCopied] = useState(false);

	const result = useMemo(
		() => transformUrlText(inputText, mode, scope, plusForSpaces),
		[inputText, mode, scope, plusForSpaces]
	);

	const swapDirection = () => {
		if (result.output) {
			setInputText(result.output);
		}
		setMode((prev) => (prev === "encode" ? "decode" : "encode"));
	};

	const copyOutput = async () => {
		if (!result.output) {
			toast.error("Nothing to copy yet");
			return;
		}
		const ok = await copyTextToClipboard(result.output);
		if (ok) {
			setCopied(true);
			toast.success("Output copied to clipboard!");
			setTimeout(() => setCopied(false), 2000);
		} else {
			toast.error("Failed to copy output");
		}
	};

	const clearAll = () => {
		setInputText("");
		setCopied(false);
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-8 px-4'>
			<div className='container mx-auto max-w-5xl'>
				<div className='text-center mb-8'>
					<div className='w-16 h-16 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4'>
						<Globe className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-3xl font-bold mb-2 text-gray-900'>
						URL Encoder &amp; Decoder
					</h1>
					<p className='text-gray-600'>
						Safely percent-encode query strings and URLs or decode encoded links in your browser
					</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
					<Card className='shadow-lg border-0'>
						<CardHeader>
							<CardTitle>Input &amp; Options</CardTitle>
							<CardDescription>
								Choose Encode or Decode mode and paste your URL or parameter string
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							<div className='grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-4'>
								<div>
									<Label htmlFor='url-mode' className='text-slate-900 font-medium'>
										Mode
									</Label>
									<Select
										value={mode}
										onValueChange={(v) =>
											setMode(v === "decode" ? "decode" : "encode")
										}>
										<SelectTrigger
											id='url-mode'
											className='mt-1.5 w-full bg-white text-slate-900 border-slate-300'>
											<SelectValue placeholder='Encode'>
												{mode === "encode" ? "Encode" : "Decode"}
											</SelectValue>
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='encode'>Encode</SelectItem>
											<SelectItem value='decode'>Decode</SelectItem>
										</SelectContent>
									</Select>
								</div>

								<div>
									<Label htmlFor='url-scope' className='text-slate-900 font-medium'>
										Encoding Scope
									</Label>
									<Select
										value={scope}
										onValueChange={(v) =>
											setScope(v === "uri" ? "uri" : "component")
										}>
										<SelectTrigger
											id='url-scope'
											className='mt-1.5 w-full bg-white text-slate-900 border-slate-300'>
											<SelectValue placeholder='Component (encodeURIComponent)'>
												{scope === "component"
													? "Component (encodeURIComponent)"
													: "Full URL (encodeURI)"}
											</SelectValue>
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='component'>
												Component (encodeURIComponent)
											</SelectItem>
											<SelectItem value='uri'>
												Full URL (encodeURI)
											</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</div>

							<div className='flex items-center space-x-2'>
								<Checkbox
									id='url-plus-spaces'
									checked={plusForSpaces}
									onCheckedChange={(v) => setPlusForSpaces(Boolean(v))}
								/>
								<Label htmlFor='url-plus-spaces' className='text-sm font-normal'>
									Treat &apos;+&apos; as space (query-string form encoding)
								</Label>
							</div>

							<div>
								<Label htmlFor='url-input'>Input Text</Label>
								<Textarea
									id='url-input'
									rows={7}
									value={inputText}
									onChange={(e) => setInputText(e.target.value)}
									placeholder='Paste text or URL here...'
									className='mt-1.5 font-mono text-sm'
								/>
							</div>

							<div className='flex gap-2'>
								<Button
									type='button'
									variant='outline'
									onClick={swapDirection}
									className='flex-1'>
									<ArrowUpDown className='w-4 h-4 mr-2' />
									Swap &amp; Flip Mode
								</Button>
								<Button type='button' variant='outline' onClick={clearAll}>
									<RotateCcw className='w-4 h-4 mr-2' />
									Clear
								</Button>
							</div>
						</CardContent>
					</Card>

					<Card className='shadow-lg border-0'>
						<CardHeader>
							<CardTitle>
								{mode === "encode" ? "Encoded Output" : "Decoded Output"}
							</CardTitle>
							<CardDescription>
								Updates immediately from your input text
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							{result.error ? (
								<div
									role='alert'
									className='rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700'>
									{result.error}
								</div>
							) : (
								<div>
									<Label htmlFor='url-output'>Result</Label>
									<Textarea
										id='url-output'
										readOnly
										rows={9}
										value={result.output}
										placeholder='Transformed output appears here...'
										className='mt-1.5 font-mono text-sm bg-slate-50'
									/>
								</div>
							)}

							<Button
								type='button'
								onClick={copyOutput}
								disabled={!result.output || Boolean(result.error)}
								className='w-full'>
								{copied ? (
									<>
										<Check className='w-4 h-4 mr-2' />
										Copied Output!
									</>
								) : (
									<>
										<Copy className='w-4 h-4 mr-2' />
										Copy Output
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
