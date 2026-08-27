"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A playable row of swaras, synthesized in the browser with Web Audio — no
 * audio files, no network. These are reference tones, not recordings; the
 * page says so. Doubles as the human-facing side of BansuriAI, which tries to
 * name these same notes from a microphone.
 *
 * Frequencies are a Bilaval (major) scale with Sa at C5.
 */
const SWARAS = [
    { name: "Sa", freq: 523.25 },
    { name: "Re", freq: 587.33 },
    { name: "Ga", freq: 659.25 },
    { name: "Ma", freq: 698.46 },
    { name: "Pa", freq: 783.99 },
    { name: "Dha", freq: 880.0 },
    { name: "Ni", freq: 987.77 },
    { name: "Sa'", freq: 1046.5 },
];

export default function SwaraKeys() {
    const ctxRef = useRef(null);
    const analyserRef = useRef(null);
    const canvasRef = useRef(null);
    const rafRef = useRef(0);
    const [active, setActive] = useState(null);
    const [ready, setReady] = useState(false);

    /* draw whatever is currently sounding */
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const draw = () => {
            rafRef.current = requestAnimationFrame(draw);
            const ctx2d = canvas.getContext("2d");
            const dpr = window.devicePixelRatio || 1;
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
                canvas.width = w * dpr;
                canvas.height = h * dpr;
            }
            ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx2d.clearRect(0, 0, w, h);

            const styles = getComputedStyle(document.documentElement);
            const moss = styles.getPropertyValue("--moss").trim() || "#5fae82";
            const edge =
                styles.getPropertyValue("--edge").trim() ||
                "rgba(184,210,196,0.17)";

            const analyser = analyserRef.current;
            ctx2d.lineWidth = 1.5;

            if (!analyser) {
                /* idle: a flat resting line */
                ctx2d.strokeStyle = edge;
                ctx2d.beginPath();
                ctx2d.moveTo(0, h / 2);
                ctx2d.lineTo(w, h / 2);
                ctx2d.stroke();
                return;
            }

            const data = new Uint8Array(analyser.fftSize);
            analyser.getByteTimeDomainData(data);
            ctx2d.strokeStyle = moss;
            ctx2d.beginPath();
            for (let i = 0; i < data.length; i++) {
                const x = (i / (data.length - 1)) * w;
                const y = (data[i] / 128 - 1) * (h / 2.2) + h / 2;
                i === 0 ? ctx2d.moveTo(x, y) : ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
        };

        draw();
        return () => cancelAnimationFrame(rafRef.current);
    }, []);

    useEffect(() => () => ctxRef.current?.close?.(), []);

    const play = (swara) => {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!ctxRef.current) ctxRef.current = new AudioCtor();
        const ctx = ctxRef.current;
        ctx.resume();
        setReady(true);

        const now = ctx.currentTime;
        const dur = 1.5;

        /* a breathy near-sine with a soft attack and a touch of vibrato —
           closer to a flute than a raw oscillator */
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(swara.freq, now);

        const air = ctx.createOscillator();
        air.type = "triangle";
        air.frequency.setValueAtTime(swara.freq * 2, now);
        const airGain = ctx.createGain();
        airGain.gain.setValueAtTime(0.06, now);

        const vib = ctx.createOscillator();
        vib.type = "sine";
        vib.frequency.setValueAtTime(5.2, now);
        const vibGain = ctx.createGain();
        vibGain.gain.setValueAtTime(3.2, now);
        vib.connect(vibGain).connect(osc.frequency);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.22, now + 0.09);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        const analyser = ctx.createAnalyser();
        analyser.fftSize = 2048;
        analyserRef.current = analyser;

        osc.connect(gain);
        air.connect(airGain).connect(gain);
        gain.connect(analyser).connect(ctx.destination);

        [osc, air, vib].forEach((n) => {
            n.start(now);
            n.stop(now + dur);
        });

        setActive(swara.name);
        osc.onended = () => {
            if (analyserRef.current === analyser) analyserRef.current = null;
            setActive((a) => (a === swara.name ? null : a));
        };
    };

    return (
        <div className="panel relative overflow-hidden rounded-xl p-5 md:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--moss)]">
                    the scale, playable
                </h2>
                <p className="font-mono text-[10px] tracking-wide text-muted">
                    {ready
                        ? active
                            ? `sounding · ${active}`
                            : "tap another"
                        : "tap a swara"}
                </p>
            </div>

            <canvas
                ref={canvasRef}
                className="h-16 w-full"
                aria-hidden="true"
            />

            <div className="flex flex-wrap gap-2 pt-4">
                {SWARAS.map((s) => (
                    <button
                        key={s.name}
                        type="button"
                        onClick={() => play(s)}
                        aria-label={`play ${s.name}`}
                        className={`focus-ring rounded-lg border px-4 py-3 font-mono text-sm tracking-wide transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 ${
                            active === s.name
                                ? "border-[var(--moss)] bg-[var(--moss-dim)]/70 text-ink"
                                : "border-[var(--edge)] text-muted hover:border-[var(--moss)]/50 hover:text-ink"
                        }`}
                    >
                        {s.name}
                    </button>
                ))}
            </div>

            <p className="pt-4 font-mono text-[10px] leading-relaxed tracking-wide text-[var(--metal-lo)]">
                synthesized reference tones, not recordings — bilaval scale,
                sa at c5.
            </p>
        </div>
    );
}
