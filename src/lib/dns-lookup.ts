import dns from "node:dns/promises";
import { isPrivateIPv4, isPrivateIPv6 } from "./security";

export interface DnsRecordEntry {
	type: number;
	data: string;
	ttl: number;
}

export interface AuthoritativeLookupResult {
	records: DnsRecordEntry[];
	nameservers: string[];
	source: "authoritative-ns" | "recursive-dns" | "doh-google";
}

export const CDN_SIGNATURES: Array<{ keyword: string; name: string }> = [
	{ keyword: "cloudflare", name: "Cloudflare" },
	{ keyword: "akamai", name: "Akamai" },
	{ keyword: "fastly", name: "Fastly" },
	{ keyword: "cloudfront", name: "Amazon CloudFront" },
	{ keyword: "sucuri", name: "Sucuri" },
	{ keyword: "imperva", name: "Imperva" },
	{ keyword: "incapsula", name: "Imperva Incapsula" },
	{ keyword: "stackpath", name: "StackPath" },
	{ keyword: "bunny", name: "BunnyCDN" },
	{ keyword: "vercel", name: "Vercel Edge Network" },
	{ keyword: "netlify", name: "Netlify Edge" },
];

export function detectCdnProvider(networkText: string, nameservers: string[] = []): string | null {
	const haystack = `${networkText} ${nameservers.join(" ")}`.toLowerCase();
	const matched = CDN_SIGNATURES.find((sig) => haystack.includes(sig.keyword));
	return matched ? matched.name : null;
}

export function getIpRoleLabel(cdnProvider: string | null): string {
	return cdnProvider ? `CDN edge IP — ${cdnProvider}` : "Origin IP";
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
	let timer: NodeJS.Timeout | undefined;
	try {
		return await Promise.race([
			promise,
			new Promise<never>((_, reject) => {
				timer = setTimeout(() => reject(new Error("DNS lookup timed out")), ms);
			}),
		]);
	} finally {
		if (timer) clearTimeout(timer);
	}
}

async function resolveZoneNameservers(domain: string): Promise<string[]> {
	const labels = domain.split(".");
	for (let i = 0; i <= Math.max(0, labels.length - 2); i++) {
		const candidate = labels.slice(i).join(".");
		try {
			const ns = await withTimeout(dns.resolveNs(candidate), 2500);
			if (ns && ns.length > 0) {
				return ns.map((h) => h.toLowerCase().replace(/\.$/, ""));
			}
		} catch {
			// Walk up to parent label
		}
	}
	return [];
}

export async function resolveDomainAuthoritativeA(
	target: string
): Promise<AuthoritativeLookupResult | null> {
	const nameservers = await resolveZoneNameservers(target);

	if (nameservers.length > 0) {
		try {
			const nsIpLists = await Promise.all(
				nameservers.slice(0, 3).map((nsHost) =>
					withTimeout(dns.resolve4(nsHost), 2000).catch(() => [] as string[])
				)
			);
			const nsIps = Array.from(new Set(nsIpLists.flat())).filter(
				(ip) => !isPrivateIPv4(ip) && !isPrivateIPv6(ip)
			);

			if (nsIps.length > 0) {
				const authResolver = new dns.Resolver();
				authResolver.setServers(nsIps.slice(0, 4));
				const records = await withTimeout(
					authResolver.resolve4(target, { ttl: true }),
					3500
				);
				if (records && records.length > 0) {
					return {
						records: records.map((rec) => ({
							type: 1,
							data: rec.address,
							ttl: rec.ttl,
						})),
						nameservers,
						source: "authoritative-ns",
					};
				}
			}
		} catch {
			// Fall back to system recursive resolver below
		}
	}

	try {
		const records = await withTimeout(dns.resolve4(target, { ttl: true }), 3500);
		if (records && records.length > 0) {
			return {
				records: records.map((rec) => ({
					type: 1,
					data: rec.address,
					ttl: rec.ttl,
				})),
				nameservers,
				source: "recursive-dns",
			};
		}
	} catch {
		// Fall back to DoH below
	}

	try {
		const dohRes = await fetch(
			`https://dns.google/resolve?name=${encodeURIComponent(target)}&type=A`,
			{ signal: AbortSignal.timeout(4000) }
		);
		if (dohRes.ok) {
			const dohData = await dohRes.json();
			const answers = (dohData.Answer || []) as Array<{
				type: number;
				data: string;
				TTL: number;
			}>;
			const aRecords = answers
				.filter((ans) => ans.type === 1)
				.map((ans) => ({ type: 1, data: ans.data, ttl: ans.TTL }));
			if (aRecords.length > 0) {
				return {
					records: aRecords,
					nameservers,
					source: "doh-google",
				};
			}
		}
	} catch {
		// Ignore network fallback error
	}

	return null;
}
