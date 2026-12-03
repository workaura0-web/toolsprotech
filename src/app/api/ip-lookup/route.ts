import { NextRequest, NextResponse } from "next/server";
import { isPrivateIPv4, isPrivateIPv6, isValidDomain, isValidIP } from "@/lib/security";
import { detectCdnProvider, resolveDomainAuthoritativeA } from "@/lib/dns-lookup";

interface NetworkMetadata {
	asn: string;
	organization: string;
}

async function fetchNetworkMetadata(ip: string): Promise<NetworkMetadata> {
	const ipApiKey = process.env.IPAPI_KEY?.trim();
	const providers: string[] = [
		`https://ipwho.is/${ip}`,
		`https://ipapi.co/${ip}/json/`,
	];

	if (ipApiKey) {
		providers.push(`https://api.ipapi.com/${ip}?access_key=${encodeURIComponent(ipApiKey)}`);
	}

	for (const url of providers) {
		try {
			const res = await fetch(url, {
				headers: { Accept: "application/json" },
				signal: AbortSignal.timeout(3500),
			});
			if (!res.ok) continue;
			const d = await res.json();
			if (!d || d.success === false || d.error) continue;

			const rawOrg = d.connection?.org || d.org || d.connection?.isp || d.isp || "";
			const rawAsnValue = d.connection?.asn || d.asn || "";
			const formattedAsn = rawAsnValue
				? String(rawAsnValue).toUpperCase().startsWith("AS")
					? String(rawAsnValue)
					: `AS${rawAsnValue}`
				: "Unavailable";

			return {
				asn: formattedAsn,
				organization: String(rawOrg || "Unavailable"),
			};
		} catch {
			// Continue to next metadata provider
		}
	}

	return {
		asn: "Unavailable",
		organization: "Unavailable",
	};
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

	target = target.toLowerCase().trim();
	target = target.replace(/^https?:\/\//, "");
	target = target.replace(/^www\./, "");
	target = target.split("/")[0].split("?")[0].split("#")[0];

	let resolvedIp = "";
	let isDomain = false;
	let nameservers: string[] = [];
	let dnsRecords: Array<{ type: number; data: string; ttl: number }> = [];

	if (isValidIP(target)) {
		if (isPrivateIPv4(target) || isPrivateIPv6(target)) {
			return NextResponse.json(
				{ error: "Target address belongs to a private or restricted network range" },
				{ status: 403 }
			);
		}
		resolvedIp = target;
		dnsRecords = [{ type: 1, data: target, ttl: 300 }];
	} else if (isValidDomain(target)) {
		isDomain = true;
		const lookup = await resolveDomainAuthoritativeA(target);

		if (!lookup || lookup.records.length === 0) {
			return NextResponse.json(
				{
					domain: target,
					ipAddress: "IP unavailable",
					originAvailable: false,
					ipVersion: "Unavailable",
					asn: "Unavailable",
					organization: "Unavailable",
					isCdnProxy: false,
					cdnProvider: null,
					dnsRecords: [],
					note: "IP unavailable — unable to resolve an authoritative public A record for this domain.",
				},
				{ status: 200 }
			);
		}

		for (const rec of lookup.records) {
			if (isPrivateIPv4(rec.data) || isPrivateIPv6(rec.data)) {
				return NextResponse.json(
					{ error: "Domain resolves to a restricted or private internal address" },
					{ status: 403 }
				);
			}
		}

		resolvedIp = lookup.records[0].data;
		nameservers = lookup.nameservers;
		dnsRecords = lookup.records;
	} else {
		return NextResponse.json(
			{ error: "Invalid domain or IP format" },
			{ status: 400 }
		);
	}

	const network = await fetchNetworkMetadata(resolvedIp);
	const cdnProvider = detectCdnProvider(
		`${network.organization} ${network.asn}`,
		nameservers
	);
	const isCdnProxy = Boolean(cdnProvider);

	if (isCdnProxy) {
		const nsRecords = nameservers.map((nsHost) => ({
			type: 2,
			data: nsHost,
			ttl: 300,
		}));
		return NextResponse.json({
			domain: isDomain ? target : undefined,
			ipAddress: "IP unavailable",
			originAvailable: false,
			ipVersion: "Unavailable",
			asn: network.asn,
			organization: network.organization,
			isCdnProxy: true,
			cdnProvider,
			dnsRecords: nsRecords,
			note: `IP unavailable — ${target} routes through ${cdnProvider} edge DNS, so the true origin server IP cannot be resolved via public DNS.`,
		});
	}

	const nsRecords = nameservers.map((nsHost) => ({
		type: 2,
		data: nsHost,
		ttl: 300,
	}));

	return NextResponse.json({
		domain: isDomain ? target : undefined,
		ipAddress: resolvedIp,
		originAvailable: true,
		ipVersion: resolvedIp.includes(":") ? "IPv6" : "IPv4",
		asn: network.asn,
		organization: network.organization,
		isCdnProxy: false,
		cdnProvider: null,
		dnsRecords: [...dnsRecords, ...nsRecords],
	});
}
