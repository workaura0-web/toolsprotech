import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const RETIRED_BLOG_REDIRECTS: Record<string, string> = {
	"best-free-online-calculators": "/tools/category/calculator",
	"how-to-audit-domain-quality-dns-and-hosting": "/blog/how-to-audit-domain-quality-and-dns",
	"how-to-use-keyword-density-checker": "/blog/how-to-use-a-keyword-density-checker",
	"top-free-website-tools-every-student-should-know": "/blog/top-free-website-tools-for-students",
	"how-to-prepare-a-site-for-adsense-approval": "/blog/website-privacy-policy-adsense-checklist",
};

export function middleware(request: NextRequest) {
	const host = request.headers.get("host") || "";
	const { pathname, search } = request.nextUrl;

	// 1. Enforce Canonical Apex Domain (Redirect www.toolsprotech.com -> https://toolsprotech.com)
	// Solves Google Search Console's "Duplicate without user-selected canonical" issue
	if (host.startsWith("www.")) {
		const destination = `https://toolsprotech.com${pathname}${search}`;
		return NextResponse.redirect(destination, 301);
	}

	// 2. Redirect only known retired blog URLs permanently (301) to exact replacements
	// Unknown /blog/<slug> paths fall through to notFound() and return a real HTTP 404
	if (pathname.startsWith("/blog/")) {
		const blogSlug = pathname.slice("/blog/".length).replace(/\/+$/, "");
		const redirectTarget = RETIRED_BLOG_REDIRECTS[blogSlug];
		if (redirectTarget) {
			return NextResponse.redirect(new URL(redirectTarget, request.url), 301);
		}
	}

	// 3. Set Request Headers for downstream components
	const requestHeaders = new Headers(request.headers);
	requestHeaders.set("x-toolsprotech-pathname", pathname);

	const segments = pathname.split("/").filter(Boolean);
	if (segments[0] === "tools" && segments.length === 2) {
		requestHeaders.set("x-toolsprotech-tool-slug", segments[1]);
	}

	return NextResponse.next({
		request: { headers: requestHeaders },
	});
}

export const config = {
	matcher: [
		/*
		 * Match all request paths except for:
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico, ads.txt, llms.txt, robots.txt, sitemap.xml
		 */
		"/((?!_next/static|_next/image|favicon.ico|ads.txt|llms.txt).*)",
	],
};