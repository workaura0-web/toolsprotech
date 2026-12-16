"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	ArrowUpRight,
	BookOpen,
	ChevronRight,
	FileText,
	Info,
	LayoutGrid,
	Mail,
	Menu,
	ShieldCheck,
	X,
} from "lucide-react";
import BrandLogo from "@/components/brand-logo";
import { SITE_EMAIL, SITE_NAME, SITE_OWNER } from "@/lib/constant";

const primaryNavLinks = [
	{ href: "/blog", label: "Blog", icon: BookOpen },
	{ href: "/about", label: "About", icon: Info },
	{ href: "/contact", label: "Contact", icon: Mail },
	{ href: "/privacy", label: "Privacy", icon: ShieldCheck },
	{ href: "/terms", label: "Terms", icon: FileText },
];

const Header = () => {
	const [mobileOpen, setMobileOpen] = useState(false);
	const pathname = usePathname();

	useEffect(() => {
		setMobileOpen(false);
	}, [pathname]);

	useEffect(() => {
		if (!mobileOpen) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setMobileOpen(false);
			}
		};
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [mobileOpen]);

	const isRouteActive = (href: string) =>
		pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`));

	return (
		<>
			<header className='sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75'>
				<div className='container mx-auto max-w-7xl px-4 sm:px-6'>
					<div className='flex h-16 items-center justify-between gap-8'>
						{/* Zone 1: Brand Lockup (Pure white square logo + clean single-line wordmark) */}
						<Link
							href='/'
							className='group inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-xl'
						>
							<BrandLogo
								size='md'
								className='transition-transform duration-200 group-hover:scale-[1.03]'
							/>
							<span className='text-xl font-bold tracking-tight text-slate-950 whitespace-nowrap'>
								{SITE_NAME}
							</span>
						</Link>

						{/* Zone 2: Clean Typographic Desktop Navigation */}
						<nav
							aria-label='Primary navigation'
							className='hidden md:flex items-center gap-7'
						>
							{primaryNavLinks.map((link) => {
								const active = isRouteActive(link.href);
								return (
									<Link
										key={link.href}
										href={link.href}
										className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md ${
											active
												? "text-slate-950 font-semibold"
												: "text-slate-600 hover:text-slate-950"
										}`}
									>
										<span>{link.label}</span>
										<span
											aria-hidden='true'
											className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-transform duration-200 origin-left ${
												active ? "scale-x-100" : "scale-x-0"
											}`}
										/>
									</Link>
								);
							})}
						</nav>

						{/* Zone 3: Primary Action CTA + Mobile Trigger */}
						<div className='flex items-center gap-3 shrink-0'>
							<Link
								href='/tools'
								className={`hidden md:inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 active:scale-[0.98] ${
									isRouteActive("/tools")
										? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
										: "bg-slate-950 text-white hover:bg-blue-600 shadow-xs"
								}`}
							>
								<LayoutGrid className='h-4 w-4' aria-hidden='true' />
								<span>All Tools</span>
							</Link>

							<button
								type='button'
								className='md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600'
								aria-label={mobileOpen ? "Close menu" : "Open menu"}
								aria-expanded={mobileOpen}
								aria-controls='mobile-nav-drawer'
								onClick={() => setMobileOpen((open) => !open)}
							>
								{mobileOpen ? (
									<X className='h-5 w-5' aria-hidden='true' />
								) : (
									<Menu className='h-5 w-5' aria-hidden='true' />
								)}
							</button>
						</div>
					</div>
				</div>
			</header>

			{/* Mobile Slide-Over Backdrop */}
			<div
				className={`md:hidden fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-[3px] transition-opacity duration-200 ${
					mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
				}`}
				aria-hidden={!mobileOpen}
				onClick={() => setMobileOpen(false)}
			/>

			{/* 2026-27 Architectural Floating Mobile Sidebar Drawer */}
			<aside
				id='mobile-nav-drawer'
				aria-label='Mobile navigation'
				aria-hidden={!mobileOpen}
				className={`md:hidden fixed top-2.5 right-2.5 bottom-2.5 z-50 flex w-[min(86vw,340px)] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-2xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
					mobileOpen ? "translate-x-0 pointer-events-auto" : "translate-x-[calc(100%+1.5rem)] pointer-events-none"
				}`}
			>
				{/* Drawer Header */}
				<div className='flex items-center justify-between border-b border-slate-100 px-5 py-4'>
					<Link
						href='/'
						onClick={() => setMobileOpen(false)}
						className='inline-flex items-center gap-2.5 whitespace-nowrap'
					>
						<BrandLogo size='sm' />
						<span className='text-base font-bold tracking-tight text-slate-950'>
							{SITE_NAME}
						</span>
					</Link>
					<button
						type='button'
						onClick={() => setMobileOpen(false)}
						aria-label='Close menu'
						className='inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600'
					>
						<X className='h-5 w-5' aria-hidden='true' />
					</button>
				</div>

				{/* Drawer Body */}
				<div className='flex-1 overflow-y-auto px-4 py-5 space-y-6'>
					{/* Featured Directory Action */}
					<Link
						href='/tools'
						onClick={() => setMobileOpen(false)}
						className={`flex items-center justify-between rounded-2xl p-4 transition-all duration-150 active:scale-[0.99] ${
							isRouteActive("/tools")
								? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
								: "bg-slate-950 text-white hover:bg-blue-600"
						}`}
					>
						<div className='flex items-center gap-3'>
							<span className='flex h-10 w-10 items-center justify-center rounded-xl bg-white/15'>
								<LayoutGrid className='h-5 w-5 text-white' aria-hidden='true' />
							</span>
							<div>
								<div className='text-sm font-semibold'>All Tools</div>
								<div className='text-xs text-slate-300'>Browse 50 free utilities</div>
							</div>
						</div>
						<ArrowUpRight className='h-4 w-4 text-white/80 shrink-0' aria-hidden='true' />
					</Link>

					{/* Guides & Company */}
					<div>
						<div className='px-2 pb-2 text-xs font-semibold text-slate-400'>
							Guides &amp; Company
						</div>
						<div className='space-y-1'>
							{primaryNavLinks.slice(0, 3).map((link) => {
								const Icon = link.icon;
								const active = isRouteActive(link.href);
								return (
									<Link
										key={link.href}
										href={link.href}
										onClick={() => setMobileOpen(false)}
										className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
											active
												? "bg-blue-50 text-blue-700 font-semibold"
												: "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
										}`}
									>
										<span className='flex items-center gap-3'>
											<span
												className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
													active
														? "border-blue-200 bg-white text-blue-600"
														: "border-slate-200/80 bg-slate-50 text-slate-500"
												}`}
											>
												<Icon className='h-4 w-4' aria-hidden='true' />
											</span>
											<span>{link.label === "Blog" ? "Blog & Guides" : link.label}</span>
										</span>
										<ChevronRight className='h-4 w-4 text-slate-400' aria-hidden='true' />
									</Link>
								);
							})}
						</div>
					</div>

					{/* Legal & Policies */}
					<div className='border-t border-slate-100 pt-4'>
						<div className='px-2 pb-2 text-xs font-semibold text-slate-400'>
							Policies
						</div>
						<div className='space-y-1'>
							{primaryNavLinks.slice(3).map((link) => {
								const Icon = link.icon;
								const active = isRouteActive(link.href);
								return (
									<Link
										key={link.href}
										href={link.href}
										onClick={() => setMobileOpen(false)}
										className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
											active
												? "bg-blue-50 text-blue-700 font-semibold"
												: "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
										}`}
									>
										<span className='flex items-center gap-3'>
											<span
												className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
													active
														? "border-blue-200 bg-white text-blue-600"
														: "border-slate-200/80 bg-slate-50 text-slate-500"
												}`}
											>
												<Icon className='h-4 w-4' aria-hidden='true' />
											</span>
											<span>{link.label}</span>
										</span>
										<ChevronRight className='h-4 w-4 text-slate-400' aria-hidden='true' />
									</Link>
								);
							})}
						</div>
					</div>
				</div>

				{/* Drawer Footer */}
				<div className='border-t border-slate-100 bg-slate-50/70 px-5 py-3.5 text-xs text-slate-500'>
					<a
						href={`mailto:${SITE_EMAIL}`}
						className='block font-medium text-slate-700 hover:text-blue-600 transition-colors truncate'
					>
						{SITE_EMAIL}
					</a>
					<div className='mt-0.5 text-slate-400'>{SITE_OWNER}</div>
				</div>
			</aside>
		</>
	);
};

export default Header;
