---
layout: default
title: "Screenshots"
description: "MGEQuant indicators on real NQ charts in NinjaTrader 8. Open any capture full size, then flip through the whole set."
seo_title: "Screenshots of MGEQuant indicators on NQ charts"
---

<div class="sx-head">
  <span class="sx-badge"><i></i> Live charts · NQ</span>
  <h1>Screenshots</h1>
  <p>The indicators on real charts. Pick a capture to open it full size, then use the arrows to flip through.</p>
</div>

<div class="shot-grid sx-grid">
  <a class="shot" href="/assets/img/home/flowedge.jpg">
    <img src="/assets/img/home/flowedge.jpg" alt="FlowEdge on a 5-minute NQ chart: delta heatmap, session VWAP bands, pressure bubbles and a cumulative delta strip" loading="lazy" style="object-position: 40% 30%">
    <span class="shot-tag" data-t="Indicator">Indicator</span>
    <span class="shot-cap"><b>FlowEdge</b> delta heatmap, NQ</span>
  </a>
  <a class="shot" href="/assets/img/home/liquidity-heatmap.jpg">
    <img src="/assets/img/home/liquidity-heatmap.jpg" alt="Liquidity Heatmap marking sweeps of session highs and lows on a 5-minute NQ chart, with point of control and volume profile" loading="lazy" style="object-position: 30% 40%">
    <span class="shot-tag" data-t="Indicator">Indicator</span>
    <span class="shot-cap"><b>Liquidity Heatmap</b> sweeps marked</span>
  </a>
  <a class="shot" href="Base-Hit%20Scout%20V3.1/01-First_test_Aug1226.png">
    <img src="Base-Hit%20Scout%20V3.1/01-First_test_Aug1226.png" alt="Base-Hit Scout V3.1, first test" loading="lazy">
    <span class="shot-tag" data-t="Strategy">Strategy</span>
    <span class="shot-cap"><b>Base-Hit Scout V3.1</b> first test</span>
  </a>
  <a class="shot" href="MarketCoach/V3.1/August%20-%202026/001_Asia_Open_AplusSignal_Aug03_MC%20V%203.1.png">
    <img src="MarketCoach/V3.1/August%20-%202026/001_Asia_Open_AplusSignal_Aug03_MC%20V%203.1.png" alt="MarketCoach V3.1, A+ signal at Asia open" loading="lazy">
    <span class="shot-tag" data-t="MarketCoach">MarketCoach</span>
    <span class="shot-cap"><b>MarketCoach V3.1</b> A+ signal, Asia open</span>
  </a>
  <a class="shot" href="QAX/V5/August%20-%202026/102_QAX_Armed_Aug03_0420PM.png">
    <img src="QAX/V5/August%20-%202026/102_QAX_Armed_Aug03_0420PM.png" alt="QAX V5 armed state" loading="lazy">
    <span class="shot-tag" data-t="QAX">QAX</span>
    <span class="shot-cap"><b>QAX V5</b> armed</span>
  </a>
  <a class="shot" href="Three%20Musketeers/001_Musketeers_in_Action_NY_Aug06.png">
    <img src="Three%20Musketeers/001_Musketeers_in_Action_NY_Aug06.png" alt="Three Musketeers indicators in action, NY session" loading="lazy">
    <span class="shot-tag" data-t="Indicator">Indicator</span>
    <span class="shot-cap"><b>Three Musketeers</b> NY session</span>
  </a>
  <a class="shot" href="TradePilot/V5/August%20-%202026/201_Asia_Open_TP%20V5_Aug%2003.png">
    <img src="TradePilot/V5/August%20-%202026/201_Asia_Open_TP%20V5_Aug%2003.png" alt="TradePilot V5 at Asia open" loading="lazy">
    <span class="shot-tag" data-t="TradePilot">TradePilot</span>
    <span class="shot-cap"><b>TradePilot V5</b> Asia open</span>
  </a>
</div>

