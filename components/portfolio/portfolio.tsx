'use client';

import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCover, { COVER_CSS } from './covers';
import {
  NAME, EMAIL, GITHUB, LINKEDIN, RESUME_URL, AVAILABILITY,
  PROJECTS, CAPABILITIES, EXPERIENCE, TECH_ROW_A, TECH_ROW_B,
} from './data';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FLAGSHIP = PROJECTS.slice(0, 3);
const MORE = PROJECTS.slice(3);

const NAV = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

/* ───────── icons ───────── */
const IconGitHub = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 5.02 3.26 9.28 7.77 10.78.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.16.69-3.83-1.34-3.83-1.34-.52-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.16a10.9 10.9 0 0 1 5.72 0c2.18-1.47 3.14-1.16 3.14-1.16.62 1.57.23 2.73.11 3.02.73.79 1.17 1.8 1.17 3.04 0 4.35-2.66 5.3-5.19 5.59.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .3.2.66.79.55 4.5-1.5 7.76-5.77 7.76-10.78C23.25 5.48 18.27.5 12 .5Z" />
  </svg>
);
const IconLinkedIn = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.27 2.38 4.27 5.47v6.27ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45Z" />
  </svg>
);
const IconMail = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3 6.5 9 6.5 9-6.5" />
  </svg>
);
const IconArrow = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
const IconCopy = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M5 15V6.5A1.5 1.5 0 0 1 6.5 5H15" />
  </svg>
);
const IconCheck = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

/* ───────── small helpers ───────── */
function Chars({ text, cls }: { text: string; cls: string }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span key={i} className={`${cls} inline-block`}>
          {c === ' ' ? '\u00A0' : c}
        </span>
      ))}
    </>
  );
}

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <React.Fragment key={i}>
          <span className="w opacity-[.16]">{w}</span>{' '}
        </React.Fragment>
      ))}
    </>
  );
}

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="f-mono mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[.22em] text-white/55" data-reveal>
      <span className="text-[var(--lime)]">{n}</span>
      <span className="h-px w-10 bg-white/20" />
      {children}
    </div>
  );
}

