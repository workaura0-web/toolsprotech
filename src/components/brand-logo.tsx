import React from "react";

interface BrandLogoProps {
	size?: "sm" | "md" | "lg";
	className?: string;
}

const SIZE_CLASSES = {
	sm: {
		box: "h-9 w-9 rounded-xl",
		svg: "h-5 w-5",
	},
	md: {
		box: "h-10 w-10 rounded-xl",
		svg: "h-6 w-6",
	},
	lg: {
		box: "h-14 w-14 rounded-2xl",
		svg: "h-8 w-8",
	},
} as const;

export default function BrandLogo({ size = "md", className = "" }: BrandLogoProps) {
	const dims = SIZE_CLASSES[size];

	return (
		<span
			className={`inline-flex ${dims.box} shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-[0_2px_10px_-3px_rgba(15,23,42,0.12)] ${className}`}
		>
			<svg
				viewBox='0 0 36 36'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
				className={dims.svg}
				aria-hidden='true'
				shapeRendering='geometricPrecision'
			>
				<defs>
					<linearGradient id='tptLogoBlue' x1='4' y1='4' x2='32' y2='32' gradientUnits='userSpaceOnUse'>
						<stop offset='0%' stopColor='#1D4ED8' />
						<stop offset='55%' stopColor='#4F46E5' />
						<stop offset='100%' stopColor='#7C3AED' />
					</linearGradient>
					<linearGradient id='tptLogoCyan' x1='16' y1='14' x2='31' y2='30' gradientUnits='userSpaceOnUse'>
						<stop offset='0%' stopColor='#0284C7' />
						<stop offset='100%' stopColor='#2563EB' />
					</linearGradient>
				</defs>

				{/* Precision T crossbar + tool caliper notch */}
				<path
					d='M6.5 8.5C6.5 7.39543 7.39543 6.5 8.5 6.5H27.5C28.6046 6.5 29.5 7.39543 29.5 8.5V10.5C29.5 11.6046 28.6046 12.5 27.5 12.5H19.5V27.5C19.5 28.6046 18.6046 29.5 17.5 29.5H14.5C13.3954 29.5 12.5 28.6046 12.5 27.5V12.5H8.5C7.39543 12.5 6.5 11.6046 6.5 10.5V8.5Z'
					fill='url(#tptLogoBlue)'
				/>

				{/* Interlocking precision P / modular utility prism */}
				<path
					d='M19.5 15.5H24.2C27.4033 15.5 30 18.0967 30 21.3C30 24.5033 27.4033 27.1 24.2 27.1H21.25C20.5596 27.1 20 26.5404 20 25.85V23.45C20 22.9806 20.3806 22.6 20.85 22.6H24.05C24.8508 22.6 25.5 21.9508 25.5 21.15C25.5 20.3492 24.8508 19.7 24.05 19.7H19.5V15.5Z'
					fill='url(#tptLogoCyan)'
				/>

				{/* Calibration micro facet accent */}
				<rect x='6.5' y='16' width='3.6' height='9.5' rx='1.8' fill='#E0E7FF' />
				<circle cx='8.3' cy='27.7' r='1.8' fill='#2563EB' />
			</svg>
		</span>
	);
}
