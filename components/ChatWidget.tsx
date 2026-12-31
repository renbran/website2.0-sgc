"use client";

import { MessageCircle, Send, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ORG } from "@/content/canonical-facts";
import { trackEvent } from "@/lib/analytics";

type Line = { who: "us" | "you"; text: string };
type Saved = { token: string; lines: Line[] };

// The first words a visitor sees. One is picked per visit.
const HOOKS = [
  "Still working out commissions in Excel? Tell me how you do it today, and I will tell you what can be simpler.",
  "Is your Odoo slow or only half finished? Tell me what is not working. We repair it.",
  "Which job in your office takes too long every month? Tell me, and I will tell you if we can fix it.",
  "UAE e-invoicing is starting. Do you want to know your date?",
];
const STARTERS = ["We are a brokerage", "We are in construction", "Our Odoo needs repair", "E-invoicing"];
const STORE = "tm-chat";
const FAILED = `Sorry, I cannot answer right now. Please write to ${ORG.email}, or use WhatsApp.`;

const hello = () => {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning." : hour < 18 ? "Good afternoon." : "Good evening.";
};

/** The chat window. Answers come from the lead agent in our Odoo (app/api/chat). */
export default function ChatWidget() {
  const home = usePathname() === "/";
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const [chat, setChat] = useState<Saved>({ token: "", lines: [] });
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let saved: Saved | null = null;
    try {
      saved = JSON.parse(sessionStorage.getItem(STORE) || "null");
    } catch {}
    setChat(
      saved?.lines?.length
        ? saved
        : { token: "", lines: [{ who: "us", text: `${hello()} I am AIRA, the AI customer support of Tachimao. ${HOOKS[Math.floor(Math.random() * HOOKS.length)]}` }] },
    );
  }, []);

  // On the home page the greeting comes up by itself, once per visit.
  useEffect(() => {
    if (!home || sessionStorage.getItem(`${STORE}-seen`)) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem(`${STORE}-seen`, "1");
      setTeaser(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, [home]);

  useEffect(() => {
    if (chat.lines.length > 1) sessionStorage.setItem(STORE, JSON.stringify(chat));
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [chat, busy, open]);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  const show = () => {
    setTeaser(false);
    setOpen(true);
    trackEvent("chat_open");
  };
  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  async function send(message: string) {
    const said = message.trim();
    if (!said || busy) return;
    const opening = chat.lines[0]?.text ?? "";
    if (chat.lines.length === 1) trackEvent("chat_start");
    setText("");
    setBusy(true);
    setChat((c) => ({ ...c, lines: [...c.lines, { who: "you", text: said }] }));
    let token = chat.token;
    let replies = [FAILED];
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: said, token, opening }),
      });
      const data = await res.json();
      if (data.ok) {
        token = data.token;
        replies = data.replies;
      }
    } catch {}
    setChat((c) => ({ token, lines: [...c.lines, ...replies.map((r): Line => ({ who: "us", text: r }))] }));
    setBusy(false);
  }

  return (
    <div className="chat" data-lenis-prevent>
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Chat with Tachimao" onKeyDown={(e) => e.key === "Escape" && close()}>
          <header>
            <div>
              <strong>AIRA</strong>
              <span>AI customer support of Tachimao. A colleague takes over when needed.</span>
            </div>
            <button type="button" onClick={close} aria-label="Close the chat">
              <X size={20} aria-hidden />
            </button>
          </header>
          <div className="chat-log" ref={log} role="log" aria-live="polite" tabIndex={0} aria-label="Messages">
            {chat.lines.map((line, i) => (
              <p key={i} data-who={line.who} dir="auto">
                <span className="sr-only">{line.who === "us" ? "AIRA: " : "You: "}</span>
                {line.text}
              </p>
            ))}
            {busy && <p data-who="us">Writing…</p>}
            {chat.lines.length === 1 && !busy && (
              <div className="chat-starters">
                {STARTERS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
          >
            <textarea
              ref={field}
              rows={1}
              dir="auto"
              maxLength={1000}
              value={text}
              aria-label="Your message"
              placeholder="Write your message"
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send(text);
                }
              }}
            />
            <button type="submit" disabled={busy || !text.trim()} aria-label="Send">
              <Send size={18} aria-hidden />
            </button>
          </form>
          <small>
            We keep this chat to answer you. <Link href="/privacy">Privacy</Link>
          </small>
        </section>
      )}
      {teaser && !open && (
        <div className="chat-teaser" role="status">
          <button type="button" onClick={show}>
            {chat.lines[0]?.text}
          </button>
          <button type="button" onClick={() => setTeaser(false)} aria-label="Hide this message">
            <X size={16} aria-hidden />
          </button>
        </div>
      )}
      <button ref={launcher} type="button" className="chat-launcher" onClick={open ? close : show} aria-expanded={open} aria-label={open ? "Close the chat" : "Chat with us"}>
        {open ? <X size={26} aria-hidden /> : <MessageCircle size={26} aria-hidden />}
      </button>
    </div>
  );
}
