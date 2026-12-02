"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./showcase.css";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Aparece al entrar en pantalla. Úsalo en secciones, no en cada párrafo.
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    el.dataset.reveal = "hidden";
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => (el.dataset.reveal = "shown"), delay);
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}

// Se inclina hacia el puntero. Solo con ratón; en táctil se queda quieto.
export function Tilt({ children, max = 8 }: { children: ReactNode; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
    };
    const leave = () => (el.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);
  return <div ref={ref} data-tilt>{children}</div>;
}

// Flota despacio. Para una o dos piezas de la portada, no más.
export function Float({ children }: { children: ReactNode }) {
  return <div data-float>{children}</div>;
}
