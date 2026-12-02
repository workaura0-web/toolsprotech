import LogoLoader from "@/components/logo-loader";

export default function BlogLoading() {
	return (
		<div className='min-h-[65vh] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center'>
			<LogoLoader variant='fullscreen' label='Loading article...' />
		</div>
	);
}
