"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Click-to-load YouTube facade: nothing is requested from youtube until the
 * viewer actually asks for the video.
 */
export default function VideoEmbed({ id, title }) {
    const [live, setLive] = useState(false);

    if (live) {
        return (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-[var(--edge)]">
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            </div>
        );
    }

    return (
        <button
            type="button"
            onClick={() => setLive(true)}
            aria-label={`play ${title}`}
            className="focus-ring group relative aspect-video w-full overflow-hidden rounded-lg border border-[var(--edge)]"
        >
            {/* eslint-disable-next-line @next/next/no-img-element -- remote
                thumbnail; not worth a next/image remote-pattern config */}
            <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-[opacity,transform] duration-500 group-hover:scale-[1.03] group-hover:opacity-90"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
            <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-[var(--moss)]/60 bg-[var(--bg)]/70 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-4 w-4 translate-x-[1px] fill-[var(--moss)] text-[var(--moss)]" />
                </span>
            </span>
        </button>
    );
}
