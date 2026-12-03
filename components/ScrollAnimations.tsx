"use client";

import { useLayoutEffect, useRef } from "react";

// Scroll-in animations. Without JavaScript, or with reduced motion, the page is simply static.
function animate(): () => void {
  const pending: { el: HTMLElement; delay: number }[] = [];
  const timers: number[] = [];
  const touched: HTMLElement[] = [];
  const effects = ["anim", "in", "rise", "lift", "from-left", "from-right", "focus", "grow", "wipe", "spell"];

  // Hides each match until it scrolls into view; siblings found together start one after another.
  const add = (selector: string, effect: string, step = 90, start = 0) => {
    const seen = new Map<Element | null, number>();
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      const i = seen.get(el.parentElement) ?? 0;
      seen.set(el.parentElement, i + 1);
      const delay = start + i * step;
      el.style.setProperty("--d", `${delay}ms`);
      el.classList.add("anim", effect);
      touched.push(el);
      pending.push({ el, delay });
    });
  };

  // Headlines drop in letter by letter (SplitHeading renders the letters)
  document.querySelectorAll<HTMLElement>("main h1, main h2").forEach((el) => {
    el.classList.add("anim", "spell");
    touched.push(el);
    pending.push({ el, delay: 150 + el.querySelectorAll(".letter").length * 28 });
  });

  add(".proof, .tag", "rise");
  add(".hero .lead, .hero > .btn", "rise", 120, 700);
  add(".section > .lead, .band .lead", "rise", 0, 250);
  add(".tilt", "lift", 0, 500);
  add(".float.left", "from-left", 0, 1100);
  add(".float.right", "from-right", 0, 1300);
  add(".strip p", "rise");
  add(".strip li", "focus", 140);
  add(".card, .mini, .bento article, .plan, details", "rise", 110);
  add(".money", "from-right", 140, 350);
  add(".bars3 span", "grow", 140, 350);
  add(".idcard .shot", "lift", 0, 300);
  add(".block, .glow, .cta, .list", "wipe", 0);
  add(".block > div:first-child, .cta .wrap > div:first-child", "rise", 0, 350);
  add(".slab, .glow .phone, .cta .phone", "lift", 0, 450);
  add(".list li", "rise", 45, 250);
  add("footer > div:first-child", "rise", 0);
  add(".wordmark", "focus", 0, 200);

  const reveal = (i: number, delay: number) => {
    const [{ el }] = pending.splice(i, 1);
    el.classList.add("in");
    // Hand the element back to its own styles once it has arrived
    timers.push(window.setTimeout(() => el.classList.remove(...effects), delay + 1100));
  };

  // Keyboard focus can land on something still hidden: show it, and whatever hides around it, at once
  const onFocus = ({ target }: FocusEvent) => {
    for (let i = pending.length - 1; i >= 0; i--) {
      const { el } = pending[i];
      if (!el.contains(target as Node)) continue;
      el.style.setProperty("--d", "0ms");
      reveal(i, 0);
    }
  };

  const show = () => {
    const line = innerHeight * 0.9;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    for (let i = pending.length - 1; i >= 0; i--) {
      const { el, delay } = pending[i];
      // Layout position, not IntersectionObserver: a fully clipped element never counts as intersecting
      if (!atEnd && el.getBoundingClientRect().top > line) continue;
      reveal(i, delay);
    }
    // The large word behind the hero drifts slower than the page
    const ghost = document.querySelector<HTMLElement>(".ghostword");
    if (ghost && scrollY < 1200) ghost.style.translate = `0 ${scrollY * 0.35}px`;
  };

  let frame = 0;
  const queue = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      show();
    });
  };

  addEventListener("focusin", onFocus);
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  // Two frames, so the hidden state is painted before the first elements animate in
  let first = requestAnimationFrame(() => {
    first = requestAnimationFrame(show);
  });

  return () => {
    removeEventListener("focusin", onFocus);
    removeEventListener("scroll", queue);
    removeEventListener("resize", queue);
    cancelAnimationFrame(first);
    cancelAnimationFrame(frame);
    timers.forEach(clearTimeout);
    touched.forEach((el) => el.classList.remove(...effects));
  };
}

declare global {
  interface Window {
    animLate?: boolean;
  }
}

export default function ScrollAnimations() {
  // Kept for this visit: development runs the effect twice, and both runs must decide the same
  const skipRef = useRef<boolean>(undefined);

  // Before the paint, so arriving from another page never shows the content and then hides it
  useLayoutEffect(() => {
    const skip = (skipRef.current ??= window.animLate || matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Only the load that was late goes without; later visits animate
    window.animLate = false;
    const stop = skip ? undefined : animate();
    // The hidden states are in place, so the page held back by the layout's script can show
    document.documentElement.classList.remove("anim-pending");
    return stop;
  }, []);
  return null;
}
