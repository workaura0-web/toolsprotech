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
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Copy, RefreshCw, Shield } from "lucide-react";
import { toast } from "sonner";
import { copyTextToClipboard } from "@/lib/clipboard";
import type { CheckedState } from "@radix-ui/react-checkbox";

export default function PasswordGenerator() {
	const [password, setPassword] = useState("");
	const [length, setLength] = useState([12]);
	const [includeUppercase, setIncludeUppercase] = useState(true);
	const [includeLowercase, setIncludeLowercase] = useState(true);
	const [includeNumbers, setIncludeNumbers] = useState(true);
	const [includeSymbols, setIncludeSymbols] = useState(false);

	// Helper function to convert CheckedState to boolean
	const handleCheckboxChange =
		(setter: React.Dispatch<React.SetStateAction<boolean>>) =>
		(checked: CheckedState) => {
			setter(checked === true);
		};

	const getRandomIndex = (max: number) => {
		if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
			const buf = new Uint32Array(1);
			window.crypto.getRandomValues(buf);
			return buf[0] % max;
		}
		return Math.floor(Math.random() * max);
	};

	const generatePassword = () => {
		const groups: string[] = [];
		if (includeUppercase) groups.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
		if (includeLowercase) groups.push("abcdefghijklmnopqrstuvwxyz");
		if (includeNumbers) groups.push("0123456789");
		if (includeSymbols) groups.push("!@#$%^&*()_+-=[]{}|;:,.<>?");

		if (groups.length === 0) {
			toast.error("Please select at least one character type");
			return;
		}

		const targetLength = Math.max(4, Math.min(64, length[0] || 12));
		const charset = groups.join("");
		const chars: string[] = [];

		// Guarantee at least one character from each selected character class when length allows
		for (let i = 0; i < groups.length && chars.length < targetLength; i++) {
			const group = groups[i];
			chars.push(group.charAt(getRandomIndex(group.length)));
		}

		while (chars.length < targetLength) {
			chars.push(charset.charAt(getRandomIndex(charset.length)));
		}

		// Fisher-Yates shuffle so guaranteed chars aren't always at the start
		for (let i = chars.length - 1; i > 0; i--) {
			const j = getRandomIndex(i + 1);
			[chars[i], chars[j]] = [chars[j], chars[i]];
		}

		setPassword(chars.join(""));
	};

	const copyToClipboard = async () => {
		if (!password) return;
		const ok = await copyTextToClipboard(password);
		if (ok) {
			toast.success("Password copied to clipboard");
		} else {
			toast.error("Unable to copy password. Please select and copy manually.");
		}
	};

	const getStrengthColor = () => {
		if (length[0] < 8) return "text-red-500";
		if (length[0] < 12) return "text-yellow-500";
		return "text-green-500";
	};

	const getStrengthText = () => {
		if (length[0] < 8) return "Weak";
		if (length[0] < 12) return "Medium";
		return "Strong";
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-2xl'>
				<div className='text-center mb-8'>
					<div className='w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4'>
						<Shield className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-3xl font-bold mb-2 text-gray-800'>
						Password Generator
					</h1>
					<p className='text-gray-600'>
						Generate secure, random passwords for your accounts
					</p>
				</div>

				<div className='mb-8 rounded-2xl border border-purple-200 bg-purple-50 p-5 shadow-sm'>
					<h2 className='text-xl font-semibold text-purple-900 mb-3'>Why use this tool</h2>
					<div className='grid gap-4 md:grid-cols-3'>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-purple-800 mb-1'>What it does</p>
							<p className='text-sm text-slate-600'>Creates strong random passwords using selected character types and custom length for safer account protection.</p>
						</div>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-purple-800 mb-1'>Who should use it</p>
							<p className='text-sm text-slate-600'>Best for account owners, teams, developers, and anyone creating login credentials that need stronger protection.</p>
						</div>
						<div className='rounded-xl bg-white p-4'>
							<p className='text-sm font-semibold text-purple-800 mb-1'>Limitations</p>
							<p className='text-sm text-slate-600'>The tool creates strong passwords, but you must store and manage them safely to avoid security issues.</p>
						</div>
					</div>
				</div>

				<Card className='shadow-xl border-0'>
					<CardHeader>
						<CardTitle>Generate Password</CardTitle>
						<CardDescription>
							Customize your password settings and generate a
							secure password
						</CardDescription>
					</CardHeader>
					<CardContent className='space-y-6'>
						{/* Generated Password */}
						<div className='space-y-2'>
							<Label htmlFor='generated-password'>Generated Password</Label>
							<div className='flex gap-2'>
								<Input
									id='generated-password'
									value={password}
									readOnly
									placeholder='Click generate to create a password'
									className='font-mono'
								/>
								<Button
									type='button'
									aria-label='Copy generated password'
									onClick={copyToClipboard}
									disabled={!password}
									variant='outline'
									size='icon'>
									<Copy className='w-4 h-4' />
								</Button>
							</div>
							{password && (
								<div className='flex items-center gap-2'>
									<span className='text-sm text-gray-600'>
										Strength:
									</span>
									<span
										className={`text-sm font-medium ${getStrengthColor()}`}>
										{getStrengthText()}
									</span>
								</div>
							)}
						</div>

						{/* Password Length */}
						<div className='space-y-3'>
							<div className='flex items-center justify-between'>
								<Label>Password Length</Label>
								<span className='text-sm font-medium'>
									{length[0]} characters
								</span>
							</div>
							<Slider
								value={length}
								onValueChange={setLength}
								max={64}
								min={4}
								step={1}
								className='w-full'
							/>
						</div>

						{/* Character Options */}
						<div className='space-y-4'>
							<Label>Include Characters</Label>
							<div className='grid grid-cols-1 gap-4'>
								<div className='flex items-center space-x-2'>
									<Checkbox
										id='uppercase'
										checked={includeUppercase}
										onCheckedChange={handleCheckboxChange(
											setIncludeUppercase
										)}
									/>
									<Label htmlFor='uppercase'>
										Uppercase Letters (A-Z)
									</Label>
								</div>
								<div className='flex items-center space-x-2'>
									<Checkbox
										id='lowercase'
										checked={includeLowercase}
										onCheckedChange={handleCheckboxChange(
											setIncludeLowercase
										)}
									/>
									<Label htmlFor='lowercase'>
										Lowercase Letters (a-z)
									</Label>
								</div>
								<div className='flex items-center space-x-2'>
									<Checkbox
										id='numbers'
										checked={includeNumbers}
										onCheckedChange={handleCheckboxChange(
											setIncludeNumbers
										)}
									/>
									<Label htmlFor='numbers'>
										Numbers (0-9)
									</Label>
								</div>
								<div className='flex items-center space-x-2'>
									<Checkbox
										id='symbols'
										checked={includeSymbols}
										onCheckedChange={handleCheckboxChange(
											setIncludeSymbols
										)}
									/>
									<Label htmlFor='symbols'>
										Symbols (!@#$%^&*)
									</Label>
								</div>
							</div>
						</div>

						{/* Generate Button */}
						<Button
							type='button'
							onClick={generatePassword}
							className='w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700'
							size='lg'>
							<RefreshCw className='w-4 h-4 mr-2' />
							Generate Password
						</Button>

						{/* Security Tips */}
						<div className='bg-blue-50 p-4 rounded-lg'>
							<h3 className='font-semibold text-blue-800 mb-2'>
								Security Tips:
							</h3>
							<ul className='text-sm text-blue-700 space-y-1'>
								<li>
									• Use at least 12 characters for better
									security
								</li>
								<li>
									• Include a mix of uppercase, lowercase,
									numbers, and symbols
								</li>
								<li>
									• Don&apos;t reuse passwords across multiple
									accounts
								</li>
								<li>• Consider using a password manager</li>
							</ul>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
