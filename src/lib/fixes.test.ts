import assert from "node:assert/strict";
import test from "node:test";
import QRCode from "qrcode";
import { getContrastRatio, getRelativeLuminance, getWcagCompliance } from "./color-utils";
import {
	computePercentChange,
	computePercentDifference,
	computePercentOf,
	computeWhatPercent,
} from "./percentage";
import { analyzeUrlSafety } from "./url-safety";

test("WCAG 2.1 contrast ratio matches #2563EB vs white and black with exact AA/AAA flags", () => {
	assert.equal(getRelativeLuminance("#000000"), 0);
	assert.ok(Math.abs(getRelativeLuminance("#FFFFFF") - 1) < 1e-6);

	const vsWhite = getWcagCompliance(getContrastRatio("#2563EB", "#FFFFFF"));
	assert.equal(vsWhite.ratioFormatted, "5.17:1");
	assert.equal(vsWhite.normalAA, true);
	assert.equal(vsWhite.normalAAA, false);
	assert.equal(vsWhite.largeAA, true);
	assert.equal(vsWhite.largeAAA, true);

	const vsBlack = getWcagCompliance(getContrastRatio("#2563EB", "#000000"));
	assert.equal(vsBlack.ratioFormatted, "4.06:1");
	assert.equal(vsBlack.normalAA, false);
	assert.equal(vsBlack.normalAAA, false);
	assert.equal(vsBlack.largeAA, true);
	assert.equal(vsBlack.largeAAA, false);
});

test("percentage helpers calculate all four modes and handle zero denominators safely", () => {
	assert.equal(computePercentOf("25", "200"), "50.00");
	assert.equal(computeWhatPercent("50", "200"), "25.00");
	assert.equal(computeWhatPercent("50", "0"), "");
	assert.equal(computePercentChange("80", "100"), "25.00");
	assert.equal(computePercentChange("0", "100"), "");
	assert.equal(computePercentDifference("80", "100"), "22.22");
	assert.equal(computePercentDifference("100", "80"), "22.22");
	assert.equal(computePercentDifference("0", "0"), "");
	assert.equal(computePercentDifference("-50", "50"), "");
});

test("url-safety removes fake blacklist check and flags raw-IP HTTP phishing URL as dangerous", () => {
	const risky = analyzeUrlSafety("http://192.0.2.45/login-verify-account.php");
	assert.equal(risky.status, "dangerous");
	assert.equal(risky.score, 15);
	assert.equal("notBlacklisted" in risky.checks, false);
	assert.ok(risky.warnings.every((w) => !/blacklist/i.test(w)));
	assert.ok(risky.recommendations.some((r) => /no live blacklist lookup/i.test(r)));

	const clean = analyzeUrlSafety("https://example.com");
	assert.equal(clean.status, "safe");
	assert.equal(clean.score, 100);
	assert.equal("notBlacklisted" in clean.checks, false);
});

test("qrcode SVG export produces valid vector SVG XML for toolsprotech.com", async () => {
	const svg = await QRCode.toString("https://toolsprotech.com", {
		type: "svg",
		width: 256,
		margin: 2,
		color: { dark: "#000000", light: "#ffffff" },
	});
	assert.match(svg, /^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
	assert.match(svg, /<\/svg>\s*$/);
	assert.ok(svg.includes("<path"));
});
