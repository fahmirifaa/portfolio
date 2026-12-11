import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "../data";
import Section from "./Section";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch {}
  };
  return (
    <Section id="contact" title="Kontak">
      <p className="max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
        Terbuka untuk magang, kolaborasi riset, dan diskusi teknis.
      </p>
      <div className="mt-8 space-y-3">
        <div className="flex flex-wrap items-baseline gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="underline decoration-line underline-offset-8 transition-colors hover:text-brand hover:decoration-brand sm:text-2xl"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className={`inline-flex items-center gap-1 rounded-lg border border-line px-2 py-0.5 text-xs font-medium text-ink transition-colors hover:text-brand ${copied ? "bg-brand/10 text-brand" : ""}`}
            aria-label={copied ? "Sudah disalin" : "Salin email"}
          >
            {copied ? "Tersalin" : "Salin email"}
            {copied ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>
        {profile.campusEmail && (
          <a
            href={`mailto:${profile.campusEmail}`}
            className="block text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-brand hover:decoration-brand sm:text-base"
          >
            Email kampus: {profile.campusEmail}
          </a>
        )}
      </div>

      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        {profile.github && (
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-brand">
              <GitHubIcon size={18} /> GitHub
            </a>
          </li>
        )}
        {profile.linkedin && (
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-brand">
              <LinkedInIcon size={18} /> LinkedIn
            </a>
          </li>
        )}
      </ul>
    </Section>
  );
}
