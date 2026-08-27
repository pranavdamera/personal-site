export default function SectionHeading({ index, title, aside }) {
    return (
        <div className="flex items-end justify-between gap-4 pb-6">
            <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tracking-[0.3em] text-[var(--moss)]">
                    {index}
                </span>
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
                    {title}
                </h2>
            </div>
            {aside && (
                <span className="hidden font-mono text-[11px] tracking-wide text-muted sm:block">
                    {aside}
                </span>
            )}
        </div>
    );
}
