'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { CoverKey } from './data';

/* ──────────────────────────────────────────────────────────────
   Animated "interface covers". Each one is a small designed UI
   (drawn in code, 640×400 coordinate space, scaled to fit) that
   loops quietly. They are concept art — not screenshots.
   ────────────────────────────────────────────────────────────── */

export const COVER_CSS = `
@keyframes cvReveal { 0%{clip-path:inset(0 100% 0 0)} 32%{clip-path:inset(0 0 0 0)} 90%{clip-path:inset(0 0 0 0);opacity:1} 100%{clip-path:inset(0 0 0 0);opacity:0} }
@keyframes cvBlink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
@keyframes cvProgress { 0%{width:6%} 85%{width:100%} 100%{width:100%} }
@keyframes cvGrowX { 0%,8%{transform:scaleX(0)} 35%,90%{transform:scaleX(1)} 100%{transform:scaleX(0)} }
@keyframes cvGrowY { 0%,8%{transform:scaleY(0)} 35%,90%{transform:scaleY(1)} 100%{transform:scaleY(0)} }
@keyframes cvFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
@keyframes cvPulse { 0%,100%{opacity:.35} 50%{opacity:1} }
@keyframes cvMarker { 0%,6%{left:0%} 30%,88%{left:var(--x)} 100%{left:0%} }
@keyframes cvGauge { 0%,6%{stroke-dashoffset:239} 35%,88%{stroke-dashoffset:var(--off)} 100%{stroke-dashoffset:239} }
@keyframes cvDraw { 0%,6%{stroke-dashoffset:1} 40%,90%{stroke-dashoffset:0} 100%{stroke-dashoffset:1} }
@keyframes cvDash { to{stroke-dashoffset:-24} }
@keyframes cvBounce { 0%,100%{transform:scale(1)} 50%{transform:scale(1.25)} }
@keyframes cvSweep { 0%{transform:translateX(-120%)} 100%{transform:translateX(220%)} }
.cv-reveal{animation:cvReveal 9s ease-in-out infinite}
.cv-blink{animation:cvBlink 1s step-start infinite}
.cv-progress{animation:cvProgress 6s ease-in-out infinite}
.cv-growx{transform-origin:left center;animation:cvGrowX 9s cubic-bezier(.2,.8,.2,1) infinite}
.cv-growy{transform-origin:center bottom;animation:cvGrowY 9s cubic-bezier(.2,.8,.2,1) infinite}
.cv-float{animation:cvFloat 5s ease-in-out infinite}
.cv-pulse{animation:cvPulse 1.8s ease-in-out infinite}
.cv-marker{animation:cvMarker 9s cubic-bezier(.2,.8,.2,1) infinite}
.cv-gauge{animation:cvGauge 9s cubic-bezier(.2,.8,.2,1) infinite}
.cv-draw{stroke-dasharray:1;animation:cvDraw 9s ease-in-out infinite}
.cv-dash{animation:cvDash 1.4s linear infinite}
.cv-bounce{animation:cvBounce 2.4s ease-in-out infinite}
.cv-sweep{animation:cvSweep 3.2s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){
  .cv-reveal,.cv-blink,.cv-progress,.cv-growx,.cv-growy,.cv-float,.cv-pulse,.cv-marker,.cv-gauge,.cv-draw,.cv-dash,.cv-bounce,.cv-sweep{animation:none!important}
}
`;

/* ---------- scaled stage + browser chrome ---------- */

function Stage({ url, children }: { url: string; children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const [s, setS] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const update = () => setS(el.clientWidth / 640);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrap}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: '640 / 400', background: '#0A0B10', borderRadius: 14 }}
    >
      <div
        className="absolute left-0 top-0"
        style={{ width: 640, height: 400, transform: `scale(${s})`, transformOrigin: '0 0', opacity: s ? 1 : 0 }}
      >
        <div className="flex h-[30px] items-center gap-[6px] border-b border-white/10 bg-white/[0.04] px-3">
          <span className="h-[8px] w-[8px] rounded-full bg-[#FF5F57]" />
          <span className="h-[8px] w-[8px] rounded-full bg-[#FEBC2E]" />
          <span className="h-[8px] w-[8px] rounded-full bg-[#28C840]" />
          <div className="mx-3 flex h-[16px] flex-1 items-center rounded-full bg-white/[0.06] px-3 font-mono text-[8px] text-white/50">
            {url}
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 top-[30px] overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

