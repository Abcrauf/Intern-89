import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { MessageSquare, Plus, Send, Trash2, X, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Thread = {
  id: string;
  title: string;
  updatedAt: number;
  messages: UIMessage[];
};

const STORAGE_KEY = "mapcraft.chat.threads.v1";
const ACTIVE_KEY = "mapcraft.chat.active.v1";

function loadThreads(): Thread[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveThreads(threads: Thread[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
}

function newThread(): Thread {
  return {
    id: crypto.randomUUID(),
    title: "New chat",
    updatedAt: Date.now(),
    messages: [],
  };
}

function extractText(msg: UIMessage): string {
  return msg.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("")
    .trim();
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [input, setInput] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Bootstrap threads from localStorage once
  useEffect(() => {
    const existing = loadThreads();
    if (existing.length === 0) {
      const t = newThread();
      saveThreads([t]);
      setThreads([t]);
      setActiveId(t.id);
      window.localStorage.setItem(ACTIVE_KEY, t.id);
    } else {
      const savedActive = window.localStorage.getItem(ACTIVE_KEY);
      const active =
        savedActive && existing.some((t) => t.id === savedActive)
          ? savedActive
          : existing[0].id;
      setThreads(existing);
      setActiveId(active);
    }
    setHydrated(true);
  }, []);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeId),
    [threads, activeId],
  );

  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);

  const { messages, sendMessage, status, setMessages } = useChat({
    id: activeId || "pending",
    transport,
    onError: (err) => {
      console.error("Chat error", err);
    },
  });

  // Load messages when active thread changes
  useEffect(() => {
    if (!activeThread) return;
    setMessages(activeThread.messages);
  }, [activeId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Persist messages when they change on the active thread
  useEffect(() => {
    if (!hydrated || !activeId) return;
    if (status === "streaming" || status === "submitted" || messages.length > 0) {
      setThreads((prev) => {
        const next = prev.map((t) => {
          if (t.id !== activeId) return t;
          const firstUser = messages.find((m) => m.role === "user");
          const title =
            t.title === "New chat" && firstUser
              ? extractText(firstUser).slice(0, 40) || "New chat"
              : t.title;
          return { ...t, messages, title, updatedAt: Date.now() };
        });
        saveThreads(next);
        return next;
      });
    }
  }, [messages, status, activeId, hydrated]);

  // Autoscroll
  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, status]);

  // Focus textarea when opening or switching
  useEffect(() => {
    if (open) {
      const id = setTimeout(() => textareaRef.current?.focus(), 100);
      return () => clearTimeout(id);
    }
  }, [open, activeId]);

  const isBusy = status === "submitted" || status === "streaming";

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isBusy) return;
    setInput("");
    await sendMessage({ text });
  };

  const handleNewThread = () => {
    const t = newThread();
    const next = [t, ...threads];
    setThreads(next);
    saveThreads(next);
    setActiveId(t.id);
    window.localStorage.setItem(ACTIVE_KEY, t.id);
  };

  const handleSelectThread = (id: string) => {
    if (id === activeId) return;
    setActiveId(id);
    window.localStorage.setItem(ACTIVE_KEY, id);
  };

  const handleDeleteThread = (id: string) => {
    const next = threads.filter((t) => t.id !== id);
    if (next.length === 0) {
      const t = newThread();
      next.push(t);
    }
    setThreads(next);
    saveThreads(next);
    if (id === activeId) {
      setActiveId(next[0].id);
      window.localStorage.setItem(ACTIVE_KEY, next[0].id);
    }
  };

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full",
          "bg-primary text-primary-foreground shadow-elegant transition-all hover:scale-105 hover:shadow-lg",
        )}
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>

      {/* Panel */}
      {open && (
        <div
          className={cn(
            "fixed bottom-24 right-6 z-50 flex h-[calc(100vh-8rem)] max-h-[640px] w-[calc(100vw-3rem)] max-w-[440px] sm:max-w-[720px]",
            "overflow-hidden rounded-2xl border border-border/60 bg-background shadow-2xl",
          )}
        >
          {/* Sidebar */}
          <aside className="hidden w-56 shrink-0 flex-col border-r border-border/60 bg-muted/30 sm:flex">
            <div className="p-3">
              <Button
                onClick={handleNewThread}
                size="sm"
                variant="outline"
                className="w-full justify-start gap-2"
              >
                <Plus className="h-4 w-4" /> New chat
              </Button>
            </div>
            <div className="flex-1 space-y-1 overflow-y-auto px-2 pb-3">
              {threads
                .slice()
                .sort((a, b) => b.updatedAt - a.updatedAt)
                .map((t) => (
                  <div
                    key={t.id}
                    className={cn(
                      "group flex items-center gap-1 rounded-md px-2 py-1.5 text-sm transition-colors",
                      t.id === activeId
                        ? "bg-primary/10 text-foreground"
                        : "text-muted-foreground hover:bg-muted",
                    )}
                  >
                    <button
                      onClick={() => handleSelectThread(t.id)}
                      className="flex-1 truncate text-left"
                    >
                      {t.title}
                    </button>
                    <button
                      onClick={() => handleDeleteThread(t.id)}
                      aria-label="Delete thread"
                      className="opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
            </div>
          </aside>

          {/* Chat */}
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">MapCraft Assistant</div>
                <div className="text-xs text-muted-foreground">Powered by Gemini</div>
              </div>
              <button
                onClick={handleNewThread}
                aria-label="New chat"
                className="ml-auto rounded-md p-1.5 text-muted-foreground hover:bg-muted sm:hidden"
              >
                <Plus className="h-4 w-4" />
              </button>
            </header>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.length === 0 && (
                <div className="mx-auto mt-6 max-w-sm text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-semibold">Hi! I'm your MapCraft guide.</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Ask about house maps, cost estimates for your plot size, or building
                    materials.
                  </p>
                  <div className="mt-4 grid gap-2 text-left">
                    {[
                      "What's the cost of a 5 marla double storey in Lahore?",
                      "Show me 10 marla modern house designs",
                      "What's included in the grey structure?",
                    ].map((s) => (
                      <button
                        key={s}
                        onClick={() => sendMessage({ text: s })}
                        className="rounded-md border border-border/60 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:bg-muted"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m) => {
                const text = extractText(m);
                if (!text) return null;
                return (
                  <div
                    key={m.id}
                    className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-2 text-sm",
                        m.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground",
                      )}
                    >
                      {m.role === "assistant" ? (
                        <div className="prose prose-sm max-w-none dark:prose-invert prose-p:my-1.5 prose-ul:my-1.5 prose-ol:my-1.5">
                          <ReactMarkdown>{text}</ReactMarkdown>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap">{text}</div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isBusy && messages[messages.length - 1]?.role === "user" && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl px-4 py-2 text-sm text-muted-foreground">
                    <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]" />
                    <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]" />
                    <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                  </div>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSend();
              }}
              className="border-t border-border/60 p-3"
            >
              <div className="flex items-end gap-2">
                <Textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void handleSend();
                    }
                  }}
                  placeholder="Ask about house maps or costs…"
                  rows={1}
                  className="max-h-32 min-h-[40px] resize-none"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={isBusy || !input.trim()}
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