<style>
  .wrap, .site-nav { max-width: 1180px; }
  .sx-head { position: relative; overflow: hidden; margin: 6px 0 22px; padding: 30px 30px 26px; border-radius: 18px; background: linear-gradient(160deg,#121b2b 0%,#070b14 100%); border: 1px solid rgba(59,139,255,.28); border-bottom: 3px solid #3b8bff; box-shadow: 0 3px 0 #05080f, 0 18px 40px -24px rgba(59,139,255,.65); }
  .sx-head::before { content:""; position:absolute; inset:0; pointer-events:none; background-image: linear-gradient(rgba(59,139,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(59,139,255,.08) 1px, transparent 1px); background-size: 28px 28px; -webkit-mask-image: radial-gradient(ellipse at 85% 0%, #000 10%, transparent 70%); mask-image: radial-gradient(ellipse at 85% 0%, #000 10%, transparent 70%); }
  .sx-head > * { position: relative; }
  .sx-head h1 { margin: 0 0 8px; padding: 0; border: 0; color: #f2f5f9; font-size: clamp(1.75rem, 1.2rem + 2vw, 2.5rem); }
  .sx-head p { margin: 0; color: #c3ccd8; max-width: 60ch; }
  .sx-badge { display: inline-flex; align-items: center; gap: 8px; margin-bottom: 12px; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #8cc6ff; background: rgba(59,139,255,.12); border: 1px solid rgba(59,139,255,.4); }
  .sx-badge i { width: 7px; height: 7px; border-radius: 50%; background: #22c55e; animation: sxpulse 2s infinite; }
  @keyframes sxpulse { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.7); } 70%,100% { box-shadow: 0 0 0 8px rgba(34,197,94,0); } }

  .sx-grid { grid-template-columns: repeat(3, minmax(0,1fr)); gap: 18px; margin-top: 0; }
  .sx-grid .shot { --c: #3b8bff; position: relative; border-radius: 16px; border-top: 3px solid var(--c); box-shadow: 0 3px 0 rgba(0,0,0,.35); }
  .sx-grid .shot:has([data-t="MarketCoach"]) { --c: #22c55e; }
  .sx-grid .shot:has([data-t="QAX"]) { --c: #f5a524; }
  .sx-grid .shot:has([data-t="Strategy"]) { --c: #ef4444; }
  .sx-grid .shot:has([data-t="Indicator"]) { --c: #8b5cf6; }
  .sx-grid .shot img { height: auto; aspect-ratio: 16 / 10; }
  .sx-grid .shot:first-child { grid-column: 1 / -1; }
  .sx-grid .shot:first-child img { aspect-ratio: 21 / 8; }
  .sx-grid .shot::after { content: "\2922  Open"; position: absolute; top: 12px; right: 12px; padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; color: #f2f5f9; background: rgba(7,11,20,.78); border: 1px solid rgba(255,255,255,.18); opacity: 0; transform: translateY(-4px); transition: opacity .18s ease, transform .18s ease; }
  .sx-grid .shot:hover::after, .sx-grid .shot:focus-visible::after { opacity: 1; transform: none; }
  .shot-tag { position: absolute; top: 12px; left: 12px; padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #f2f5f9; background: color-mix(in oklab, var(--c) 70%, #070b14); box-shadow: 0 2px 0 rgba(0,0,0,.4); }
  .sx-grid .shot .shot-cap { padding: 12px 14px 14px; font-size: .9rem; color: var(--text-dim); border-top: 1px solid var(--border); }
  .sx-grid .shot .shot-cap b { display: block; margin-bottom: 2px; font-size: 1rem; color: var(--silver); }
  .sx-grid .shot:hover { transform: translateY(-5px); border-color: var(--c); box-shadow: 0 3px 0 rgba(0,0,0,.35), 0 18px 34px -18px color-mix(in oklab, var(--c) 80%, transparent); }
  .sx-grid .shot:hover img { transform: scale(1.04); }
  .sx-grid .shot:hover .shot-cap b { color: var(--c); }

  @media (max-width: 900px) { .sx-grid { grid-template-columns: repeat(2, minmax(0,1fr)); } .sx-grid .shot:first-child img { aspect-ratio: 16 / 8; } }
  @media (max-width: 600px) {
    .sx-head { padding: 22px 18px 18px; }
    .sx-grid { grid-template-columns: 1fr; gap: 14px; }
    .sx-grid .shot:first-child img { aspect-ratio: 16 / 10; }
    .sx-grid .shot::after { opacity: 1; transform: none; }
  }
  @media (hover: none) { .sx-grid .shot:hover { transform: none; } .sx-grid .shot:hover img { transform: none; } }
</style>