function Marquee({ items, rev, outline }: { items: string[]; rev?: boolean; outline?: boolean }) {
  return (
    <div className="mq-wrap overflow-hidden">
      <div className={`${rev ? 'mq-rev' : 'mq'} flex w-max`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {items.map((t) => (
              <span
                key={t}
                className={`f-display flex items-center whitespace-nowrap text-[clamp(2.4rem,6.4vw,5.5rem)] font-extrabold uppercase leading-none tracking-tight ${
                  outline ? 'outline-text' : 'text-white/90'
                }`}
              >
                {t}
                <span className="mx-7 text-[.45em] text-[var(--lime)] sm:mx-10">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Chip({ children, tone = 'plain' }: { children: React.ReactNode; tone?: 'plain' | 'lime' }) {
  return (
    <span
      className={`f-mono inline-flex items-center rounded-full border px-3 py-[5px] text-[11px] ${
        tone === 'lime' ? 'border-[var(--lime)]/40 bg-[var(--lime)]/10 text-[var(--lime)]' : 'border-white/12 bg-white/[0.04] text-white/70'
      }`}
      style={tone === 'plain' ? { borderColor: 'rgba(255,255,255,.12)' } : undefined}
    >
      {children}
    </span>
  );
}

/* ═════════════════════════════ PAGE ═════════════════════════════ */

export default function Portfolio() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const pinRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenu(false);
    const t = document.querySelector(id) as HTMLElement | null;
    if (t && lenisRef.current) lenisRef.current.scrollTo(t, { offset: id === '#top' ? 0 : -10, duration: 1.5 });
    else if (t) t.scrollIntoView({ behavior: 'smooth' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1900);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const q = gsap.utils.selector(root);
    const off: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement | Window, ev: string, fn: (e: any) => void) => {
      el.addEventListener(ev, fn);
      off.push(() => el.removeEventListener(ev, fn));
    };

    /* smooth scroll */
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);
    lenis.stop();

    /* nav hides on scroll down, returns on scroll up */
    let navHidden = false;
    lenis.on('scroll', (l: any) => {
      const hide = l.direction === 1 && l.scroll > 320;
      if (hide !== navHidden && navRef.current) {
        navHidden = hide;
        gsap.to(navRef.current, { yPercent: hide ? -140 : 0, duration: 0.5, ease: 'power3.out', overwrite: true });
      }
    });

    /* horizontal pinned showcase — created first so everything below accounts for its pin spacing */
    const mm = gsap.matchMedia(root);
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current;
      const pin = pinRef.current;
      if (!track || !pin) return;
      const fill = root.querySelector('#work-fill') as HTMLElement | null;
      const num = root.querySelector('#work-num') as HTMLElement | null;
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => '+=' + dist(),
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (fill) fill.style.transform = `scaleX(${self.progress})`;
            if (num) num.textContent = String(Math.min(FLAGSHIP.length, Math.floor(self.progress * FLAGSHIP.length) + 1)).padStart(2, '0');
          },
        },
      });
    });

    const ctx = gsap.context(() => {
      /* ── intro: preloader → hero ── */
      const heroTl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
      if (!reduce) {
        heroTl
          .from('.hero-ch', { yPercent: 125, duration: 1.4, stagger: 0.045 }, 0)
          .from('.hero-fade', { y: 26, opacity: 0, duration: 1.1, stagger: 0.09 }, 0.35)
          .fromTo('.hero-photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, 0.1)
          .from('.hero-photo-img', { scale: 1.3, duration: 2, ease: 'expo.out' }, 0.1)
          .from('.hero-badge', { scale: 0, rotate: -90, opacity: 0, duration: 1.2, ease: 'back.out(1.6)' }, 0.9);

        const counter = { v: 0 };
        const countEl = root.querySelector('#pl-count') as HTMLElement | null;
        const intro = gsap.timeline({
          onComplete: () => {
            gsap.set('#pl', { display: 'none' });
            lenis.start();
          },
        });
        intro
          .from('.pl-ch', { yPercent: 120, duration: 0.9, stagger: 0.05, ease: 'expo.out' }, 0)
          .to(counter, {
            v: 100, duration: 1.5, ease: 'power2.inOut',
            onUpdate: () => { if (countEl) countEl.textContent = String(Math.round(counter.v)).padStart(3, '0'); },
          }, 0)
          .to('#pl', { yPercent: -100, duration: 1.05, ease: 'expo.inOut' }, '+=0.2')
          .add(() => { heroTl.play(); }, '-=0.6');
      } else {
        gsap.set('#pl', { display: 'none' });
        gsap.set('.w', { opacity: 1 });
        lenis.start();
      }

      /* ── scroll progress ── */
      gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });

      if (!reduce) {
        /* ── generic reveal ── */
        gsap.set('[data-reveal]', { opacity: 0, y: 40 });
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 90%',
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out', overwrite: true }),
        });

        /* ── statement: words light up as you scroll ── */
        q('.words').forEach((block) => {
          gsap.fromTo(
            block.querySelectorAll('.w'),
            { opacity: 0.16 },
            { opacity: 1, stagger: 0.12, ease: 'none', scrollTrigger: { trigger: block, start: 'top 82%', end: 'bottom 50%', scrub: true } }
          );
        });

        /* ── counters ── */
        q('[data-count]').forEach((el) => {
          const to = Number(el.getAttribute('data-count'));
          const o = { v: 0 };
          el.textContent = '0';
          ScrollTrigger.create({
            trigger: el, start: 'top 92%', once: true,
            onEnter: () => gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = String(Math.round(o.v)); } }),
          });
        });

        /* ── stacking capability cards ── */
        const cards = q('.stack-card') as HTMLElement[];
        cards.forEach((c, i) => {
          if (i === cards.length - 1) return;
          const inner = c.querySelector('.stack-inner');
          gsap.to(inner, {
            scale: 0.93, filter: 'brightness(0.4)', ease: 'none',
            scrollTrigger: { trigger: cards[i + 1], start: 'top 82%', end: 'top 22%', scrub: true },
          });
        });

        /* ── experience line ── */
        const line = q('#exp-line')[0];
        if (line) {
          gsap.fromTo(line, { scaleY: 0 }, {
            scaleY: 1, ease: 'none', transformOrigin: 'top',
            scrollTrigger: { trigger: '#exp-track', start: 'top 72%', end: 'bottom 72%', scrub: true },
          });
        }
      }

      /* ── hero: aurora parallax (fine pointers only) ── */
      if (fine && !reduce) {
        const layers = (q('[data-depth]') as HTMLElement[]).map((el) => ({
          qx: gsap.quickTo(el, 'x', { duration: 1.4, ease: 'power3.out' }),
          qy: gsap.quickTo(el, 'y', { duration: 1.4, ease: 'power3.out' }),
          d: Number(el.getAttribute('data-depth')),
        }));
        on(window, 'pointermove', (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => { l.qx(nx * l.d); l.qy(ny * l.d); });
        });
      }

      /* ── hero portrait: calm → "at work" reveal under the pointer ── */
      const photo = q('#portrait')[0] as HTMLElement | undefined;
      const rev = q('#portrait-reveal')[0] as HTMLElement | undefined;
      if (photo && rev && !reduce) {
        const st = { x: -999, y: -999, r: 0 };
        const qx = gsap.quickTo(st, 'x', { duration: 0.45, ease: 'power3.out' });
        const qy = gsap.quickTo(st, 'y', { duration: 0.45, ease: 'power3.out' });
        const qr = gsap.quickTo(st, 'r', { duration: 0.6, ease: 'power3.out' });
        const apply = () => {
          rev.style.setProperty('--x', `${st.x}px`);
          rev.style.setProperty('--y', `${st.y}px`);
          rev.style.setProperty('--r', `${st.r + 0.01}px`);
        };
        gsap.ticker.add(apply);
        off.push(() => gsap.ticker.remove(apply));
        const move = (e: PointerEvent) => {
          const r = photo.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          if (st.r < 1) { st.x = x; st.y = y; }
          qx(x); qy(y); qr(e.pointerType === 'touch' ? 120 : 150);
        };
        const leave = () => qr(0);
        on(photo, 'pointerenter', move);
        on(photo, 'pointermove', move);
        on(photo, 'pointerdown', move);
        on(photo, 'pointerleave', leave);
        on(photo, 'pointerup', leave);
        on(photo, 'pointercancel', leave);
      }

      /* ── magnetic buttons ── */
      if (fine && !reduce) {
        (q('[data-magnetic]') as HTMLElement[]).forEach((el) => {
          const qx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
          const qy = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
          on(el, 'pointermove', (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            qx((e.clientX - r.left - r.width / 2) * 0.3);
            qy((e.clientY - r.top - r.height / 2) * 0.4);
          });
          on(el, 'pointerleave', () => { qx(0); qy(0); });
        });

        /* ── 3D tilt on covers ── */
        (q('[data-tilt]') as HTMLElement[]).forEach((el) => {
          on(el, 'pointermove', (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(el, { rotateY: nx * 9, rotateX: -ny * 9, transformPerspective: 1000, duration: 0.5, ease: 'power2.out' });
          });
          on(el, 'pointerleave', () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out' }));
        });
      }

      /* ── custom cursor ── */
      const cur = q('#cur')[0] as HTMLElement | undefined;
      const dot = q('#cur-dot')[0] as HTMLElement | undefined;
      if (fine && cur && dot) {
        const ring = cur.querySelector('.cur-ring') as HTMLElement;
        const label = cur.querySelector('.cur-label') as HTMLElement;
        cur.style.display = 'block';
        dot.style.display = 'block';
        gsap.set([cur, dot], { xPercent: -50, yPercent: -50 });
        const cx = gsap.quickTo(cur, 'x', { duration: 0.4, ease: 'power3.out' });
        const cy = gsap.quickTo(cur, 'y', { duration: 0.4, ease: 'power3.out' });
        const dx = gsap.quickTo(dot, 'x', { duration: 0.06 });
        const dy = gsap.quickTo(dot, 'y', { duration: 0.06 });
        on(window, 'pointermove', (e: PointerEvent) => { cx(e.clientX); cy(e.clientY); dx(e.clientX); dy(e.clientY); });
        on(document as any, 'pointerover', (e: PointerEvent) => {
          const t = e.target as HTMLElement;
          const lab = t.closest('[data-cursor]') as HTMLElement | null;
          const link = t.closest('a,button');
          ring.classList.toggle('is-label', !!lab);
          ring.classList.toggle('is-link', !lab && !!link);
          label.textContent = lab ? lab.dataset.cursor || '' : '';
        });
      }
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    on(window, 'load', refresh);
    if ((document as any).fonts?.ready) (document as any).fonts.ready.then(refresh);

    return () => {
      off.forEach((f) => f());
      gsap.ticker.remove(tick);
      mm.revert();
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  /* ═════════════════════════ markup ═════════════════════════ */
  return (
    <div ref={rootRef} className="relative">
      <style dangerouslySetInnerHTML={{ __html: COVER_CSS }} />

      {/* preloader */}
      <div id="pl" className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#07070b]">
        <div className="f-display overflow-hidden text-[clamp(2.2rem,8vw,5rem)] font-extrabold tracking-tight">
          <Chars text={NAME} cls="pl-ch" />
        </div>
        <div className="f-mono mt-6 text-xs tracking-[.3em] text-white/50">
          <span id="pl-count">000</span>%
        </div>
      </div>

      <div id="progress" className="fixed left-0 top-0 z-[150] h-[2px] w-full origin-left bg-[var(--lime)]" style={{ transform: 'scaleX(0)' }} />
      <div className="grain" aria-hidden="true" />
      <div id="cur" className="pointer-events-none fixed left-0 top-0 z-[300] hidden" aria-hidden="true">
        <div className="cur-ring"><span className="cur-label" /></div>
      </div>
      <div id="cur-dot" className="pointer-events-none fixed left-0 top-0 z-[300] hidden h-[6px] w-[6px] rounded-full bg-[var(--lime)]" aria-hidden="true" />

      {/* nav */}
      <header ref={navRef} className="fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4">
        <div className="flex w-full max-w-[1080px] items-center justify-between rounded-full border border-white/10 bg-[#0c0c12]/70 py-2 pl-5 pr-2 backdrop-blur-xl">
          <a href="#top" onClick={(e) => go(e, '#top')} className="f-display text-[15px] font-bold tracking-tight">
            Lavanya<span className="text-[var(--lime)]">.</span>
          </a>
          <nav className="hidden items-center gap-1 text-[13px] text-white/70 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} className="rounded-full px-4 py-2 transition-colors hover:bg-white/10 hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={`mailto:${EMAIL}`} data-magnetic className="hidden rounded-full bg-[var(--lime)] px-5 py-2.5 text-[13px] font-semibold text-black sm:inline-flex">
              Hire me
            </a>
            <button onClick={() => setMenu(true)} aria-label="Open menu" className="rounded-full border border-white/15 px-4 py-2 text-[13px] md:hidden">
              Menu
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-[180] flex flex-col justify-between bg-[#07070b] p-7 pt-24 transition-opacity duration-300 md:hidden ${menu ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}>
        <button onClick={() => setMenu(false)} className="absolute right-7 top-7 rounded-full border border-white/15 px-4 py-2 text-[13px]">Close</button>
        <nav className="flex flex-col">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)} className="f-display border-b border-white/10 py-5 text-4xl font-bold tracking-tight">
              {n.label}
            </a>
          ))}
        </nav>
        <a href={`mailto:${EMAIL}`} className="rounded-full bg-[var(--lime)] py-4 text-center font-semibold text-black">Hire me</a>
      </div>

      <main>
        {/* ═══ HERO ═══ */}
        <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div data-depth="70" className="absolute -left-[12vw] -top-[14vw]">
              <div className="aurora h-[46vw] w-[46vw] bg-[#7b61ff]/45" style={{ animation: 'drift1 20s ease-in-out infinite' }} />
            </div>
            <div data-depth="-50" className="absolute -right-[10vw] top-[8vh]">
              <div className="aurora h-[38vw] w-[38vw] bg-[#ff6b57]/35" style={{ animation: 'drift2 24s ease-in-out infinite' }} />
            </div>
            <div data-depth="40" className="absolute bottom-[-12vh] left-[22vw]">
              <div className="aurora h-[34vw] w-[34vw] bg-[#3de0ff]/25" style={{ animation: 'drift3 22s ease-in-out infinite' }} />
            </div>
            <div
              className="absolute inset-0 opacity-[.5]"
              style={{
                backgroundImage: 'linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
                maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 85%)',
                WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 85%)',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <div className="hero-fade f-mono inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[11px] uppercase tracking-[.16em] text-white/80">
                <span className="pulse-dot" /> {AVAILABILITY}
              </div>

              <h1 className="f-display mt-8 text-[clamp(3.6rem,11.5vw,9.6rem)] font-extrabold leading-[.86] tracking-[-.045em]">
                <span className="block overflow-hidden pb-[.1em]"><Chars text="Lavanya" cls="hero-ch" /></span>
                <span className="block overflow-hidden pb-[.1em]">
                  <span className="outline-text inline-block"><Chars text="Kunche" cls="hero-ch" /></span>
                  <span className="hero-ch inline-block text-[var(--lime)]">.</span>
                </span>
              </h1>

              <p className="hero-fade f-mono mt-8 text-[12px] uppercase tracking-[.2em] text-white/55">
                Software Engineer <span className="mx-2 text-[var(--lime)]">/</span> AI Engineer <span className="mx-2 text-[var(--lime)]">/</span> Solution Engineer
              </p>
              <p className="hero-fade mt-5 max-w-[34rem] text-[1.12rem] leading-relaxed text-white/75">
                I build software that thinks — AI applications, RAG pipelines and multi-agent systems, shipped end to end.
              </p>

              <div className="hero-fade mt-9 flex flex-wrap items-center gap-3">
                <a href="#work" onClick={(e) => go(e, '#work')} data-magnetic className="group inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-7 py-4 text-[14px] font-semibold text-black">
                  See my work
                  <IconArrow className="h-4 w-4 rotate-[135deg] transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a href={`mailto:${EMAIL}`} data-magnetic className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-[14px] font-medium transition-colors hover:bg-white/10">
                  <IconMail className="h-4 w-4" /> Email me
                </a>
                <div className="ml-1 flex items-center gap-2">
                  <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" data-magnetic className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-black">
                    <IconGitHub className="h-[18px] w-[18px]" />
                  </a>
                  <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-magnetic className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-black">
                    <IconLinkedIn className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>
            </div>

            {/* portrait arch with hover reveal */}
            <div className="relative mx-auto w-[min(78vw,380px)] lg:w-full lg:max-w-[400px]">
              <div className="absolute -inset-3 rounded-t-[999px] rounded-b-[40px] border border-white/10" aria-hidden="true" />
              <div className="absolute inset-6 -z-0 rounded-full bg-[var(--violet)]/40 blur-[70px]" aria-hidden="true" />
              <div id="portrait" className="hero-photo relative aspect-[4/5] touch-pan-y overflow-hidden rounded-t-[999px] rounded-b-[32px] border border-white/15 bg-[#10101a]" data-cursor="Hover">
                <img src="/images/hero-calm.jpg" alt={`${NAME} portrait`} className="hero-photo-img absolute inset-0 h-full w-full object-cover" style={{ filter: 'grayscale(1) contrast(1.08) brightness(.92)' }} />
                <div
                  id="portrait-reveal"
                  className="absolute inset-0"
                  style={{
                    ['--x' as string]: '-999px', ['--y' as string]: '-999px', ['--r' as string]: '0.01px',
                    WebkitMaskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y), #000 98%, transparent 100%)',
                    maskImage: 'radial-gradient(circle var(--r) at var(--x) var(--y), #000 98%, transparent 100%)',
                  }}
                >
                  <img src="/images/hero-work.jpg" alt="" className="h-full w-full object-cover" />
                </div>
                <div className="f-mono pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-3 py-1.5 text-[10px] uppercase tracking-[.16em] text-white/80 backdrop-blur">
                  Move over me · see me at work
                </div>
              </div>
              <div className="hero-badge absolute -right-4 -top-4 h-[104px] w-[104px] sm:-right-8 sm:-top-6 sm:h-[128px] sm:w-[128px]" aria-hidden="true">
                <svg viewBox="0 0 120 120" className="spin-slow h-full w-full">
                  <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                  <circle cx="60" cy="60" r="58" fill="#CFFF4A" />
                  <text fill="#07070b" fontSize="10" fontWeight="700" className="f-mono">
                    <textPath href="#circ" textLength="270" lengthAdjust="spacing">SOFTWARE ✦ AI ✦ SYSTEMS ✦ </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-black">↘</div>
              </div>
            </div>
          </div>
        </section>

        {/* marquee */}
        <div className="border-y border-white/10 bg-white/[0.02] py-6">
          <Marquee items={['Software Engineering', 'AI Engineering', 'Agentic Systems', 'Solution Engineering']} outline />
        </div>

        {/* ═══ ABOUT ═══ */}
        <section id="about" className="px-6 py-28 sm:px-10 sm:py-36">
          <div className="mx-auto max-w-[1280px]">
            <SectionLabel n="01">About</SectionLabel>
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="rounded-[28px] border border-white/10 bg-[var(--surface)] p-8 sm:p-12 lg:col-span-7">
                <p className="words f-display text-[clamp(1.8rem,3.6vw,3.1rem)] font-semibold leading-[1.12] tracking-tight">
                  <Words text="I turn requirements into intelligent systems — from the API all the way to the agent." />
                </p>
                <p className="mt-8 max-w-[52ch] text-[1.02rem] leading-relaxed text-white/60" data-reveal>
                  I&rsquo;m a software and AI engineer working across the full stack — backend services and APIs, LLM-powered applications, retrieval pipelines and multi-agent workflows. I care about the whole path: understanding the problem, designing the architecture, and shipping something that works.
                </p>
              </div>

              <div className="relative min-h-[420px] overflow-hidden rounded-[28px] border border-white/10 lg:col-span-5 lg:row-span-2" data-reveal>
                <img src="/images/about-room.jpg" alt={`${NAME} at her desk`} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/10" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="f-display text-2xl font-bold leading-tight">Turning ideas into<br />working systems.</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Chip tone="lime">Software</Chip><Chip tone="lime">AI</Chip><Chip tone="lime">Solutions</Chip>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 rounded-[28px] border border-white/10 bg-[var(--surface)] p-6 sm:p-8 lg:col-span-4" data-reveal>
                {[
                  ['6', 'Live projects'],
                  ['3', 'AI systems'],
                  ['2', 'Internships'],
                ].map(([n, l]) => (
                  <div key={l}>
                    <div className="f-display text-[clamp(2.4rem,5vw,3.6rem)] font-extrabold leading-none text-[var(--lime)]" data-count={n}>{n}</div>
                    <div className="f-mono mt-2 text-[10px] uppercase tracking-[.14em] text-white/50">{l}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-[28px] border border-white/10 bg-[var(--surface)] p-6 sm:p-8 lg:col-span-3" data-reveal>
                <div className="f-mono mb-4 text-[10px] uppercase tracking-[.16em] text-white/50">Focus</div>
                <div className="flex flex-wrap gap-2">
                  {['Generative AI', 'RAG', 'Agentic AI', 'AI Evaluation', 'APIs'].map((c) => <Chip key={c}>{c}</Chip>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CAPABILITIES — stacking cards ═══ */}
        <section id="capabilities" className="px-6 pb-28 sm:px-10 sm:pb-36">
          <div className="mx-auto max-w-[1280px]">
            <SectionLabel n="02">What I build</SectionLabel>
            <h2 className="f-display mb-14 max-w-[18ch] text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[.98] tracking-tight" data-reveal>
              Four ways I turn ideas into <span className="text-[var(--lime)]">working systems.</span>
            </h2>
            <div>
              {CAPABILITIES.map((c, i) => (
                <div key={c.n} className="stack-card sticky mb-6 lg:mb-10" style={{ top: 96 + i * 18 }}>
                  <div className="stack-inner relative overflow-hidden rounded-[30px] border border-white/12 bg-[#0d0d14] p-8 sm:p-12" style={{ borderColor: 'rgba(255,255,255,.12)' }}>
                    <div className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full opacity-40 blur-[90px]" style={{ background: c.glow }} aria-hidden="true" />
                    <div className="relative grid gap-8 lg:grid-cols-[auto_1fr_1.1fr] lg:items-center lg:gap-14">
                      <div className="f-display text-[clamp(4rem,9vw,7.5rem)] font-extrabold leading-none outline-text">{c.n}</div>
                      <div>
                        <div className="f-mono text-[11px] uppercase tracking-[.2em]" style={{ color: c.glow }}>{c.line}</div>
                        <h3 className="f-display mt-2 text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-tight tracking-tight">{c.title}</h3>
                        <p className="mt-3 max-w-[40ch] text-[1rem] leading-relaxed text-white/60">{c.desc}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {c.chips.map((t) => <Chip key={t}>{t}</Chip>)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WORK — pinned horizontal showcase ═══ */}
        <section id="work" ref={pinRef} className="relative border-t border-white/10 lg:h-screen lg:overflow-hidden">
          <div className="z-20 mx-auto max-w-[1280px] px-6 pt-24 sm:px-10 lg:absolute lg:inset-x-0 lg:top-0 lg:pt-24">
            <div className="flex items-end justify-between gap-6">
              <div>
                <SectionLabel n="03">Selected work</SectionLabel>
                <h2 className="f-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-none tracking-tight">
                  Systems I&rsquo;ve shipped<span className="text-[var(--lime)]">.</span>
                </h2>
              </div>
              <div className="hidden w-[220px] lg:block">
                <div className="f-mono mb-2 flex justify-between text-[11px] text-white/55">
                  <span><span id="work-num" className="text-[var(--lime)]">01</span> / {String(FLAGSHIP.length).padStart(2, '0')}</span>
                  <span>scroll →</span>
                </div>
                <div className="h-px w-full bg-white/15">
                  <div id="work-fill" className="h-px origin-left bg-[var(--lime)]" style={{ transform: 'scaleX(0)' }} />
                </div>
              </div>
            </div>
          </div>

          <div ref={trackRef} className="mt-14 flex flex-col gap-24 px-6 pb-24 sm:px-10 lg:mt-0 lg:h-full lg:w-[300vw] lg:flex-row lg:gap-0 lg:p-0">
            {FLAGSHIP.map((p) => (
              <article key={p.id} className="lg:flex lg:h-full lg:w-screen lg:shrink-0 lg:items-center lg:pt-36 lg:pb-10">
                <div className="mx-auto grid w-full max-w-[1280px] items-center gap-8 lg:grid-cols-[.78fr_1.22fr] lg:gap-14 lg:px-10">
                  <div>
                    <div className="f-display outline-text text-[clamp(4.5rem,10vw,9rem)] font-extrabold leading-[.8]">{p.id}</div>
                    <h3 className="f-display mt-5 text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold leading-[1] tracking-tight">{p.title}</h3>
                    <div className="f-mono mt-3 text-[11px] uppercase tracking-[.16em]" style={{ color: p.accent }}>{p.kicker}</div>
                    <p className="mt-5 max-w-[44ch] text-[1.02rem] leading-relaxed text-white/65">{p.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.roles.map((r) => <Chip key={r} tone="lime">{r}</Chip>)}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.stack.map((s) => <Chip key={s}>{s}</Chip>)}
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <a href={p.live} target="_blank" rel="noreferrer" data-magnetic className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-6 py-3.5 text-[14px] font-semibold text-black">
                        Open live project <IconArrow className="h-4 w-4" />
                      </a>
                      <a href={p.code} target="_blank" rel="noreferrer" data-magnetic className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[14px] font-medium transition-colors hover:bg-white/10">
                        <IconGitHub className="h-4 w-4" /> Code
                      </a>
                    </div>
                  </div>
                  <a
                    href={p.live} target="_blank" rel="noreferrer" data-cursor="Open" data-tilt
                    aria-label={`Open ${p.title} live project`}
                    className="block rounded-[16px]"
                    style={{ boxShadow: `0 50px 120px -40px ${p.accent}88, 0 0 0 1px rgba(255,255,255,.08)`, transformStyle: 'preserve-3d' }}
                  >
                    <ProjectCover cover={p.cover} screenshot={p.screenshot} title={p.title} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ MORE BUILDS ═══ */}
        <section className="px-6 py-28 sm:px-10 sm:py-36">
          <div className="mx-auto max-w-[1280px]">
            <SectionLabel n="04">More builds</SectionLabel>
            <div className="grid gap-6 md:grid-cols-3">
              {MORE.map((p) => (
                <div key={p.id} data-reveal className="group flex flex-col rounded-[24px] border border-white/10 bg-[var(--surface)] p-4">
                  <a href={p.live} target="_blank" rel="noreferrer" data-cursor="Open" aria-label={`Open ${p.title} live project`} className="block overflow-hidden rounded-[14px] transition-transform duration-500 group-hover:scale-[1.015]">
                    <ProjectCover cover={p.cover} screenshot={p.screenshot} title={p.title} />
                  </a>
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                    <div className="f-mono text-[10px] uppercase tracking-[.16em]" style={{ color: p.accent }}>{p.id} · {p.kicker}</div>
                    <h3 className="f-display mt-2 text-2xl font-bold tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-[.95rem] leading-relaxed text-white/60">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
                    <div className="mt-auto flex items-center gap-4 pt-6 text-[13px] font-semibold">
                      <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[var(--lime)]">Live <IconArrow className="h-3.5 w-3.5" /></a>
                      <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white"><IconGitHub className="h-3.5 w-3.5" /> Code</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ EXPERIENCE ═══ */}
        <section id="experience" className="border-t border-white/10 px-6 py-28 sm:px-10 sm:py-36">
          <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <SectionLabel n="05">Experience</SectionLabel>
              <h2 className="f-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[.98] tracking-tight" data-reveal>
                Where I&rsquo;ve built <span className="text-[var(--lime)]">so far.</span>
              </h2>
            </div>
            <div id="exp-track" className="relative pl-9">
              <div className="absolute bottom-2 left-[7px] top-2 w-px bg-white/12" />
              <div id="exp-line" className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-[var(--lime)]" />
              {EXPERIENCE.map((e) => (
                <div key={e.company} className="relative pb-14 last:pb-0" data-reveal>
                  <span className="absolute -left-9 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-[var(--lime)] bg-[#07070b]" />
                  <div className="f-mono text-[11px] uppercase tracking-[.16em] text-white/50">{e.when} · {e.where}</div>
                  <h3 className="f-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{e.role}</h3>
                  <div className="mt-1 text-[1.02rem] text-[var(--lime)]">{e.company}</div>
                  <p className="mt-3 max-w-[48ch] leading-relaxed text-white/60">{e.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{e.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TOOLBOX ═══ */}
        <section className="overflow-hidden border-t border-white/10 py-20">
          <div className="space-y-5">
            <Marquee items={TECH_ROW_A} />
            <Marquee items={TECH_ROW_B} rev outline />
          </div>
        </section>

        {/* ═══ CONTACT ═══ */}
        <section id="contact" className="relative overflow-hidden px-6 pb-12 pt-28 sm:px-10 sm:pt-40">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]" aria-hidden="true" style={{ background: 'radial-gradient(60% 80% at 50% 100%, rgba(123,97,255,.35), transparent 70%)' }} />
          <div className="relative mx-auto max-w-[1280px]">
            <SectionLabel n="06">Contact</SectionLabel>
            <h2 className="f-display text-[clamp(3rem,10vw,8.5rem)] font-extrabold leading-[.9] tracking-[-.04em]" data-reveal>
              Let&rsquo;s build<br />something <span className="text-[var(--lime)]">great.</span>
            </h2>

            <div className="mt-14 flex flex-wrap items-center gap-3" data-reveal>
              <a href={`mailto:${EMAIL}`} data-magnetic className="inline-flex items-center gap-3 rounded-full bg-[var(--lime)] px-7 py-4 text-[15px] font-semibold text-black">
                <IconMail className="h-[18px] w-[18px]" /> {EMAIL}
              </a>
              <button onClick={copyEmail} data-magnetic className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-[14px] font-medium transition-colors hover:bg-white/10">
                {copied ? <IconCheck className="h-4 w-4 text-[var(--lime)]" /> : <IconCopy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" data-magnetic className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-black">
                <IconGitHub className="h-5 w-5" />
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-magnetic className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-black">
                <IconLinkedIn className="h-5 w-5" />
              </a>
              {RESUME_URL && (
                <a href={RESUME_URL} target="_blank" rel="noreferrer" data-magnetic className="inline-flex items-center gap-2 rounded-full border border-[var(--lime)]/50 px-6 py-4 text-[14px] font-medium text-[var(--lime)] transition-colors hover:bg-[var(--lime)]/10">
                  Download CV <IconArrow className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="f-mono mt-24 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[.14em] text-white/40 sm:flex-row">
              <span>© 2026 {NAME}</span>
              <span>Software · AI · Solution Engineering</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
