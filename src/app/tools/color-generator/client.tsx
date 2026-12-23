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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Palette, Copy, RefreshCw, Download } from "lucide-react";
import { toast } from "sonner";
import {
	formatHslString,
	formatRgbString,
	getContrastRatio,
	getWcagCompliance,
	hexToHslValues,
	isValidHexInput,
	normalizeHexColor,
} from "@/lib/color-utils";

const hslToHex = (h: number, s: number, l: number) => {
	h /= 360;
	s /= 100;
	l /= 100;

	const hue2rgb = (p: number, q: number, t: number) => {
		if (t < 0) t += 1;
		if (t > 1) t -= 1;
		if (t < 1 / 6) return p + (q - p) * 6 * t;
		if (t < 1 / 2) return q;
		if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
		return p;
	};

	let r, g, b;
	if (s === 0) {
		r = g = b = l;
	} else {
		const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
		const p = 2 * l - q;
		r = hue2rgb(p, q, h + 1 / 3);
		g = hue2rgb(p, q, h);
		b = hue2rgb(p, q, h - 1 / 3);
	}

	const toHex = (c: number) => {
		const hex = Math.round(c * 255).toString(16);
		return hex.length === 1 ? "0" + hex : hex;
	};

	return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
};

const createHarmonyPalette = (
	base: string,
	harmony: string,
	count: number
): string[] => {
	const safeBase = normalizeHexColor(base);
	const [h, s, l] = hexToHslValues(safeBase);
	const colors: string[] = [];

	switch (harmony) {
		case "monochromatic":
			for (let i = 0; i < count; i++) {
				const newL = Math.max(
					10,
					Math.min(90, l + (i - Math.floor(count / 2)) * 15)
				);
				colors.push(hslToHex(h, s, newL));
			}
			break;

		case "analogous":
			for (let i = 0; i < count; i++) {
				const newH = (h + (i - Math.floor(count / 2)) * 30) % 360;
				colors.push(hslToHex(newH < 0 ? newH + 360 : newH, s, l));
			}
			break;

		case "complementary":
			colors.push(safeBase);
			colors.push(hslToHex((h + 180) % 360, s, l));
			for (let i = 2; i < count; i++) {
				const newH = (h + (i - 1) * 60) % 360;
				colors.push(hslToHex(newH, s * 0.8, l));
			}
			break;

		case "triadic":
			colors.push(safeBase);
			colors.push(hslToHex((h + 120) % 360, s, l));
			colors.push(hslToHex((h + 240) % 360, s, l));
			for (let i = 3; i < count; i++) {
				const newH = (h + i * 72) % 360;
				colors.push(hslToHex(newH, s * 0.7, l));
			}
			break;

		case "tetradic":
			colors.push(safeBase);
			colors.push(hslToHex((h + 90) % 360, s, l));
			colors.push(hslToHex((h + 180) % 360, s, l));
			colors.push(hslToHex((h + 270) % 360, s, l));
			for (let i = 4; i < count; i++) {
				const newH = (h + i * 45) % 360;
				colors.push(hslToHex(newH, s * 0.6, l));
			}
			break;

		case "random":
			colors.push(safeBase);
			for (let i = 1; i < count; i++) {
				const newH = Math.random() * 360;
				const newS = 40 + Math.random() * 40;
				const newL = 30 + Math.random() * 40;
				colors.push(hslToHex(newH, newS, newL));
			}
			break;
	}

	return colors.slice(0, count);
};

