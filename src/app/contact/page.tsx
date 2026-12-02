"use client";

import React, { useState } from "react";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
	CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
	Mail,
	MapPin,
	Send,
	Info,
	ShieldCheck,
	User,
} from "lucide-react";
import {
	SITE_ADDRESS,
	SITE_EMAIL,
	SITE_LAST_UPDATED,
	SITE_OWNER,
} from "@/lib/constant";
import { toast } from "sonner";

export default function ContactPage() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		category: "Feedback",
		subject: "",
		message: "",
	});
	const [previewSaved, setPreviewSaved] = useState(false);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!formData.name || !formData.email || !formData.message) {
			toast.error("Please fill in all required fields.");
			return;
		}
		setPreviewSaved(true);
		toast.info(
			"Form preview only — server email delivery is not configured on this site yet."
		);
	};

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/20 to-indigo-50/30 py-12 px-4'>
			<div className='container mx-auto max-w-5xl space-y-12'>
				<div className='text-center space-y-3 max-w-2xl mx-auto'>
					<div className='inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-800'>
						<Mail className='w-3.5 h-3.5' /> Contact
					</div>
					<h1 className='text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 bg-clip-text text-transparent'>
						Contact ToolsProTech
					</h1>
					<p className='text-slate-600 text-base md:text-lg'>
						Report a broken tool, flag a calculation issue, or ask
						about site policies using the details below.
					</p>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
					{/* Contact Form Section */}
					<div className='lg:col-span-7'>
						<Card className='shadow-xl border border-slate-200/80 bg-white'>
							<CardHeader>
								<CardTitle className='text-2xl text-slate-900'>
									Message Draft Form
								</CardTitle>
								<CardDescription>
									This form currently operates as a local
									message composer (no backend email relay is
									wired yet). Please verify contact email
									configuration before relying on form delivery.
								</CardDescription>
							</CardHeader>
							<CardContent>
								{previewSaved ? (
									<div className='rounded-2xl bg-blue-50 border border-blue-200 p-6 space-y-4'>
										<div className='flex items-center gap-2 text-blue-900 font-bold text-lg'>
											<Info className='w-5 h-5' />
											<span>
												Draft Prepared (Not Sent via Server)
											</span>
										</div>
										<p className='text-sm text-blue-900'>
											No automated email was sent because a
											mail backend is not wired yet. Please
											send your inquiry directly to{" "}
											<strong className='break-all'>
												{SITE_EMAIL}
											</strong>{" "}
											once the site owner configures the
											contact address.
										</p>
										<Button
											variant='outline'
											onClick={() => {
												setPreviewSaved(false);
												setFormData({
													name: "",
													email: "",
													category: "Feedback",
													subject: "",
													message: "",
												});
											}}>
											Reset Form
										</Button>
									</div>
								) : (
									<form
										onSubmit={handleSubmit}
										className='space-y-4'>
										<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
											<div className='space-y-2'>
												<Label htmlFor='name'>
													Your Name *
												</Label>
												<Input
													id='name'
													required
													placeholder='e.g., Alex Johnson'
													value={formData.name}
													onChange={(e) =>
														setFormData({
															...formData,
															name: e.target.value,
														})
													}
												/>
											</div>
											<div className='space-y-2'>
												<Label htmlFor='email'>
													Email Address *
												</Label>
												<Input
													id='email'
													type='email'
													required
													placeholder='you@example.com'
													value={formData.email}
													onChange={(e) =>
														setFormData({
															...formData,
															email: e.target
																.value,
														})
													}
												/>
											</div>
										</div>

										<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
											<div className='space-y-2'>
												<Label htmlFor='category'>
													Reason for Contact
												</Label>
												<select
													id='category'
													className='w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring'
													value={formData.category}
													onChange={(e) =>
														setFormData({
															...formData,
															category:
																e.target.value,
														})
													}>
													<option value='Feedback'>
														General Feedback
													</option>
													<option value='Bug Report'>
														Report a Bug / Issue
													</option>
													<option value='Tool Suggestion'>
														Suggest a Tool Fix
													</option>
													<option value='Policy'>
														Privacy / Terms Question
													</option>
													<option value='Other'>
														Other Question
													</option>
												</select>
											</div>
											<div className='space-y-2'>
												<Label htmlFor='subject'>
													Subject
												</Label>
												<Input
													id='subject'
													placeholder='e.g., Question about Robots Generator'
													value={formData.subject}
													onChange={(e) =>
														setFormData({
															...formData,
															subject:
																e.target.value,
														})
													}
												/>
											</div>
										</div>

										<div className='space-y-2'>
											<Label htmlFor='message'>
												Message *
											</Label>
											<Textarea
												id='message'
												required
												rows={5}
												placeholder='Describe your feedback, question, or reproducible bug steps...'
												value={formData.message}
												onChange={(e) =>
													setFormData({
														...formData,
														message: e.target.value,
													})
												}
											/>
										</div>

										<Button
											type='submit'
											className='w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 shadow-md'>
											<Send className='w-4 h-4 mr-2' />{" "}
											Prepare Message
										</Button>
									</form>
								)}
							</CardContent>
						</Card>
					</div>

					{/* Contact Details */}
					<div className='lg:col-span-5 space-y-6'>
						<Card className='shadow-lg border border-slate-200/80 bg-white'>
							<CardHeader>
								<CardTitle className='text-xl text-slate-900'>
									Operator &amp; Contact Information
								</CardTitle>
							</CardHeader>
							<CardContent className='space-y-5'>
								<div className='flex items-start gap-3.5'>
									<div className='p-2.5 bg-indigo-100 text-indigo-700 rounded-xl shrink-0'>
										<User className='w-5 h-5' />
									</div>
									<div>
										<p className='text-xs font-semibold text-slate-500 uppercase tracking-wide'>
											Site Operator
										</p>
										<p className='font-medium text-slate-900'>
											{SITE_OWNER}
										</p>
									</div>
								</div>

								<div className='flex items-start gap-3.5'>
									<div className='p-2.5 bg-blue-100 text-blue-700 rounded-xl shrink-0'>
										<Mail className='w-5 h-5' />
									</div>
									<div>
										<p className='text-xs font-semibold text-slate-500 uppercase tracking-wide'>
											Direct Email
										</p>
										<p className='font-medium text-slate-900 break-all'>
											{SITE_EMAIL}
										</p>
									</div>
								</div>

								<div className='flex items-start gap-3.5'>
									<div className='p-2.5 bg-purple-100 text-purple-700 rounded-xl shrink-0'>
										<MapPin className='w-5 h-5' />
									</div>
									<div>
										<p className='text-xs font-semibold text-slate-500 uppercase tracking-wide'>
											Contact Address
										</p>
										<p className='font-medium text-slate-900 break-words'>
											{SITE_ADDRESS}
										</p>
										<p className='text-xs text-slate-500 mt-1'>
											Last updated: {SITE_LAST_UPDATED}
										</p>
									</div>
								</div>
							</CardContent>
						</Card>

						<Card className='shadow-lg border border-blue-100 bg-gradient-to-br from-blue-50/60 to-purple-50/40'>
							<CardHeader>
								<CardTitle className='text-lg flex items-center gap-2 text-slate-900'>
									<ShieldCheck className='w-5 h-5 text-blue-600' />
									Quick Notes
								</CardTitle>
							</CardHeader>
							<CardContent className='space-y-3.5 text-sm'>
								<div>
									<p className='font-bold text-slate-900'>
										Do I need an account to use the tools?
									</p>
									<p className='text-slate-600 text-xs mt-0.5'>
										No. All 50 utilities are free to use and
										require no account registration.
									</p>
								</div>
								<div>
									<p className='font-bold text-slate-900'>
										How are tool inputs handled?
									</p>
									<p className='text-slate-600 text-xs mt-0.5'>
										Browser-based tools run locally on your
										device, while domain, IP, currency,
										WordPress, and rewrite tools send
										submitted queries to a server API route.
									</p>
								</div>
							</CardContent>
						</Card>
					</div>
				</div>
			</div>
		</div>
	);
}
