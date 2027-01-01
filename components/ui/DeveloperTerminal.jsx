"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Terminal, X } from "lucide-react";
import { site } from "@/data/site";

const COMMANDS = [
  "help",
  "whoami",
  "about",
  "skills",
  "projects",
  "github",
  "education",
  "contact",
  "social",
  "codeforces",
  "date",
  "clear",
];

function makeIntroLines() {
  return [
    { id: "intro-1", type: "info", text: `${site.name} — Interactive Developer Terminal` },
    { id: "intro-2", type: "muted", text: 'Type "help", use Tab to autocomplete, ↑↓ for history, or click a command.' },
  ];
}

function suggestClosest(cmd) {
  return COMMANDS.filter((c) => c.startsWith(cmd.slice(0, 2)) || c.includes(cmd)).slice(0, 3);
}

export default function DeveloperTerminal({ open, onClose, contacts = null }) {
  const [mounted, setMounted] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState(makeIntroLines);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [copied, setCopied] = useState(false);
  const [cachedData, setCachedData] = useState({
    projects: null,
    repos: null,
    codeforces: null,
  });
  const [loadingCmd, setLoadingCmd] = useState(false);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const seqRef = useRef(1);

  function tag(entries) {
    return entries.map((entry) => {
      seqRef.current += 1;
      return { ...entry, id: `line-${seqRef.current}` };
    });
  }

  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(() => inputRef.current?.focus(), 60);

    function onKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, loadingCmd]);

  const ghostSuggestion =
    input.trim().length > 0
      ? COMMANDS.find(
          (c) => c.startsWith(input.trim().toLowerCase()) && c !== input.trim().toLowerCase()
        ) || ""
      : "";

  async function handleCopyOutput() {
    const plain = lines.map((l) => l.text).join("\n");
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  async function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev.filter((item) => item !== cmd)].slice(0, 30));
    setHistoryIndex(-1);

    if (cmd === "clear") {
      setLines(makeIntroLines());
      setInput("");
      return;
    }

    setLines((prev) => [...prev, ...tag([{ type: "cmd", text: `$ ${cmd}` }])]);
    setInput("");

    if (cmd === "help") {
      setLines((prev) => [
        ...prev,
        ...tag([
          { type: "info", text: "Available commands:" },
          { type: "text", text: "  whoami      — developer identity & current status" },
          { type: "text", text: "  about       — introduction & engineering approach" },
          { type: "text", text: "  skills      — categorized languages, frameworks & security tools" },
          { type: "text", text: "  projects    — real portfolio case studies" },
          { type: "text", text: "  github      — latest GitHub repositories" },
          { type: "text", text: "  education   — university coursework & CSEC ASTU security" },
          { type: "text", text: "  contact     — email, phone, WhatsApp & Telegram" },
          { type: "text", text: "  social      — GitHub, LinkedIn, Telegram & Codeforces" },
          { type: "text", text: "  codeforces  — live Codeforces competitive programming stats" },
          { type: "text", text: "  date        — current local date & time" },
          { type: "text", text: "  clear       — clear terminal history" },
        ]),
      ]);
      return;
    }

    if (cmd === "whoami") {
      setLines((prev) => [
        ...prev,
        ...tag([
          { type: "info", text: site.name },
          { type: "text", text: site.role },
          { type: "muted", text: `Availability: ${contacts?.location || site.location}` },
        ]),
      ]);
      return;
    }

    if (cmd === "about") {
      setLines((prev) => [
        ...prev,
        ...tag([
          { type: "info", text: "About" },
          ...site.bioParagraphs.map((p) => ({ type: "text", text: p })),
        ]),
      ]);
      return;
    }

    if (cmd === "date") {
      const now = new Date().toLocaleString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setLines((prev) => [...prev, ...tag([{ type: "text", text: now }])]);
      return;
    }

    if (cmd === "education") {
      const eduItems = site.experience.filter(
        (item) => item.type === "Education" || item.id === "exp-3"
      );
      setLines((prev) => [
        ...prev,
        ...tag(
          eduItems.flatMap((item) => [
            { type: "info", text: `[${item.period}] ${item.title} — ${item.organization}` },
            { type: "text", text: item.summary },
          ])
        ),
      ]);
      return;
    }

    if (cmd === "skills") {
      setLines((prev) => [
        ...prev,
        ...tag(
          site.skillGroups.map((g) => ({
            type: "text",
            text: `[${g.index}] ${g.category}: ${g.tools.join(", ")}`,
          }))
        ),
      ]);
      return;
    }

    if (cmd === "contact") {
      const info = contacts || site;
      const out = [];
      if (info.email) out.push({ type: "text", text: `Email:    ${info.email}` });
      if (info.phone) out.push({ type: "text", text: `Phone:    ${info.phone}` });
      if (info.whatsappDisplay) {
        out.push({ type: "text", text: `WhatsApp: ${info.whatsappDisplay}` });
      }
      if (info.telegramDisplay || site.telegramDisplay) {
        out.push({
          type: "text",
          text: `Telegram: ${info.telegramDisplay || site.telegramDisplay} (${info.telegramUrl || site.telegramUrl})`,
        });
      }
      setLines((prev) => [
        ...prev,
        ...tag([
          ...out,
          { type: "link", text: "→ Open contact section", href: "/#contact" },
        ]),
      ]);
      return;
    }

    if (cmd === "social") {
      const info = contacts || site;
      const links = [
        info.github || site.github
          ? { type: "ext", text: `GitHub:     ${info.github || site.github}`, href: info.github || site.github }
          : null,
        info.linkedin || site.linkedin
          ? { type: "ext", text: `LinkedIn:   ${info.linkedin || site.linkedin}`, href: info.linkedin || site.linkedin }
          : null,
        info.telegramUrl || site.telegramUrl
          ? { type: "ext", text: `Telegram:   ${info.telegramDisplay || site.telegramDisplay}`, href: info.telegramUrl || site.telegramUrl }
          : null,
        site.codeforces
          ? { type: "ext", text: `Codeforces: @${site.codeforcesHandle}`, href: site.codeforces }
          : null,
      ].filter(Boolean);

      setLines((prev) => [...prev, ...tag(links)]);
      return;
    }

    if (cmd === "projects") {
      let projects = cachedData.projects;
      if (!projects) {
        setLoadingCmd(true);
        try {
          const res = await fetch("/api/projects");
          const data = await res.json();
          projects = Array.isArray(data?.projects) ? data.projects : [];
          setCachedData((prev) => ({ ...prev, projects }));
        } catch {
          projects = [];
        } finally {
          setLoadingCmd(false);
        }
      }

      if (projects.length === 0) {
        setLines((prev) => [...prev, ...tag([{ type: "muted", text: "No projects found." }])]);
        return;
      }

      setLines((prev) => [
        ...prev,
        ...tag(
          projects.map((p) => ({
            type: "link",
            text: `• ${p.title} [${p.category}] — ${p.techStack.slice(0, 4).join(", ")}`,
            href: `/projects/${p.slug}`,
          }))
        ),
      ]);
      return;
    }

    if (cmd === "github") {
      let repos = cachedData.repos;
      if (!repos) {
        setLoadingCmd(true);
        try {
          const res = await fetch("/api/github");
          const data = await res.json();
          repos = Array.isArray(data?.repos) ? data.repos : [];
          setCachedData((prev) => ({ ...prev, repos }));
        } catch {
          repos = [];
        } finally {
          setLoadingCmd(false);
        }
      }

      if (repos.length === 0) {
        setLines((prev) => [
          ...prev,
          ...tag([{ type: "ext", text: `GitHub profile: ${contacts?.github || site.github}`, href: contacts?.github || site.github }]),
        ]);
        return;
      }

      setLines((prev) => [
        ...prev,
        ...tag(
          repos.slice(0, 4).map((r) => ({
            type: "ext",
            text: `• ${r.name}${r.language ? ` (${r.language})` : ""} — ★ ${r.stars}`,
            href: r.url,
          }))
        ),
      ]);
      return;
    }

    if (cmd === "codeforces") {
      let cf = cachedData.codeforces;
      if (!cf) {
        setLoadingCmd(true);
        try {
          const res = await fetch("/api/codeforces");
          const data = await res.json();
          cf = data?.stats || null;
          setCachedData((prev) => ({ ...prev, codeforces: cf }));
        } catch {
          cf = null;
        } finally {
          setLoadingCmd(false);
        }
      }

      if (!cf) {
        setLines((prev) => [
          ...prev,
          ...tag([{ type: "muted", text: "Codeforces stats unavailable right now." }]),
        ]);
        return;
      }

      setLines((prev) => [
        ...prev,
        ...tag([
          { type: "info", text: `Handle: @${cf.handle}` },
          { type: "text", text: `Solved: ${cf.solvedCount ?? "—"}` },
          { type: "text", text: `Rating: ${cf.rating ?? "Unrated"}${cf.rank ? ` (${cf.rank})` : ""}` },
          ...(cf.topTags?.length
            ? [{ type: "text", text: `Top tags: ${cf.topTags.join(", ")}` }]
            : []),
        ]),
      ]);
      return;
    }

    const suggestions = suggestClosest(cmd);
    setLines((prev) => [
      ...prev,
      ...tag([
        {
          type: "error",
          text: `Command not found: "${cmd}".${
            suggestions.length ? ` Did you mean: ${suggestions.join(", ")}?` : ' Type "help" for commands.'
          }`,
        },
      ]),
    ]);
  }

  function handleInputKeyDown(event) {
    if (event.key === "Tab") {
      if (ghostSuggestion) {
        event.preventDefault();
        setInput(ghostSuggestion);
      }
      return;
    }
    if (event.key === "ArrowUp") {
      if (history.length === 0) return;
      event.preventDefault();
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  }

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive developer terminal"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[min(80vh,620px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#1D2742] bg-[#050811] text-[#EEF2FF] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1D2742] bg-[#0C1222] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#A5B4FC]">
                  <Terminal className="h-3.5 w-3.5 text-[#7CC4FA]" aria-hidden="true" />
                  <span>salim@portfolio:~</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyOutput}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#1D2742] bg-[#080D1A] px-2 py-1 font-mono text-[10px] text-[#96A3C2] transition-colors hover:border-[#7CC4FA] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close developer terminal"
                  className="rounded-md p-1 text-[#96A3C2] transition-colors hover:bg-[#111930] hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-[#1D2742] bg-[#080D1A] px-4 py-2.5">
              {COMMANDS.map((hint) => (
                <button
                  key={hint}
                  type="button"
                  onClick={() => runCommand(hint)}
                  className="cursor-pointer rounded-md border border-[#1D2742] bg-[#0C1222] px-2 py-0.5 font-mono text-[11px] text-[#7CC4FA] transition-colors hover:border-[#A5B4FC] hover:text-white"
                >
                  {hint}
                </button>
              ))}
            </div>

            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="min-h-[270px] flex-1 space-y-1.5 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed"
            >
              {lines.map((line) => {
                if (line.type === "cmd") {
                  return (
                    <motion.div
                      key={line.id}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.14 }}
                      className="pt-1 font-semibold text-[#7CC4FA]"
                    >
                      {line.text}
                    </motion.div>
                  );
                }
                if (line.type === "info") {
                  return (
                    <motion.div
                      key={line.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.16 }}
                      className="font-semibold text-[#E0A3D8]"
                    >
                      {line.text}
                    </motion.div>
                  );
                }
                if (line.type === "error") {
                  return (
                    <div key={line.id} className="text-rose-400">
                      {line.text}
                    </div>
                  );
                }
                if (line.type === "link") {
                  return (
                    <Link
                      key={line.id}
                      href={line.href}
                      onClick={onClose}
                      className="block text-[#A5B4FC] underline-offset-4 hover:underline"
                    >
                      {line.text}
                    </Link>
                  );
                }
                if (line.type === "ext") {
                  return (
                    <a
                      key={line.id}
                      href={line.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[#A5B4FC] underline-offset-4 hover:underline"
                    >
                      {line.text}
                    </a>
                  );
                }
                return (
                  <motion.div
                    key={line.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.14 }}
                    className={
                      line.type === "muted" ? "text-[#96A3C2]" : "text-[#EEF2FF]"
                    }
                  >
                    {line.text}
                  </motion.div>
                );
              })}
              {loadingCmd && <div className="text-[#96A3C2]">Fetching live data...</div>}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-t border-[#1D2742] bg-[#0C1222] px-4 py-3 font-mono text-xs"
            >
              <span className="text-[#7CC4FA]">$</span>
              <div className="relative flex flex-1 items-center">
                {ghostSuggestion && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-[#96A3C2]/40"
                  >
                    <span className="opacity-0">{input}</span>
                    <span>{ghostSuggestion.slice(input.trim().length)}</span>
                  </span>
                )}
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Type a command (Tab to complete, ↑↓ history)..."
                  aria-label="Terminal command input"
                  className="relative z-10 w-full bg-transparent text-[#EEF2FF] placeholder:text-[#96A3C2]/55 focus:outline-none"
                />
              </div>
              <span
                aria-hidden="true"
                className="h-4 w-2 animate-pulse bg-[#7CC4FA]/80"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
