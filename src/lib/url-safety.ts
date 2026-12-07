export interface SafetyResult {
	url: string;
	status: "safe" | "suspicious" | "dangerous" | "unknown";
	score: number;
	checks: {
		https: boolean;
		validDomain: boolean;
		noSuspiciousKeywords: boolean;
		notBlacklisted: boolean;
		validTLD: boolean;
		noPhishing: boolean;
	};
	matchedKeywords: string[];
	isIPHost: boolean;
	details: {
		domain: string;
		protocol: string;
		tld: string;
		isShortened: boolean;
		redirects: string[];
	};
	warnings: string[];
	recommendations: string[];
}

export const SUSPICIOUS_KEYWORDS = [
	"free-money",
	"click-here",
	"urgent",
	"limited-time",
	"act-now",
	"congratulations",
	"winner",
	"prize",
	"lottery",
	"inheritance",
	"login",
	"signin",
	"sign-in",
	"verify",
	"account",
	"password",
	"passcode",
	"confirm",
	"update",
	"secure",
	"banking",
	"wallet",
	"suspend",
	"suspended",
	"credential",
	"credentials",
	"billing",
	"unlock",
];

const COMMON_TLDS = [
	"com",
	"org",
	"net",
	"edu",
	"gov",
	"mil",
	"int",
	"co",
	"io",
	"ly",
	"me",
	"app",
	"dev",
	"info",
	"biz",
	"ai",
	"uk",
	"ca",
	"de",
	"au",
	"in",
];

const SHORTENERS = [
	"bit.ly",
	"tinyurl.com",
	"t.co",
	"goo.gl",
	"ow.ly",
	"short.link",
];

const BLACKLIST = ["malicious-site.com", "phishing-example.net"];

export function isIpHostname(hostname: string): boolean {
	const cleaned = hostname.replace(/^\[|\]$/g, "");
	const ipv4Regex = /^(?:\d{1,3}\.){3}\d{1,3}$/;
	const ipv6Regex = /^[0-9a-fA-F:]+$/i;
	return ipv4Regex.test(cleaned) || (cleaned.includes(":") && ipv6Regex.test(cleaned));
}

export function isValidDomainName(hostname: string): boolean {
	if (isIpHostname(hostname)) return false;
	const domainRegex =
		/^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
	return domainRegex.test(hostname);
}

export function findSuspiciousKeywords(rawUrl: string): string[] {
	const lower = rawUrl.toLowerCase();
	const found: string[] = [];
	for (const keyword of SUSPICIOUS_KEYWORDS) {
		const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		const regex = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:[^a-z0-9]|$)`, "i");
		if (regex.test(lower)) {
			found.push(keyword);
		}
	}
	return found;
}

export function isPhishingPattern(rawUrl: string, hostname: string): boolean {
	if (isIpHostname(hostname)) return true;
	const phishingPatterns = [
		/[a-z]+-[a-z]+-[a-z]+\.(tk|ml|ga|cf)/i,
		/secure.*update.*account/i,
		/verify.*account.*immediately/i,
		/(login|verify|signin).*(account|password|bank|wallet)/i,
	];
	return phishingPatterns.some((pattern) => pattern.test(rawUrl));
}

export function analyzeUrlSafety(rawInput: string): SafetyResult {
	const normalized = /^https?:\/\//i.test(rawInput.trim())
		? rawInput.trim()
		: `https://${rawInput.trim()}`;
	const urlObj = new URL(normalized);
	const hostname = urlObj.hostname;
	const isIPHost = isIpHostname(hostname);
	const tld = isIPHost ? "" : hostname.split(".").pop()?.toLowerCase() || "";

	const matchedKeywords = findSuspiciousKeywords(urlObj.toString());
	const isShortened = SHORTENERS.includes(hostname.toLowerCase());

	const checks = {
		https: urlObj.protocol === "https:",
		validDomain: isValidDomainName(hostname),
		noSuspiciousKeywords: matchedKeywords.length === 0,
		notBlacklisted: !BLACKLIST.includes(hostname.toLowerCase()),
		validTLD: isIPHost ? true : Boolean(tld && COMMON_TLDS.includes(tld)),
		noPhishing: !isPhishingPattern(urlObj.toString(), hostname),
	};

	let score = 0;
	if (checks.https) score += 20;
	if (checks.validDomain) score += 15;
	if (checks.noSuspiciousKeywords) score += 15;
	if (checks.notBlacklisted) score += 25;
	if (checks.validTLD) score += 10;
	if (checks.noPhishing) score += 15;

	const status: SafetyResult["status"] =
		score >= 80 ? "safe" : score >= 60 ? "suspicious" : "dangerous";

	const warnings: string[] = [];
	if (!checks.https) {
		warnings.push("Connection is not encrypted (HTTP instead of HTTPS)");
	}
	if (isIPHost) {
		warnings.push("URL uses a raw IP address instead of a domain name");
	} else if (!checks.validDomain) {
		warnings.push("Domain format appears invalid");
	}
	if (!checks.noSuspiciousKeywords) {
		warnings.push(
			`URL contains suspicious keywords (${matchedKeywords.join(", ")})`
		);
	}
	if (!checks.notBlacklisted) {
		warnings.push("Domain is on security blacklists");
	}
	if (!isIPHost && !checks.validTLD) {
		warnings.push("Unusual or suspicious top-level domain");
	}
	if (!checks.noPhishing) {
		warnings.push("URL matches known phishing patterns");
	}
	if (isShortened) {
		warnings.push("Shortened URL - destination is hidden");
	}

	const recommendations: string[] = [];
	if (!checks.https) {
		recommendations.push("Only visit HTTPS websites for secure connections");
	}
	if (isShortened) {
		recommendations.push("Expand shortened URLs before clicking");
	}
	if (!checks.notBlacklisted) {
		recommendations.push("Avoid this website - it's flagged as malicious");
	}
	recommendations.push(
		"Verify the website's legitimacy before entering personal information"
	);
	recommendations.push(
		"Use updated antivirus software and browser security features"
	);

	return {
		url: urlObj.toString(),
		status,
		score,
		checks,
		matchedKeywords,
		isIPHost,
		details: {
			domain: hostname,
			protocol: urlObj.protocol,
			tld,
			isShortened,
			redirects: [],
		},
		warnings,
		recommendations,
	};
}
