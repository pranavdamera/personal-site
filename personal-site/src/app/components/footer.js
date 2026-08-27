import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile, socials } from "@/data/site";

const ICONS = { github: Github, linkedin: Linkedin };

export default function Footer() {
    return (
        <footer className="max-w-content mx-auto px-5 sm:px-8 pt-20 md:pt-28 pb-10">
            <div className="rule" />
            <div className="flex flex-col-reverse items-center justify-between gap-5 pt-6 sm:flex-row">
                <p className="font-mono text-[11px] tracking-wide text-muted">
                    © {new Date().getFullYear()} {profile.name}
                </p>

                <div className="flex items-center gap-4">
                    {socials.map(({ href, label }) => {
                        const Icon = ICONS[label];
                        return (
                            <Link
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                                className="focus-ring flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted transition-[color,transform] duration-300 hover:-translate-y-0.5 hover:text-[var(--moss)]"
                            >
                                {Icon ? (
                                    <Icon className="h-3.5 w-3.5" />
                                ) : (
                                    <span className="text-xs font-semibold leading-none">
                                        𝕏
                                    </span>
                                )}
                                {label}
                            </Link>
                        );
                    })}
                    {profile.email && (
                        <Link
                            href={`mailto:${profile.email}`}
                            aria-label="email"
                            className="focus-ring flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted transition-[color,transform] duration-300 hover:-translate-y-0.5 hover:text-[var(--moss)]"
                        >
                            <Mail className="h-3.5 w-3.5" />
                            email
                        </Link>
                    )}
                </div>
            </div>
        </footer>
    );
}
