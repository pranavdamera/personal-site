"use client";

import Link from "next/link";
import { useRef } from "react";

/**
 * A link-shaped card with a wash that follows the pointer. Coordinates are
 * card-local (--cx/--cy), which is why this can't just reuse the page-level
 * --mx/--my written by <GridField />.
 */
export default function SpotlightLink({ href, className = "", children }) {
    const ref = useRef(null);

    const onMove = (e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--cx", `${e.clientX - r.left}px`);
        el.style.setProperty("--cy", `${e.clientY - r.top}px`);
    };

    return (
        <Link ref={ref} href={href} onPointerMove={onMove} className={className}>
            <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                    background:
                        "radial-gradient(480px circle at var(--cx, 50%) var(--cy, 50%), var(--glow), transparent 65%)",
                }}
                aria-hidden="true"
            />
            {children}
        </Link>
    );
}
