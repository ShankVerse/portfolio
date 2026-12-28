"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, ExternalLink, Radio, Send } from "lucide-react";
import { playerConfig } from "@/data/playerConfig";
import { GlitchDecodeText, HudBrackets, MagneticButton, SpotlightCard } from "../hud/TacticalPrimitives";

interface PartyInviteSceneProps {
  onTransmit: () => void;
  onTick: () => void;
}

export function PartyInviteScene({ onTransmit, onTick }: PartyInviteSceneProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  function handleCopy(id: string, value: string) {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(id);
    onTick();
    window.setTimeout(() => setCopiedId(null), 1800);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    onTransmit();
  }

  const mailtoFallback = `mailto:${playerConfig.identity.email}?subject=${encodeURIComponent(
    `Party Invite from ${name || "Player"}`
  )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;

  return (
    <section
      id="scene-contact"
      className="relative flex min-h-full w-full items-center justify-center px-4 py-10 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-7">
          <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-[var(--accent-primary)]">
            05 // COMMS TERMINAL
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-orbitron)] text-3xl font-black tracking-[0.06em] text-white sm:text-5xl">
            <GlitchDecodeText text="PARTY INVITE" triggerKey="contact-h2" />
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Transmission Terminal */}
          <SpotlightCard accent="cyan" tilt={false} className="p-6 sm:p-8">
            <HudBrackets />
            <div className="mb-5 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[var(--accent-primary)]">
              <span className="inline-flex items-center gap-2">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                CHANNEL OPEN // {playerConfig.identity.gamertag}
              </span>
              <span className="text-emerald-400">ENCRYPTED</span>
            </div>

            {sent ? (
              <div className="space-y-4 border border-emerald-400/40 bg-emerald-400/10 p-6 hud-clip-sm">
                <div className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-emerald-300">
                  TRANSMISSION QUEUED
                </div>
                <p className="text-sm text-[#CBD5E1]">
                  Thanks, <span className="font-semibold text-white">{name}</span>! This demo
                  terminal is client-side — click below to send it directly via your email client to{" "}
                  <span className="text-[var(--accent-primary)]">{playerConfig.identity.email}</span>.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <MagneticButton variant="primary" href={mailtoFallback}>
                    <Send className="h-3.5 w-3.5" />
                    SEND VIA EMAIL CLIENT
                  </MagneticButton>
                  <MagneticButton
                    variant="secondary"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                  >
                    NEW MESSAGE
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#93A1BA]">
                      CALLSIGN / NAME *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full border border-white/15 bg-[#07090E]/85 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-[#4F5D75] focus:border-[var(--accent-primary)] hud-clip-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#93A1BA]">
                      RETURN COMMS / EMAIL
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.dev"
                      className="w-full border border-white/15 bg-[#07090E]/85 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-[#4F5D75] focus:border-[var(--accent-primary)] hud-clip-sm"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#93A1BA]">
                    MISSION BRIEF *
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Let's team up on an indie game jam, Unity prototype, or hackathon project..."
                    className="w-full resize-none border border-white/15 bg-[#07090E]/85 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-[#4F5D75] focus:border-[var(--accent-primary)] hud-clip-sm"
                  />
                </label>

                <MagneticButton variant="primary" type="submit">
                  <Send className="h-3.5 w-3.5" />
                  SEND PARTY INVITE
                </MagneticButton>
              </form>
            )}
          </SpotlightCard>

          {/* Direct Channels & Quick-Copy */}
          <div className="flex flex-col gap-3">
            {playerConfig.socials.map((item) => (
              <SpotlightCard key={item.id} accent="amber" tilt={false} className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={item.url}
                    target={item.id === "email" ? undefined : "_blank"}
                    rel={item.id === "email" ? undefined : "noopener noreferrer"}
                    onPointerEnter={onTick}
                    className="min-w-0 flex-1"
                  >
                    <div className="font-mono text-[9px] font-bold tracking-[0.2em] text-[#5F6F89]">
                      {item.label}
                    </div>
                    <div className="mt-1 truncate font-[family-name:var(--font-chakra)] text-base font-bold text-white transition hover:text-[var(--accent-primary)]">
                      {item.handle}
                    </div>
                  </a>

                  <div className="flex items-center gap-2">
                    {item.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.copyValue!)}
                        aria-label={`Copy ${item.label}`}
                        className="grid h-9 w-9 place-items-center border border-white/15 bg-[#07090E]/80 text-[#93A1BA] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hud-clip-sm cursor-pointer"
                      >
                        {copiedId === item.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                    <a
                      href={item.url}
                      target={item.id === "email" ? undefined : "_blank"}
                      rel={item.id === "email" ? undefined : "noopener noreferrer"}
                      aria-label={`Open ${item.label}`}
                      className="grid h-9 w-9 place-items-center border border-white/15 bg-[#07090E]/80 text-[#93A1BA] transition hover:border-[#FFB800] hover:text-[#FFB800] hud-clip-sm"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            ))}

            <div className="mt-auto border border-dashed border-white/15 bg-[#0F1420]/50 p-4 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-[#93A1BA] hud-clip-sm">
              EASTER EGG: TRY <span className="text-[#FF2A85]">↑ ↑ ↓ ↓ ← → ← → B A</span> ON YOUR
              KEYBOARD TO TRIGGER OVERDRIVE MODE.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
