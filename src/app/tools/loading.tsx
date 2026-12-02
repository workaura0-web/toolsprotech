import LogoLoader from "@/components/logo-loader";

export default function ToolsLoading() {
	return (
		<div className='min-h-[70vh] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center'>
			<LogoLoader variant='fullscreen' label='Preparing tool workspace...' />
		</div>
	);
}
