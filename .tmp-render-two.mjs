import http from "node:http";
import fs from "node:fs";
import { execSync } from "node:child_process";
import sharp from "sharp";

const cacheHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px; height: 675px; overflow: hidden;
    background: radial-gradient(ellipse at 22% 28%, rgba(37,99,235,0.28), transparent 52%),
                radial-gradient(ellipse at 78% 72%, rgba(124,58,237,0.28), transparent 55%),
                radial-gradient(ellipse at 50% 50%, rgba(16,185,129,0.12), transparent 60%),
                linear-gradient(155deg, #030712 0%, #090e1d 48%, #050814 100%);
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    color: #f8fafc;
    position: relative;
  }
  canvas { position: absolute; inset: 0; z-index: 0; }
  .floor {
    position: absolute; left: -10%; right: -10%; bottom: -110px; height: 260px;
    background: radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.18), rgba(15,23,42,0.95) 65%);
    border-top: 1px solid rgba(148,163,184,0.16);
    transform: perspective(900px) rotateX(62deg);
    z-index: 1;
  }
  .scene {
    position: relative; z-index: 2; width: 100%; height: 100%;
    display: flex; align-items: center; justify-content: space-between;
    padding: 58px 72px;
  }
  .glass-panel {
    width: 332px; height: 420px; border-radius: 26px;
    background: linear-gradient(160deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.025) 100%);
    border: 1px solid rgba(255,255,255,0.16);
    box-shadow: 0 32px 80px -15px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.28), 0 0 40px rgba(37,99,235,0.14);
    backdrop-filter: blur(18px);
    padding: 24px;
    display: flex; flex-direction: column; justify-content: space-between;
    transform: perspective(1000px) rotateY(9deg);
  }
  .server-panel {
    width: 332px; height: 420px; border-radius: 26px;
    background: linear-gradient(200deg, rgba(30,41,59,0.75) 0%, rgba(15,23,42,0.94) 100%);
    border: 1px solid rgba(148,163,184,0.22);
    box-shadow: 0 32px 80px -15px rgba(0,0,0,0.85), inset 0 1px 1px rgba(255,255,255,0.2), 0 0 45px rgba(124,58,237,0.18);
    padding: 24px;
    display: flex; flex-direction: column; justify-content: space-between;
    transform: perspective(1000px) rotateY(-9deg);
  }
  .topbar { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 14px; }
  .dots { display: flex; gap: 7px; }
  .dot { width: 9px; height: 9px; border-radius: 50%; }
  .badge { font-family: ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; padding: 5px 11px; border-radius: 999px; background: rgba(16,185,129,0.16); border: 1px solid rgba(52,211,153,0.4); color: #6ee7b7; font-weight: 700; }
  .code-block {
    background: rgba(2,6,23,0.65); border: 1px solid rgba(148,163,184,0.14); border-radius: 14px; padding: 16px;
    font-family: ui-monospace, monospace; font-size: 12.5px; line-height: 1.7; color: #cbd5e1;
  }
  .k { color: #60a5fa; } .v { color: #34d399; } .p { color: #c084fc; }
  .meter { height: 64px; border-radius: 14px; background: rgba(15,23,42,0.7); border: 1px solid rgba(59,130,246,0.22); padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; }
  .bar-track { flex: 1; height: 8px; border-radius: 4px; background: rgba(255,255,255,0.08); margin-right: 12px; overflow: hidden; }
  .bar-fill { width: 88%; height: 100%; background: linear-gradient(90deg, #3b82f6, #10b981); border-radius: 4px; box-shadow: 0 0 12px rgba(16,185,129,0.7); }
  .center-orb {
    position: relative; width: 228px; height: 228px; border-radius: 50%;
    background: radial-gradient(circle at 32% 30%, rgba(59,130,246,0.28), rgba(15,23,42,0.85) 72%);
    border: 2px solid rgba(96,165,250,0.45);
    box-shadow: 0 0 60px rgba(37,99,235,0.35), inset 0 0 36px rgba(124,58,237,0.28);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
  }
  .ring-outer {
    position: absolute; inset: -24px; border-radius: 50%;
    border: 1.5px dashed rgba(96,165,250,0.42);
  }
  .ring-outer-2 {
    position: absolute; inset: -44px; border-radius: 50%;
    border: 1px solid rgba(167,139,250,0.22);
  }
  .clock-face { position: relative; width: 132px; height: 132px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,0.2); background: rgba(2,6,23,0.5); }
  .hand-h { position: absolute; left: 50%; top: 24px; width: 4px; height: 42px; margin-left: -2px; border-radius: 3px; background: #e2e8f0; transform-origin: bottom center; }
  .hand-m { position: absolute; left: 50%; top: 50%; width: 48px; height: 3.5px; margin-top: -1.75px; border-radius: 3px; background: linear-gradient(90deg, #60a5fa, #c084fc); box-shadow: 0 0 10px rgba(167,139,250,0.8); transform: rotate(22deg); transform-origin: left center; }
  .pin { position: absolute; left: 50%; top: 50%; width: 12px; height: 12px; margin: -6px; border-radius: 50%; background: #38bdf8; box-shadow: 0 0 12px #38bdf8; }
  .etag-chip {
    margin-top: 14px; font-family: ui-monospace, monospace; font-size: 13px; font-weight: 700; letter-spacing: 0.06em;
    padding: 7px 16px; border-radius: 999px; background: linear-gradient(90deg, #2563eb, #7c3aed);
    box-shadow: 0 8px 24px rgba(37,99,235,0.45);
  }
  .blade {
    background: linear-gradient(90deg, rgba(15,23,42,0.95), rgba(30,41,59,0.85));
    border: 1px solid rgba(148,163,184,0.2); border-radius: 14px; padding: 16px 18px;
    display: flex; align-items: center; justify-content: space-between;
    box-shadow: inset 0 1px 0 rgba(255,255,255,0.1);
  }
  .led { width: 10px; height: 10px; border-radius: 50%; box-shadow: 0 0 14px currentColor; }
  .blade-lines { flex: 1; margin-left: 14px; }
  .l1 { height: 8px; width: 72%; border-radius: 4px; background: rgba(148,163,184,0.35); margin-bottom: 8px; }
  .l2 { height: 6px; width: 48%; border-radius: 3px; background: rgba(148,163,184,0.18); }
  .tag-blue { font-family: ui-monospace, monospace; font-size: 11px; color: #93c5fd; background: rgba(37,99,235,0.18); padding: 4px 10px; border-radius: 8px; border: 1px solid rgba(59,130,246,0.3); }
</style>
</head>
<body>
<canvas id="bg" width="1200" height="675"></canvas>
<div class="floor"></div>
<div class="scene">
  <div class="glass-panel">
    <div class="topbar">
      <div class="dots"><div class="dot" style="background:#ef4444"></div><div class="dot" style="background:#f59e0b"></div><div class="dot" style="background:#10b981"></div></div>
      <span class="badge">HTTP/2 304</span>
    </div>
    <div class="code-block">
      <div><span class="k">GET</span> /guide HTTP/2</div>
      <div><span class="p">If-None-Match:</span> "a19f"</div>
      <div style="margin-top:10px;border-top:1px solid rgba(255,255,255,0.08);padding-top:10px;"><span class="v">304 Not Modified</span></div>
      <div><span class="k">Cache-Control:</span> s-maxage=60</div>
      <div><span class="k">Age:</span> <span class="v">14s</span> · HIT</div>
    </div>
    <div class="meter">
      <div class="bar-track"><div class="bar-fill"></div></div>
      <span style="font-family:ui-monospace,monospace;font-size:12px;color:#6ee7b7;font-weight:700">0.4ms</span>
    </div>
  </div>

  <div style="display:flex;flex-direction:column;align-items:center;">
    <div class="center-orb">
      <div class="ring-outer"></div>
      <div class="ring-outer-2"></div>
      <div class="clock-face">
        <div class="hand-h"></div>
        <div class="hand-m"></div>
        <div class="pin"></div>
      </div>
    </div>
    <div class="etag-chip">ETag · SWR</div>
  </div>

  <div class="server-panel">
    <div class="topbar">
      <span style="font-family:ui-monospace,monospace;font-size:12px;color:#94a3b8;letter-spacing:0.1em">ORIGIN EDGE</span>
      <span class="tag-blue">IMMUTABLE</span>
    </div>
    <div class="blade"><div class="led" style="color:#34d399;background:#34d399"></div><div class="blade-lines"><div class="l1"></div><div class="l2"></div></div><span class="tag-blue">200 OK</span></div>
    <div class="blade"><div class="led" style="color:#38bdf8;background:#38bdf8"></div><div class="blade-lines"><div class="l1" style="width:84%"></div><div class="l2"></div></div><span class="tag-blue">CDN HIT</span></div>
    <div class="blade"><div class="led" style="color:#a78bfa;background:#a78bfa"></div><div class="blade-lines"><div class="l1" style="width:62%"></div><div class="l2"></div></div><span class="tag-blue">304 SWR</span></div>
  </div>
</div>
<script>
const c = document.getElementById("bg"), ctx = c.getContext("2d");
// Subtle fiber arcs & glowing light particles
ctx.strokeStyle = "rgba(59,130,246,0.28)"; ctx.lineWidth = 2.5;
for (let i = -3; i <= 3; i++) {
  ctx.beginPath(); ctx.moveTo(395, 337 + i*14); ctx.bezierCurveTo(490, 250 + i*16, 710, 420 + i*16, 805, 337 + i*14); ctx.stroke();
}
for (let i = 0; i < 90; i++) {
  const x = (Math.sin(i*17.3)*0.5+0.5)*1200, y = (Math.cos(i*23.1)*0.5+0.5)*675, r = (i%3)+0.6;
  ctx.fillStyle = i%3===0 ? "rgba(96,165,250,0.35)" : i%3===1 ? "rgba(167,139,250,0.3)" : "rgba(52,211,153,0.28)";
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.fill();
}
</script>
</body></html>`;

const typeHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px; height: 675px; overflow: hidden;
    background: radial-gradient(ellipse at 25% 24%, rgba(37,99,235,0.30), transparent 52%),
                radial-gradient(ellipse at 78% 76%, rgba(124,58,237,0.26), transparent 52%),
                linear-gradient(145deg, #030712 0%, #0b1120 55%, #050814 100%);
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
    color: #f8fafc;
    position: relative;
  }
  .grid-bg {
    position: absolute; inset: 0;
    background-image: linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse at center, black 40%, transparent 85%);
  }
  .scene {
    position: relative; z-index: 2; width: 100%; height: 100%;
    padding: 54px 68px; display: grid; grid-template-columns: 1.05fr 1fr; gap: 36px; align-items: center;
  }
  .left-col { display: flex; flex-direction: column; gap: 22px; }
  .glass-spec {
    border-radius: 26px; padding: 30px 34px;
    background: linear-gradient(150deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02));
    border: 1px solid rgba(255,255,255,0.16);
    box-shadow: 0 30px 70px -15px rgba(0,0,0,0.75), inset 0 1px 1px rgba(255,255,255,0.28);
    backdrop-filter: blur(20px);
    position: relative;
  }
  .aa-row { display: flex; align-items: baseline; justify-content: space-between; border-bottom: 1px dashed rgba(96,165,250,0.4); padding-bottom: 14px; }
  .aa {
    font-size: 126px; font-weight: 800; line-height: 0.95; letter-spacing: -0.04em;
    background: linear-gradient(135deg, #ffffff 10%, #93c5fd 60%, #c4b5fd 100%);
    -webkit-background-clip: text; color: transparent;
    filter: drop-shadow(0 12px 24px rgba(37,99,235,0.35));
  }
  .wcag-pill {
    font-family: ui-monospace, monospace; font-size: 13px; font-weight: 700; color: #6ee7b7;
    background: rgba(16,185,129,0.15); border: 1px solid rgba(52,211,153,0.45);
    padding: 8px 14px; border-radius: 12px;
  }
  .metrics-row { margin-top: 18px; display: flex; gap: 24px; font-family: ui-monospace, monospace; font-size: 12px; color: #94a3b8; }
  .swatches {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;
  }
  .swatch {
    height: 112px; border-radius: 18px; padding: 14px;
    display: flex; flex-direction: column; justify-content: space-between;
    border: 1px solid rgba(255,255,255,0.16);
    box-shadow: 0 18px 40px -12px rgba(0,0,0,0.65);
  }
  .swatch .ratio { font-family: ui-monospace, monospace; font-size: 18px; font-weight: 800; }
  .swatch .grade { font-size: 11px; font-weight: 700; opacity: 0.85; letter-spacing: 0.08em; }

  .form-card {
    border-radius: 28px; padding: 34px;
    background: linear-gradient(165deg, rgba(15,23,42,0.88), rgba(2,6,23,0.96));
    border: 1px solid rgba(148,163,184,0.22);
    box-shadow: 0 36px 90px -18px rgba(0,0,0,0.88), inset 0 1px 1px rgba(255,255,255,0.2), 0 0 60px rgba(37,99,235,0.16);
    display: flex; flex-direction: column; gap: 20px;
  }
  .field-label { font-size: 13px; font-weight: 600; color: #cbd5e1; margin-bottom: 8px; display: flex; justify-content: space-between; }
  .input-focus {
    height: 54px; border-radius: 14px; padding: 0 18px;
    background: rgba(15,23,42,0.9); border: 2px solid #3b82f6;
    box-shadow: 0 0 0 5px rgba(59,130,246,0.24), 0 0 28px rgba(59,130,246,0.28);
    display: flex; align-items: center; justify-content: space-between; font-size: 15px; color: #ffffff;
  }
  .input-valid {
    height: 54px; border-radius: 14px; padding: 0 18px;
    background: rgba(15,23,42,0.75); border: 1.5px solid rgba(52,211,153,0.6);
    display: flex; align-items: center; justify-content: space-between; font-size: 15px; color: #e2e8f0;
  }
  .cta-btn {
    margin-top: 6px; height: 54px; border-radius: 14px;
    background: linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #7c3aed 100%);
    box-shadow: 0 14px 30px rgba(37,99,235,0.45), inset 0 1px 1px rgba(255,255,255,0.3);
    display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 700; color: #ffffff;
  }
</style>
</head>
<body>
<div class="grid-bg"></div>
<div class="scene">
  <div class="left-col">
    <div class="glass-spec">
      <div class="aa-row">
        <div class="aa">Aa</div>
        <div class="wcag-pill">WCAG AAA</div>
      </div>
      <div class="metrics-row">
        <span>measure: 64ch</span>
        <span>·</span>
        <span>line-height: 1.65</span>
        <span>·</span>
        <span>base: 1rem</span>
      </div>
    </div>
    <div class="swatches">
      <div class="swatch" style="background:#020617;color:#ffffff"><span class="ratio">18.4:1</span><span class="grade">AAA PASS</span></div>
      <div class="swatch" style="background:#1d4ed8;color:#ffffff"><span class="ratio">6.7:1</span><span class="grade">AA LARGE</span></div>
      <div class="swatch" style="background:#6d28d9;color:#ffffff"><span class="ratio">7.1:1</span><span class="grade">AAA PASS</span></div>
      <div class="swatch" style="background:#f8fafc;color:#0f172a"><span class="ratio">16.1:1</span><span class="grade">AAA PASS</span></div>
    </div>
  </div>
  <div class="form-card">
    <div style="font-size:18px;font-weight:700;color:#ffffff;letter-spacing:-0.01em;">Accessible Form Pattern</div>
    <div>
      <div class="field-label"><span>Email address</span><span style="color:#60a5fa;font-family:ui-monospace,monospace;font-size:11px;">:focus-visible</span></div>
      <div class="input-focus"><span>editor@domain.com</span><span style="width:2px;height:20px;background:#60a5fa;"></span></div>
    </div>
    <div>
      <div class="field-label"><span>Display contrast</span><span style="color:#34d399;font-family:ui-monospace,monospace;font-size:11px;">aria-invalid="false"</span></div>
      <div class="input-valid"><span>Verified 4.5:1 luminance</span><span style="color:#34d399;font-weight:800;">✓</span></div>
    </div>
    <div class="cta-btn">Submit Form</div>
  </div>
</div>
</body></html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(req.url === "/type" ? typeHtml : cacheHtml);
});

await new Promise((r) => server.listen(4199, "127.0.0.1", r));

try {
  execSync(`mkdir -p .playwright-cli`);
  execSync(`playwright-cli open http://127.0.0.1:4199/cache && playwright-cli resize 1200 675 && playwright-cli screenshot --filename=.playwright-cli/render-cache.png`, { stdio: "inherit" });
  execSync(`playwright-cli goto http://127.0.0.1:4199/type && playwright-cli screenshot --filename=.playwright-cli/render-type.png`, { stdio: "inherit" });
  execSync(`playwright-cli close`, { stdio: "ignore" });

  for (const [src, dest] of [
    [".playwright-cli/render-cache.png", "public/images/blog/http-cache-control-etag-guide.webp"],
    [".playwright-cli/render-type.png", "public/images/blog/accessible-typography-contrast-forms.webp"],
  ]) {
    const buf = await sharp(src).resize(1200, 675).webp({ quality: 86, effort: 5 }).toBuffer();
    fs.writeFileSync(dest, buf);
    console.log(dest, "->", (buf.length / 1024).toFixed(1), "KB");
  }
} finally {
  server.close();
}
