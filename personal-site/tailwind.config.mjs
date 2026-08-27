/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{js,jsx,mdx}"],
    theme: {
        extend: {
            colors: {
                bg: "var(--bg)",
                elev: "var(--elev)",
                line: "var(--line)",
                edge: "var(--edge)",
                ink: "var(--ink)",
                muted: "var(--muted)",
                moss: "var(--moss)",
                "moss-dim": "var(--moss-dim)",
                brass: "var(--brass)",
                "metal-hi": "var(--metal-hi)",
                "metal-lo": "var(--metal-lo)",
            },
            fontFamily: {
                sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
                mono: ["var(--font-mono)", "ui-monospace", "monospace"],
            },
            maxWidth: {
                content: "62rem",
                prose: "34rem",
            },
            keyframes: {
                sheen: {
                    "0%": { transform: "translateX(-120%)" },
                    "100%": { transform: "translateX(220%)" },
                },
                bar: {
                    "0%, 100%": { transform: "scaleY(0.25)" },
                    "50%": { transform: "scaleY(1)" },
                },
                driftIn: {
                    from: { opacity: 0, transform: "translateY(14px)" },
                    to: { opacity: 1, transform: "translateY(0)" },
                },
            },
            animation: {
                sheen: "sheen 1.1s ease-in-out",
                bar: "bar 1s ease-in-out infinite",
                driftIn: "driftIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) both",
            },
        },
    },
    plugins: [],
};
