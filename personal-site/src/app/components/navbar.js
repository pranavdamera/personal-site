"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Sun, Moon } from "lucide-react";

const routes = [
    { href: "/", label: "home" },
    { href: "/projects", label: "projects" },
    { href: "/music", label: "music" },
    { href: "/contact", label: "contact" },
];

export default function Navbar() {
    const pathName = usePathname();
    const [theme, setTheme] = useState("dark");
    const [indicator, setIndicator] = useState(null);
    const listRef = useRef(null);
    const itemRefs = useRef({});

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const next =
            saved ||
            (window.matchMedia("(prefers-color-scheme: light)").matches
                ? "light"
                : "dark");
        setTheme(next);
        document.documentElement.setAttribute("data-theme", next);
    }, []);

    /* slide the active-tab pill to whichever route is current */
    useEffect(() => {
        const move = () => {
            const el = itemRefs.current[pathName];
            const list = listRef.current;
            if (!el || !list) {
                setIndicator(null);
                return;
            }
            const a = el.getBoundingClientRect();
            const b = list.getBoundingClientRect();
            setIndicator({ left: a.left - b.left, width: a.width });
        };
        move();
        window.addEventListener("resize", move);
        return () => window.removeEventListener("resize", move);
    }, [pathName]);

    const toggleTheme = () => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        localStorage.setItem("theme", next);
        document.documentElement.setAttribute("data-theme", next);
    };

    return (
        <header className="max-w-content mx-auto px-5 sm:px-8">
            <div className="flex flex-col items-center gap-5 pt-8 md:pt-12 pb-6 md:pb-8 sm:flex-row sm:justify-between sm:gap-4">
                <Link href="/" className="group focus-ring text-center sm:text-left">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.34em] text-muted">
                        pd
                    </span>
                    <span className="metal-text block whitespace-nowrap text-lg md:text-xl font-semibold tracking-tight">
                        pranav damera
                    </span>
                </Link>

                <div className="flex items-center gap-3 md:gap-5">
                    <nav
                        ref={listRef}
                        className="panel relative flex items-center gap-0.5 rounded-full px-1.5 py-1.5 sm:gap-1"
                    >
                        {indicator && (
                            <span
                                className="absolute top-1.5 bottom-1.5 rounded-full bg-[var(--moss-dim)] transition-[left,width] duration-300 ease-out"
                                style={{
                                    left: indicator.left,
                                    width: indicator.width,
                                }}
                                aria-hidden="true"
                            />
                        )}
                        {routes.map((r) => {
                            const active = pathName === r.href;
                            return (
                                <Link
                                    key={r.href}
                                    href={r.href}
                                    ref={(el) => (itemRefs.current[r.href] = el)}
                                    aria-current={active ? "page" : undefined}
                                    className={`focus-ring relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 font-mono text-[11px] tracking-wide transition-colors duration-300 sm:px-3 md:text-xs ${
                                        active
                                            ? "text-ink"
                                            : "text-muted hover:text-ink"
                                    }`}
                                >
                                    {r.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <button
                        onClick={toggleTheme}
                        aria-label={`switch to ${
                            theme === "dark" ? "light" : "dark"
                        } mode`}
                        className="panel focus-ring relative grid h-9 w-9 place-items-center rounded-full text-muted transition-colors duration-300 hover:text-ink"
                    >
                        <Sun
                            className={`absolute h-4 w-4 transition-all duration-300 ${
                                theme === "dark"
                                    ? "rotate-0 scale-100 opacity-100"
                                    : "rotate-90 scale-75 opacity-0"
                            }`}
                        />
                        <Moon
                            className={`absolute h-4 w-4 transition-all duration-300 ${
                                theme === "light"
                                    ? "rotate-0 scale-100 opacity-100"
                                    : "-rotate-90 scale-75 opacity-0"
                            }`}
                        />
                    </button>
                </div>
            </div>
            <div className="rule" />
        </header>
    );
}
