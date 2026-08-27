"use client";

import { useEffect } from "react";

/**
 * The background: a static grid, a denser grid that only resolves near the
 * pointer, a soft spotlight, and a little grain. Pointer position is written
 * straight to CSS custom properties inside a rAF so this never re-renders
 * React on mouse move.
 */
export default function GridField() {
    useEffect(() => {
        const root = document.documentElement;
        const fine = window.matchMedia("(pointer: fine)").matches;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches;
        if (!fine || still) return;

        let frame = 0;
        let x = 0;
        let y = 0;

        const paint = () => {
            frame = 0;
            root.style.setProperty("--mx", `${x}px`);
            root.style.setProperty("--my", `${y}px`);
        };

        const onMove = (e) => {
            x = e.clientX;
            y = e.clientY;
            if (!frame) frame = requestAnimationFrame(paint);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
            window.removeEventListener("pointermove", onMove);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <>
            <div className="grid-field" aria-hidden="true" />
            <div className="grid-field-hot" aria-hidden="true" />
            <div className="grid-spot" aria-hidden="true" />
            <div className="grain" aria-hidden="true" />
        </>
    );
}