export default function ColorPaletteGenerator() {
	const [baseColor, setBaseColor] = useState("#3B82F6");
	const [paletteType, setPaletteType] = useState("complementary");
	const [colorCount, setColorCount] = useState("5");
	const [palette, setPalette] = useState<string[]>(() =>
		createHarmonyPalette("#3B82F6", "complementary", 5)
	);

	const safeBaseHex = normalizeHexColor(baseColor);
	const baseVsWhite = getWcagCompliance(getContrastRatio(safeBaseHex, "#FFFFFF"));
	const baseVsBlack = getWcagCompliance(getContrastRatio(safeBaseHex, "#000000"));

	const handleBaseColorChange = (nextColor: string) => {
		setBaseColor(nextColor);
		if (isValidHexInput(nextColor)) {
			const count = Number.parseInt(colorCount, 10) || 5;
			setPalette(createHarmonyPalette(nextColor, paletteType, count));
		}
	};

	const handleHarmonyChange = (nextHarmony: string) => {
		setPaletteType(nextHarmony);
		const count = Number.parseInt(colorCount, 10) || 5;
		setPalette(createHarmonyPalette(baseColor, nextHarmony, count));
	};

	const handleColorCountChange = (nextCount: string) => {
		setColorCount(nextCount);
		const count = Number.parseInt(nextCount, 10) || 5;
		setPalette(createHarmonyPalette(baseColor, paletteType, count));
	};

	const generatePalette = () => {
		const count = Number.parseInt(colorCount, 10) || 5;
		const colors = createHarmonyPalette(baseColor, paletteType, count);
		setPalette(colors);
		toast.success("Palette Generated", {
			description: `Generated ${count} colors using ${paletteType} harmony`,
		});
	};

	const copyColor = (color: string) => {
		navigator.clipboard.writeText(color);
		toast("Copied!", {
			description: `Color ${color} copied to clipboard`,
		});
	};

	const copyAllColors = () => {
		const colorString = palette.join(", ");
		navigator.clipboard.writeText(colorString);
		toast("All Colors Copied!", {
			description: "All colors copied to clipboard",
		});
	};

	const downloadPalette = () => {
		const css = palette
			.map((color, index) => `--color-${index + 1}: ${color};`)
			.join("\n");

		const content = `:root {\n${css}\n}`;
		const blob = new Blob([content], { type: "text/css" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "color-palette.css";
		a.click();
		URL.revokeObjectURL(url);
	};

	const getContrastColor = (hexColor: string) => {
		const r = Number.parseInt(hexColor.slice(1, 3), 16);
		const g = Number.parseInt(hexColor.slice(3, 5), 16);
		const b = Number.parseInt(hexColor.slice(5, 7), 16);
		const brightness = (r * 299 + g * 587 + b * 114) / 1000;
		return brightness > 128 ? "#000000" : "#FFFFFF";
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4'>
			<div className='container mx-auto max-w-6xl'>
				<div className='text-center mb-8'>
					<div className='w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4'>
						<Palette className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-3xl font-bold mb-2 text-gray-800'>
						Color Palette Generator
					</h1>
					<p className='text-gray-600'>
						Generate beautiful color palettes for your designs
					</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
					{/* Settings */}
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle>Palette Settings</CardTitle>
							<CardDescription>
								Configure your color palette generation
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-6'>
							<div className='space-y-2'>
								<Label htmlFor='base-color-hex'>Base Color</Label>
								<div className='flex gap-2'>
									<Input
										type='color'
										aria-label='Pick base color'
										value={safeBaseHex}
										onChange={(e) =>
											handleBaseColorChange(e.target.value)
										}
										className='w-16 h-10 p-1 border rounded'
									/>
									<Input
										id='base-color-hex'
										value={baseColor}
										onChange={(e) =>
											handleBaseColorChange(e.target.value)
										}
										placeholder='#3B82F6'
										className='flex-1 font-mono'
									/>
								</div>
							</div>

							{/* Live Base Color WCAG Contrast Panel */}
							<div
								className='rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3'
								data-testid='base-contrast-panel'>
								<div className='flex items-center justify-between'>
									<h3 className='text-sm font-semibold text-slate-900'>
										Base Color WCAG 2.1 Contrast
									</h3>
									<span className='font-mono text-xs font-semibold text-slate-600'>
										{safeBaseHex}
									</span>
								</div>
								<div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
									{[
										{ label: "vs White (#FFFFFF)", bg: "#FFFFFF", text: safeBaseHex, wcag: baseVsWhite },
										{ label: "vs Black (#000000)", bg: "#000000", text: safeBaseHex, wcag: baseVsBlack },
									].map((item) => (
										<div
											key={item.label}
											className='rounded-lg border border-slate-200 bg-white p-3 space-y-2'>
											<div
												className='rounded-md px-2.5 py-2 text-center text-xs font-semibold border border-slate-200/70'
												style={{ backgroundColor: item.bg, color: item.text }}>
												Sample Text Aa
											</div>
											<div className='flex items-center justify-between text-xs'>
												<span className='text-slate-600 font-medium'>{item.label}</span>
												<span className='font-mono font-bold text-slate-900'>
													{item.wcag.ratioFormatted}
												</span>
											</div>
											<div className='grid grid-cols-2 gap-1.5 text-[11px] font-semibold'>
												<span
													className={`rounded px-1.5 py-0.5 text-center ${
														item.wcag.normalAA
															? "bg-emerald-100 text-emerald-800"
															: "bg-red-100 text-red-700"
													}`}>
													AA {item.wcag.normalAA ? "Pass" : "Fail"}
												</span>
												<span
													className={`rounded px-1.5 py-0.5 text-center ${
														item.wcag.normalAAA
															? "bg-emerald-100 text-emerald-800"
															: "bg-red-100 text-red-700"
													}`}>
													AAA {item.wcag.normalAAA ? "Pass" : "Fail"}
												</span>
												<span
													className={`rounded px-1.5 py-0.5 text-center ${
														item.wcag.largeAA
															? "bg-emerald-100 text-emerald-800"
															: "bg-red-100 text-red-700"
													}`}>
													AA Lg {item.wcag.largeAA ? "Pass" : "Fail"}
												</span>
												<span
													className={`rounded px-1.5 py-0.5 text-center ${
														item.wcag.largeAAA
															? "bg-emerald-100 text-emerald-800"
															: "bg-red-100 text-red-700"
													}`}>
													AAA Lg {item.wcag.largeAAA ? "Pass" : "Fail"}
												</span>
											</div>
										</div>
									))}
								</div>
							</div>

							<div className='space-y-2'>
								<Label>Color Harmony</Label>
								<Select
									value={paletteType}
									onValueChange={handleHarmonyChange}>
									<SelectTrigger>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='monochromatic'>
											Monochromatic
										</SelectItem>
										<SelectItem value='analogous'>
											Analogous
										</SelectItem>
										<SelectItem value='complementary'>
											Complementary
										</SelectItem>
										<SelectItem value='triadic'>
											Triadic
										</SelectItem>
										<SelectItem value='tetradic'>
											Tetradic
										</SelectItem>
										<SelectItem value='random'>
											Random
										</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<div className='space-y-2'>
								<Label>Number of Colors</Label>
								<Select
									value={colorCount}
									onValueChange={handleColorCountChange}>
									<SelectTrigger>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value='3'>
											3 Colors
										</SelectItem>
										<SelectItem value='5'>
											5 Colors
										</SelectItem>
										<SelectItem value='7'>
											7 Colors
										</SelectItem>
										<SelectItem value='10'>
											10 Colors
										</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<Button
								onClick={generatePalette}
								className='w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700'
								size='lg'>
								<RefreshCw className='w-4 h-4 mr-2' />
								Generate Palette
							</Button>

							<div className='bg-blue-50 p-4 rounded-lg'>
								<h3 className='font-semibold text-blue-800 mb-2'>
									Color Harmony Types:
								</h3>
								<div className='text-sm text-blue-700 space-y-1'>
									<p>
										<strong>Monochromatic:</strong>{" "}
										Different shades of the same color
									</p>
									<p>
										<strong>Analogous:</strong> Colors next
										to each other on color wheel
									</p>
									<p>
										<strong>Complementary:</strong> Colors
										opposite on color wheel
									</p>
									<p>
										<strong>Triadic:</strong> Three colors
										evenly spaced on color wheel
									</p>
								</div>
							</div>
						</CardContent>
					</Card>

					{/* Generated Palette */}
					<Card className='shadow-xl border-0'>
						<CardHeader>
							<CardTitle>Generated Palette</CardTitle>
							<CardDescription>
								Click on any color to copy its hex code
							</CardDescription>
						</CardHeader>
						<CardContent className='space-y-4'>
							{palette.length > 0 ? (
								<>
									<div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
										{palette.map((color, index) => {
											const hex = normalizeHexColor(color);
											const rgb = formatRgbString(hex);
											const hsl = formatHslString(hex);
											const vsWhite = getWcagCompliance(getContrastRatio(hex, "#FFFFFF"));
											const vsBlack = getWcagCompliance(getContrastRatio(hex, "#000000"));
											return (
												<div
													key={index}
													role='button'
													tabIndex={0}
													onClick={() => copyColor(hex)}
													onKeyDown={(e) => {
														if (e.key === "Enter" || e.key === " ") {
															e.preventDefault();
															copyColor(hex);
														}
													}}
													className='group overflow-hidden rounded-xl border border-slate-200 bg-white cursor-pointer hover:shadow-md hover:border-blue-300 transition-all'>
													<div
														className='h-20 w-full flex items-center justify-between px-4'
														style={{
															backgroundColor: hex,
															color: getContrastColor(hex),
														}}>
														<span className='font-mono font-bold text-base'>
															{hex}
														</span>
														<span className='inline-flex items-center gap-1 text-xs font-medium opacity-90'>
															<Copy className='w-3.5 h-3.5' />
															Copy HEX
														</span>
													</div>
													<div className='p-3 space-y-2 text-xs font-mono text-slate-700 bg-white'>
														<div className='space-y-1'>
															<div className='flex items-center justify-between'>
																<span className='font-sans font-semibold text-slate-500'>HEX</span>
																<span className='font-semibold text-slate-900'>{hex}</span>
															</div>
															<div className='flex items-center justify-between'>
																<span className='font-sans font-semibold text-slate-500'>RGB</span>
																<span>{rgb}</span>
															</div>
															<div className='flex items-center justify-between'>
																<span className='font-sans font-semibold text-slate-500'>HSL</span>
																<span>{hsl}</span>
															</div>
														</div>
														<div className='border-t border-slate-100 pt-2 space-y-1.5 font-sans text-[11px]'>
															<div className='flex items-center justify-between gap-1'>
																<span className='text-slate-600'>
																	vs White <strong className='font-mono text-slate-900'>{vsWhite.ratioFormatted}</strong>
																</span>
																<span className='inline-flex gap-1 font-semibold'>
																	<span
																		className={`rounded px-1.5 py-0.5 ${
																			vsWhite.normalAA
																				? "bg-emerald-100 text-emerald-800"
																				: "bg-red-100 text-red-700"
																		}`}>
																		AA {vsWhite.normalAA ? "✓" : "✕"}
																	</span>
																	<span
																		className={`rounded px-1.5 py-0.5 ${
																			vsWhite.normalAAA
																				? "bg-emerald-100 text-emerald-800"
																				: "bg-red-100 text-red-700"
																		}`}>
																		AAA {vsWhite.normalAAA ? "✓" : "✕"}
																	</span>
																</span>
															</div>
															<div className='flex items-center justify-between gap-1'>
																<span className='text-slate-600'>
																	vs Black <strong className='font-mono text-slate-900'>{vsBlack.ratioFormatted}</strong>
																</span>
																<span className='inline-flex gap-1 font-semibold'>
																	<span
																		className={`rounded px-1.5 py-0.5 ${
																			vsBlack.normalAA
																				? "bg-emerald-100 text-emerald-800"
																				: "bg-red-100 text-red-700"
																		}`}>
																		AA {vsBlack.normalAA ? "✓" : "✕"}
																	</span>
																	<span
																		className={`rounded px-1.5 py-0.5 ${
																			vsBlack.normalAAA
																				? "bg-emerald-100 text-emerald-800"
																				: "bg-red-100 text-red-700"
																		}`}>
																		AAA {vsBlack.normalAAA ? "✓" : "✕"}
																	</span>
																</span>
															</div>
														</div>
													</div>
												</div>
											);
										})}
									</div>

									<div className='flex gap-2'>
										<Button
											onClick={copyAllColors}
											variant='outline'
											className='flex-1 bg-transparent'>
											<Copy className='w-4 h-4 mr-2' />
											Copy All
										</Button>
										<Button
											onClick={downloadPalette}
											variant='outline'
											className='flex-1 bg-transparent'>
											<Download className='w-4 h-4 mr-2' />
											Download CSS
										</Button>
									</div>
								</>
							) : (
								<div className='text-center py-12 text-gray-400'>
									<Palette className='w-16 h-16 mx-auto mb-4' />
									<p>
										Click &quot;Generate Palette&quot; to
										create colors
									</p>
								</div>
							)}
						</CardContent>
					</Card>
				</div>

				{/* Color Theory Tips */}
				<Card className='shadow-xl border-0 bg-gradient-to-br from-blue-50 to-purple-50 mt-8'>
					<CardContent className='p-6'>
						<h3 className='font-semibold text-gray-800 mb-4'>
							🎨 Color Theory Tips:
						</h3>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600'>
							<ul className='space-y-2'>
								<li>
									• <strong>60-30-10 Rule:</strong> Use 60%
									dominant, 30% secondary, 10% accent
								</li>
								<li>
									• <strong>Contrast is key:</strong> Ensure
									readability with sufficient contrast
								</li>
								<li>
									• <strong>Test accessibility:</strong> Check
									WCAG compliance for text colors
								</li>
								<li>
									• <strong>Consider context:</strong> Colors
									have different meanings in cultures
								</li>
							</ul>
							<ul className='space-y-2'>
								<li>
									• <strong>Warm vs Cool:</strong> Warm colors
									advance, cool colors recede
								</li>
								<li>
									• <strong>Saturation matters:</strong> High
									saturation draws attention
								</li>
								<li>
									• <strong>Brand consistency:</strong>{" "}
									Maintain color consistency across designs
								</li>
								<li>
									• <strong>Print vs Digital:</strong> Colors
									may appear different in print
								</li>
							</ul>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
