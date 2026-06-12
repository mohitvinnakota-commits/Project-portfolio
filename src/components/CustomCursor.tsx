"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.tagName === "IMG" || el.closest("img") || el.closest("[data-hover='expand']")) {
        cursor.style.width = "60px";
        cursor.style.height = "60px";
        cursor.style.mixBlendMode = "difference";
      } else if (el.tagName === "A" || el.closest("a") || el.tagName === "BUTTON") {
        cursor.style.width = "40px";
        cursor.style.height = "40px";
      }
    };

    const onMouseOut = () => {
      cursor.style.width = "8px";
      cursor.style.height = "8px";
      cursor.style.mixBlendMode = "normal";
    };

    const lerp = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.15;
      pos.current.y += (target.current.y - pos.current.y) * 0.15;
      cursor.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      requestAnimationFrame(lerp);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);
    requestAnimationFrame(lerp);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-black"
      style={{
        width: 8,
        height: 8,
        transition: "width 0.3s ease, height 0.3s ease, mix-blend-mode 0.3s ease",
      }}
    />
  );
}
