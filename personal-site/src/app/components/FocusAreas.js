"use client";

import { useState } from "react";
import { Radar, Globe2, Zap } from "lucide-react";

const areas = [
    {
        id: "defense",
        label: "Defense",
        icon: Radar,
        line: "Systems that have to keep working when the network, the sensor, or the weather stops cooperating.",
    },
    {
        id: "geospatial",
        label: "Geospatial",
        icon: Globe2,
        line: "Turning satellite, terrain, and environmental data into decisions somebody can actually defend.",
    },
    {
        id: "energy",
        label: "Energy",
        icon: Zap,
        line: "Telemetry, forecasting, and siting for the infrastructure that generates and moves power.",
    },
];

export default function FocusAreas() {
    const [open, setOpen] = useState("defense");

    return (
        <div className="grid gap-3 sm:grid-cols-3">
            {areas.map(({ id, label, icon: Icon, line }) => {
                const active = open === id;
                return (
                    <button
                        key={id}
                        type="button"
                        onMouseEnter={() => setOpen(id)}
                        onFocus={() => setOpen(id)}
                        onClick={() => setOpen(id)}
                        aria-expanded={active}
                        className={`panel focus-ring group relative overflow-hidden rounded-lg p-4 text-left transition-[transform,border-color] duration-300 hover:-translate-y-1 ${
                            active
                                ? "border-[var(--moss)]/45"
                                : "border-[var(--edge)]"
                        }`}
                    >
                        <span
                            className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--moss)] to-transparent transition-opacity duration-300 ${
                                active ? "opacity-70" : "opacity-0"
                            }`}
                            aria-hidden="true"
                        />
                        <span className="flex items-center gap-2">
                            <Icon
                                className={`h-4 w-4 transition-colors duration-300 ${
                                    active
                                        ? "text-[var(--moss)]"
                                        : "text-muted"
                                }`}
                            />
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                                {label}
                            </span>
                        </span>
                        <span
                            className={`mt-2 block text-sm leading-relaxed transition-[color,opacity] duration-400 ${
                                active
                                    ? "text-ink/85 opacity-100"
                                    : "text-muted opacity-70"
                            }`}
                        >
                            {line}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
