import { NextRequest, NextResponse } from "next/server";
import { isPrivateIPv4, isPrivateIPv6, isValidDomain, isValidIP } from "@/lib/security";
import dns from "node:dns/promises";

interface DNSAnswer {
	name: string;
	type: number;
	TTL: number;
	data: string;
}

export async function GET(request: NextRequest) {
	const { searchParams } = new URL(request.url);
	let target = searchParams.get("domain") || searchParams.get("ip");

	if (!target) {
		return NextResponse.json(
			{ error: "Domain or IP parameter is required" },
			{ status: 400 }
		);
	}

	// Clean input
	target = target.toLowerCase().trim();
	target = target.replace(/^https?:\/\//, "");
	target = target.replace(/^www\./, "");
	target = target.split("/")[0].split("?")[0].split("#")[0];

	let resolvedIp = "";
	let isDomain = false;
	const dnsRecords: Array<{ type: number; data: string; ttl: number }> = [];

	if (isValidIP(target)) {
		if (isPrivateIPv4(target) || isPrivateIPv6(target)) {
			return NextResponse.json(
				{ error: "Target address belongs to a private or restricted network range" },
				{ status: 403 }
			);
		}
		resolvedIp = target;
	} else if (isValidDomain(target)) {
		isDomain = true;
		try {
			// Resolve domain using node dns
			const addresses = await dns.resolve4(target);
			if (!addresses || addresses.length === 0) {
				return NextResponse.json(
					{ error: "Domain does not have an active A record" },
					{ status: 404 }
				);
			}
			// SSRF protection: ensure resolved IP is public
			for (const addr of addresses) {
				if (isPrivateIPv4(addr) || isPrivateIPv6(addr)) {
					return NextResponse.json(
						{ error: "Domain resolves to a restricted or private internal address" },
						{ status: 403 }
					);
				}
				dnsRecords.push({ type: 1, data: addr, ttl: 300 });
			}
			resolvedIp = addresses[0];
		} catch (dnsErr) {
			// Try DNS over HTTPS fallback
			try {
				const dohRes = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(target)}&type=A`, {
					signal: AbortSignal.timeout(4000),
				});
				if (dohRes.ok) {
					const dohData = await dohRes.json();
					if (dohData.Answer && dohData.Answer.length > 0) {
						for (const ans of dohData.Answer as DNSAnswer[]) {
							if (ans.type === 1) {
								if (isPrivateIPv4(ans.data) || isPrivateIPv6(ans.data)) {
									return NextResponse.json(
										{ error: "Domain resolves to a restricted internal address" },
										{ status: 403 }
									);
								}
								dnsRecords.push({ type: ans.type, data: ans.data, ttl: ans.TTL });
								if (!resolvedIp) resolvedIp = ans.data;
							}
						}
					}
				}
			} catch {
				// Ignore
			}

			if (!resolvedIp) {
				return NextResponse.json(
					{ error: "Unable to resolve host name. Verify spelling and DNS status." },
					{ status: 404 }
				);
			}
		}
	} else {
		return NextResponse.json(
			{ error: "Invalid domain or IP format" },
			{ status: 400 }
		);
	}

	const ipApiKey = process.env.IPAPI_KEY || "PASTE_YOUR_KEY_HERE";

	interface GeoRecord {
		country: string;
		region: string;
		city: string;
		latitude: number;
		longitude: number;
		isp: string;
		asn: string;
		timezone: string;
		hosting: string;
	}

	const providers: string[] = [
		`https://ipwho.is/${resolvedIp}`,
		`https://ipapi.co/${resolvedIp}/json/`,
	];

	if (ipApiKey && ipApiKey !== "PASTE_YOUR_KEY_HERE") {
		providers.push(`https://api.ipapi.com/${resolvedIp}?access_key=${encodeURIComponent(ipApiKey)}`);
	}

	let geoData: GeoRecord | null = null;

	for (const url of providers) {
		try {
			const res = await fetch(url, {
				headers: { Accept: "application/json" },
				signal: AbortSignal.timeout(4000),
			});
			if (!res.ok) continue;
			const d = await res.json();
			if (!d || d.success === false || d.error) continue;

			const country = d.country_name || d.country;
			if (!country) continue;

			const rawTimezone =
				typeof d.timezone === "object" && d.timezone !== null
					? d.timezone.id || d.timezone.abbr || "UTC"
					: d.timezone || d.time_zone?.id || d.time_zone || "UTC";

			const rawIsp = d.connection?.isp || d.connection?.org || d.org || d.isp || "";
			const rawOrg = d.connection?.org || d.org || d.connection?.isp || d.isp || "";
			const rawAsnValue = d.connection?.asn || d.asn || "";
			const formattedAsn = rawAsnValue
				? String(rawAsnValue).toUpperCase().startsWith("AS")
					? String(rawAsnValue)
					: `AS${rawAsnValue}`
				: "Unavailable";

			geoData = {
				country: String(country || "Unknown"),
				region: String(d.region_name || d.region || "Unknown"),
				city: String(d.city || "Unknown"),
				latitude: Number(d.latitude ?? d.lat ?? 0),
				longitude: Number(d.longitude ?? d.lon ?? 0),
				isp: String(rawIsp || "Unavailable"),
				asn: formattedAsn,
				timezone: String(rawTimezone || "UTC"),
				hosting: String(rawOrg || rawIsp || "Unavailable"),
			};
			break;
		} catch {
			// Continue to next provider
		}
	}

	const finalGeo = geoData || {
		country: "Unknown",
		region: "Unknown",
		city: "Unknown",
		latitude: 0,
		longitude: 0,
		isp: "Unavailable",
		asn: "Unavailable",
		timezone: "UTC",
		hosting: "Unavailable",
	};

	const networkText = `${finalGeo.isp} ${finalGeo.hosting} ${finalGeo.asn}`.toLowerCase();
	const cdnSignatures: Array<{ keyword: string; name: string }> = [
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

	const matchedCdn = cdnSignatures.find((c) => networkText.includes(c.keyword));

	return NextResponse.json({
		domain: isDomain ? target : undefined,
		ipAddress: resolvedIp,
		ipVersion: resolvedIp.includes(":") ? "IPv6" : "IPv4",
		location: {
			country: finalGeo.country,
			region: finalGeo.region,
			city: finalGeo.city,
			latitude: finalGeo.latitude,
			longitude: finalGeo.longitude,
		},
		isp: finalGeo.isp,
		organization: finalGeo.hosting,
		asn: finalGeo.asn,
		timezone: finalGeo.timezone,
		hostingProvider: finalGeo.hosting,
		isCdnProxy: Boolean(matchedCdn),
		cdnProvider: matchedCdn?.name ?? null,
		dnsRecords: dnsRecords.length > 0 ? dnsRecords : [{ type: 1, data: resolvedIp, ttl: 300 }],
	});
}