/* ---------- 01 · RAGForge ---------- */

function RagCover() {
  const files = ['policy_2024.pdf', 'terms_v3.docx', 'faq.md', 'handbook.pdf'];
  const sources: [string, number][] = [
    ['policy_2024.pdf · p.4', 92],
    ['terms_v3.docx · p.12', 87],
    ['faq.md · §2', 81],
  ];
  const lines = [
    'Enterprise plans are refundable within 30 days of purchase,',
    'provided usage stays under the contracted limit [1]. After that',
    'window, refunds are prorated according to the service terms [2].',
  ];
  return (
    <div
      className="flex h-full text-white"
      style={{ background: 'radial-gradient(520px 260px at 85% 0%, rgba(77,139,255,.20), transparent 60%), #0A0C14' }}
    >
      <aside className="flex w-[150px] shrink-0 flex-col gap-[7px] border-r border-white/10 p-3">
        <div className="mb-1 font-mono text-[8px] uppercase tracking-[.16em] text-white/40">Library</div>
        {files.map((f) => (
          <div key={f} className="flex items-center gap-2 rounded-md bg-white/[0.045] px-2 py-[6px]">
            <span className="h-[12px] w-[10px] rounded-[2px] bg-[#4D8BFF]/60" />
            <span className="truncate text-[9px] text-white/80">{f}</span>
            <span className="ml-auto h-[5px] w-[5px] rounded-full bg-emerald-400" />
          </div>
        ))}
        <div className="rounded-md border border-dashed border-white/25 px-2 py-[6px]">
          <div className="text-[9px] text-white/60">report_q3.pdf · indexing</div>
          <div className="mt-[5px] h-[3px] overflow-hidden rounded-full bg-white/10">
            <div className="cv-progress h-full bg-[#4D8BFF]" />
          </div>
        </div>
      </aside>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="max-w-[72%] self-end rounded-xl rounded-br-sm bg-white/10 px-3 py-2 text-[10px] leading-snug text-white/90">
          What is the refund policy for enterprise plans?
        </div>
        <div className="flex gap-2">
          <span className="mt-[2px] h-[18px] w-[18px] shrink-0 rounded-full" style={{ background: 'linear-gradient(135deg,#4D8BFF,#38E1FF)' }} />
          <div className="rounded-xl rounded-tl-sm border border-white/10 bg-white/[0.035] px-3 py-2">
            <div className="mb-1 font-mono text-[8px] uppercase tracking-[.14em] text-[#7FB0FF]">RAGForge · grounded answer</div>
            {lines.map((l, i) => (
              <div key={l} className="cv-reveal whitespace-nowrap text-[9.5px] leading-[1.55] text-white/85" style={{ animationDelay: `${i * 0.35}s` }}>
                {l}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-[6px] pl-[26px]">
          {sources.map(([s, score], i) => (
            <div key={s} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-[5px]">
              <div className="flex items-center gap-[5px] text-[8px] text-white/70">
                <span className="rounded-[3px] bg-[#4D8BFF]/30 px-[3px] font-mono text-[#9CC2FF]">{i + 1}</span>
                {s}
              </div>
              <div className="mt-[4px] h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div className="cv-growx h-full bg-[#4D8BFF]" style={{ width: `${score}%`, animationDelay: `${i * 0.2}s` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-[7px]">
          <span className="text-[9px] text-white/40">Ask anything about your documents</span>
          <span className="cv-blink h-[10px] w-[1px] bg-white/70" />
          <span className="ml-auto h-[16px] w-[16px] rounded-full" style={{ background: 'linear-gradient(135deg,#4D8BFF,#38E1FF)' }} />
        </div>
      </div>
    </div>
  );
}

/* ---------- 02 · Health Insights Agent ---------- */

function HealthCover() {
  const rows: [string, string, number, 'ok' | 'warn' | 'low'][] = [
    ['Hemoglobin', '13.8 g/dL', 52, 'ok'],
    ['Fasting Glucose', '92 mg/dL', 44, 'ok'],
    ['Total Cholesterol', '214 mg/dL', 82, 'warn'],
    ['Vitamin D', '18 ng/mL', 14, 'low'],
  ];
  const tone = {
    ok: ['In range', '#34D399'],
    warn: ['Borderline', '#F5B53D'],
    low: ['Low', '#FF7A59'],
  } as const;
  return (
    <div
      className="flex h-full flex-col gap-3 p-4 text-white"
      style={{ background: 'radial-gradient(520px 260px at 10% 0%, rgba(52,211,153,.18), transparent 60%), #08110F' }}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[8px] uppercase tracking-[.16em] text-emerald-300/70">Health Insights Agent</div>
          <div className="text-[13px] font-semibold">Blood Report Analysis</div>
        </div>
        <span className="rounded-full border border-white/15 px-2 py-[3px] font-mono text-[8px] text-white/60">sample data</span>
      </div>
      <div className="flex gap-3">
        <div className="flex w-[118px] shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <svg width="86" height="86" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="38" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="8" />
            <circle
              className="cv-gauge"
              cx="48" cy="48" r="38" fill="none" stroke="#34D399" strokeWidth="8" strokeLinecap="round"
              strokeDasharray="239" transform="rotate(-90 48 48)"
              style={{ ['--off' as string]: 239 * (1 - 0.82) }}
            />
            <text x="48" y="53" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700">82</text>
          </svg>
          <div className="mt-1 text-[9px] text-white/60">Overall score</div>
        </div>
        <div className="flex flex-1 flex-col gap-[9px] rounded-xl border border-white/10 bg-white/[0.04] p-3">
          {rows.map(([label, val, pos, t]) => (
            <div key={label}>
              <div className="mb-[5px] flex items-center justify-between text-[9px]">
                <span className="text-white/85">{label}</span>
                <span className="flex items-center gap-2">
                  <span className="text-white/55">{val}</span>
                  <span className="rounded-full px-[6px] py-[1px] text-[8px] font-medium" style={{ background: `${tone[t][1]}22`, color: tone[t][1] }}>
                    {tone[t][0]}
                  </span>
                </span>
              </div>
              <div
                className="relative h-[5px] rounded-full"
                style={{ background: 'linear-gradient(90deg,#F5B53D55 0 22%,#34D39955 22% 78%,#F5B53D55 78% 100%)' }}
              >
                <span
                  className="cv-marker absolute top-1/2 h-[11px] w-[11px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#08110F] bg-white"
                  style={{ ['--x' as string]: `${pos}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-emerald-300/20 bg-emerald-300/[0.06] p-3">
        <div className="mb-[6px] flex items-center gap-[6px] font-mono text-[8px] uppercase tracking-[.14em] text-emerald-300">
          <span className="cv-pulse h-[5px] w-[5px] rounded-full bg-emerald-300" /> AI insights
        </div>
        {['Vitamin D is below the typical range — consider discussing supplementation.', 'Cholesterol is borderline; diet and activity review suggested.'].map((l, i) => (
          <div key={l} className="cv-reveal whitespace-nowrap text-[9px] leading-[1.6] text-white/80" style={{ animationDelay: `${i * 0.4}s` }}>
            {l}
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-2">
        {['24 markers parsed', 'Plain-language summary', 'PDF upload'].map((t) => (
          <span key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-[5px] text-[8.5px] text-white/60">{t}</span>
        ))}
        <span className="ml-auto rounded-full bg-emerald-400 px-3 py-[5px] text-[9px] font-semibold text-black">Export report</span>
      </div>
    </div>
  );
}

/* ---------- 03 · AgentPilot Studio ---------- */

function AgentCover() {
  const hub = { x: 320, y: 178 };
  const agents = [
    { x: 118, y: 84, name: 'Planner', c: '#A78BFA' },
    { x: 118, y: 272, name: 'Researcher', c: '#38BDF8' },
    { x: 522, y: 84, name: 'Coder', c: '#F472B6' },
    { x: 522, y: 272, name: 'Reviewer', c: '#34D399' },
  ];
  return (
    <div
      className="relative h-full text-white"
      style={{ background: 'radial-gradient(520px 280px at 50% 45%, rgba(167,139,250,.22), transparent 65%), #0B0914' }}
    >
      <div className="absolute left-4 top-3 flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 py-[5px] text-[9px] text-white/80">
        <span className="cv-pulse h-[5px] w-[5px] rounded-full bg-[#A78BFA]" /> Task: Research &amp; summarise market report
      </div>
      <svg viewBox="0 0 640 370" className="absolute inset-0 h-full w-full">
        {agents.map((a, i) => {
          const d = `M${hub.x},${hub.y} L${a.x},${a.y}`;
          return (
            <g key={a.name}>
              <path d={d} stroke={a.c} strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="5 7" fill="none" className="cv-dash" />
              <circle r="4" fill={a.c}>
                <animateMotion dur={`${2.2 + i * 0.3}s`} repeatCount="indefinite" path={d} />
              </circle>
              <circle r="4" fill="#fff" opacity=".9">
                <animateMotion dur={`${2.2 + i * 0.3}s`} begin={`${1.1 + i * 0.15}s`} repeatCount="indefinite" path={`M${a.x},${a.y} L${hub.x},${hub.y}`} />
              </circle>
            </g>
          );
        })}
        <g>
          <circle cx={hub.x} cy={hub.y} r="52" fill="rgba(167,139,250,.12)" className="cv-pulse" />
          <rect x={hub.x - 56} y={hub.y - 24} width="112" height="48" rx="14" fill="#161024" stroke="#A78BFA" strokeWidth="1.5" />
          <text x={hub.x} y={hub.y - 3} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Orchestrator</text>
          <text x={hub.x} y={hub.y + 12} textAnchor="middle" fill="#B9A9F5" fontSize="8.5">routes · plans · merges</text>
        </g>
        {agents.map((a) => (
          <g key={a.name}>
            <rect x={a.x - 46} y={a.y - 20} width="92" height="40" rx="12" fill="#12101C" stroke={a.c} strokeOpacity=".8" strokeWidth="1.2" />
            <circle cx={a.x - 28} cy={a.y} r="5" fill={a.c} />
            <text x={a.x - 18} y={a.y + 4} fill="#fff" fontSize="11" fontWeight="600">{a.name}</text>
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-4 bottom-3 flex items-center gap-2">
        {[
          ['✓', 'Plan', '#34D399', false],
          ['●', 'Research', '#38BDF8', true],
          ['○', 'Code', '#8B8A96', false],
          ['○', 'Review', '#8B8A96', false],
        ].map(([ic, l, c, live]) => (
          <span
            key={String(l)}
            className={`flex items-center gap-[6px] rounded-full border border-white/10 bg-white/[0.045] px-3 py-[5px] text-[9px] ${live ? 'cv-pulse' : ''}`}
            style={{ color: String(c) }}
          >
            {ic} <span className="text-white/80">{l}</span>
          </span>
        ))}
        <span className="ml-auto font-mono text-[8px] text-white/40">tool_calls: 7</span>
      </div>
    </div>
  );
}

/* ---------- 04 · Agency AI Website ---------- */

function AgencyCover() {
  return (
    <div
      className="relative h-full overflow-hidden text-white"
      style={{ background: 'radial-gradient(560px 300px at 85% 30%, rgba(255,122,89,.28), transparent 60%), #120B0B' }}
    >
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2 text-[11px] font-bold">
          <span className="h-[14px] w-[14px] rounded-[5px]" style={{ background: 'linear-gradient(135deg,#FF7A59,#FFC24B)' }} />
          Nova.ai
        </div>
        <div className="flex gap-4 text-[9px] text-white/55">
          <span>Services</span><span>Work</span><span>About</span><span>Contact</span>
        </div>
        <span className="rounded-full bg-white px-3 py-[5px] text-[9px] font-semibold text-black">Get started</span>
      </div>
      <div className="grid grid-cols-[1.1fr_.9fr] items-center gap-4 px-6 pt-5">
        <div>
          <div className="mb-3 inline-flex items-center gap-[6px] rounded-full border border-white/15 px-[10px] py-[4px] text-[8px] text-white/70">
            <span className="cv-pulse h-[5px] w-[5px] rounded-full bg-[#FF7A59]" /> AI-powered growth studio
          </div>
          <div className="text-[31px] font-extrabold leading-[1.02] tracking-tight">
            We build brands
            <br />
            <span style={{ background: 'linear-gradient(90deg,#FF7A59,#FFC24B)', WebkitBackgroundClip: 'text', color: 'transparent' }}>that scale.</span>
          </div>
          <div className="mt-3 max-w-[210px] text-[9px] leading-[1.6] text-white/55">
            Strategy, design and automation — shipped by a team that lives in the future.
          </div>
          <div className="relative mt-4 inline-block overflow-hidden rounded-full px-4 py-[8px] text-[10px] font-semibold text-black" style={{ background: 'linear-gradient(90deg,#FF7A59,#FFC24B)' }}>
            Book a call
            <span className="cv-sweep absolute inset-y-0 left-0 w-[40%] bg-white/50 blur-[6px]" />
          </div>
        </div>
        <div className="relative h-[190px]">
          <div className="cv-float absolute right-3 top-1 h-[140px] w-[140px] rounded-full" style={{ background: 'radial-gradient(circle at 30% 30%,#FFC24B,#FF7A59 55%,#7A1E3D)', boxShadow: '0 0 60px rgba(255,122,89,.5)' }} />
          <div className="cv-float absolute left-0 top-[96px] rounded-xl border border-white/15 bg-black/50 px-3 py-2 backdrop-blur" style={{ animationDelay: '-1.5s' }}>
            <div className="text-[15px] font-bold">+248%</div>
            <div className="text-[8px] text-white/55">organic reach</div>
          </div>
          <div className="cv-float absolute bottom-0 right-0 rounded-xl border border-white/15 bg-black/50 px-3 py-2 backdrop-blur" style={{ animationDelay: '-3s' }}>
            <div className="text-[9px] font-semibold">AI campaign</div>
            <div className="mt-1 h-[3px] w-[70px] overflow-hidden rounded-full bg-white/10">
              <div className="cv-growx h-full bg-[#FFC24B]" style={{ width: '78%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 05 · Food Delivery Menu ---------- */

function FoodCover() {
  const dishes: [string, string, string[]][] = [
    ['Smoky Paneer Bowl', '$9.50', ['#FFB84D', '#FF5A4D', '#7BD66B']],
    ['Spicy Chicken Wrap', '$8.20', ['#FF8A4D', '#FFD166', '#C0392B']],
    ['Garden Fresh Salad', '$7.40', ['#7BD66B', '#FF5A4D', '#FFE08A']],
  ];
  const cats = ['All', 'Bowls', 'Wraps', 'Salads', 'Drinks'];
  return (
    <div
      className="h-full p-4 text-white"
      style={{ background: 'radial-gradient(520px 260px at 20% 0%, rgba(255,90,77,.22), transparent 60%), #130C0A' }}
    >
      <div className="flex items-center justify-between">
        <div className="text-[13px] font-extrabold tracking-tight">
          Bite<span className="text-[#FF5A4D]">.</span>
        </div>
        <div className="mx-4 flex h-[22px] flex-1 items-center rounded-full bg-white/[0.07] px-3 text-[9px] text-white/40">Search dishes…</div>
        <div className="relative flex h-[24px] w-[24px] items-center justify-center rounded-full bg-white/10 text-[11px]">
          🛒
          <span className="cv-bounce absolute -right-1 -top-1 flex h-[13px] w-[13px] items-center justify-center rounded-full bg-[#FF5A4D] text-[8px] font-bold">3</span>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        {cats.map((c, i) => (
          <span key={c} className={`rounded-full px-3 py-[5px] text-[9px] font-medium ${i === 0 ? 'bg-[#FF5A4D] text-white' : 'bg-white/[0.07] text-white/60'}`}>
            {c}
          </span>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {dishes.map(([name, price, cols], i) => (
          <div key={name} className="cv-float rounded-2xl border border-white/10 bg-white/[0.05] p-3" style={{ animationDelay: `${-i * 1.2}s` }}>
            <div
              className="mx-auto h-[92px] w-[92px] rounded-full border-[5px] border-white/10"
              style={{
                background: `radial-gradient(circle at 30% 35%, ${cols[0]} 0 17%, transparent 18%), radial-gradient(circle at 66% 40%, ${cols[1]} 0 15%, transparent 16%), radial-gradient(circle at 48% 70%, ${cols[2]} 0 16%, transparent 17%), radial-gradient(circle at 50% 50%, #3A2019, #24130F)`,
              }}
            />
            <div className="mt-3 text-[10px] font-semibold leading-tight">{name}</div>
            <div className="mt-[6px] flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#FFD166]">{price}</span>
              <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#FF5A4D] text-[12px] font-bold leading-none">+</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.07] px-4 py-[9px] text-[10px]">
        <span className="text-white/70">3 items · Free delivery</span>
        <span className="rounded-full bg-[#FF5A4D] px-3 py-[4px] font-semibold">Checkout · $25.10</span>
      </div>
    </div>
  );
}

/* ---------- 06 · E-Commerce Dashboard ---------- */

function ShopCover() {
  const bars = [38, 56, 44, 72, 60, 86, 68];
  return (
    <div className="flex h-full text-white" style={{ background: 'radial-gradient(560px 280px at 90% 0%, rgba(56,189,248,.20), transparent 60%), #08101A' }}>
      <aside className="flex w-[44px] shrink-0 flex-col items-center gap-3 border-r border-white/10 py-4">
        <span className="h-[18px] w-[18px] rounded-md" style={{ background: 'linear-gradient(135deg,#38BDF8,#6366F1)' }} />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-[14px] w-[14px] rounded-[4px] ${i === 0 ? 'bg-white/70' : 'bg-white/15'}`} />
        ))}
      </aside>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <div className="text-[13px] font-semibold">Store overview</div>
          <span className="rounded-full border border-white/15 px-2 py-[3px] font-mono text-[8px] text-white/60">last 7 days</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ['Revenue', '$48.2k', '+12.4%'],
            ['Orders', '1,284', '+8.1%'],
            ['Customers', '892', '+5.6%'],
          ].map(([l, v, d]) => (
            <div key={l} className="rounded-xl border border-white/10 bg-white/[0.045] p-3">
              <div className="text-[8px] uppercase tracking-wider text-white/45">{l}</div>
              <div className="mt-1 text-[16px] font-bold">{v}</div>
              <div className="text-[8px] text-emerald-300">{d}</div>
            </div>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-[1.5fr_1fr] gap-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.045] p-3">
            <div className="mb-1 text-[9px] text-white/60">Sales trend</div>
            <svg viewBox="0 0 330 90" className="h-[90px] w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="shopArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity=".35" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0,70 C40,62 70,34 110,44 S180,14 220,26 S290,8 330,14 L330,90 L0,90 Z" fill="url(#shopArea)" />
              <path className="cv-draw" pathLength={1} d="M0,70 C40,62 70,34 110,44 S180,14 220,26 S290,8 330,14" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.045] p-3">
            <div className="mb-2 text-[9px] text-white/60">Top days</div>
            <div className="flex h-[78px] items-end gap-[6px]">
              {bars.map((h, i) => (
                <div key={i} className="cv-growy flex-1 rounded-t-[3px]" style={{ height: `${h}%`, background: 'linear-gradient(180deg,#38BDF8,#6366F1)', animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- public component ---------- */

const URLS: Record<CoverKey, string> = {
  rag: 'ragforge-frontend.onrender.com',
  health: 'health-insights-agent.onrender.com',
  agent: 'agentpilot-studio.onrender.com',
  agency: 'agency-ai-website.onrender.com',
  food: 'food-frontend-ijfb.onrender.com',
  shop: 'ecommerce-lavanya.netlify.app',
};

export default function ProjectCover({ cover, screenshot, title }: { cover: CoverKey; screenshot?: string; title: string }) {
  if (screenshot) {
    return (
      <div className="relative w-full overflow-hidden rounded-[14px] border border-white/10" style={{ aspectRatio: '640 / 400' }}>
        <img src={screenshot} alt={`${title} screenshot`} className="h-full w-full object-cover" />
      </div>
    );
  }
  const body = {
    rag: <RagCover />,
    health: <HealthCover />,
    agent: <AgentCover />,
    agency: <AgencyCover />,
    food: <FoodCover />,
    shop: <ShopCover />,
  }[cover];
  return <Stage url={URLS[cover]}>{body}</Stage>;
}
