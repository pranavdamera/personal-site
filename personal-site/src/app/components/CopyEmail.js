"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyEmail({ email }) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            /* clipboard blocked — the mailto link next to this still works */
        }
    };

    return (
        <button
            type="button"
            onClick={copy}
            className="focus-ring inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted transition-colors duration-300 hover:text-[var(--moss)]"
            aria-label="copy email address"
        >
            {copied ? (
                <>
                    <Check className="h-3.5 w-3.5" /> copied
                </>
            ) : (
                <>
                    <Copy className="h-3.5 w-3.5" /> copy
                </>
            )}
        </button>
    );
}
