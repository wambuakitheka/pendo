"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import {
  ArrowUp,
  AudioLines,
  Copy,
  Share2,
  ThumbsDown,
  ThumbsUp,
  Clock3,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  WrapText,
  Wifi,
  WifiOff,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

function CodeBlock({ children }: { children: ReactNode }) {
  const [wrapped, setWrapped] = useState(false);

  const codeElement = Children.toArray(children).find(isValidElement);

  if (!codeElement) {
    return (
      <pre className="overflow-x-auto rounded-lg border border-border bg-background p-3 text-xs">
        {children}
      </pre>
    );
  }

  const codeProps = codeElement.props as {
    className?: string;
    children?: ReactNode;
  };

  const codeText =
    typeof codeProps.children === "string"
      ? codeProps.children
      : String(codeProps.children ?? "");

  const languageId =
    codeProps.className?.match(/language-([\w-]+)/)?.[1]?.toLowerCase();

  const languageLabels: Record<string, string> = {
    bash: "Bash",
    c: "C",
    cpp: "C++",
    csharp: "C#",
    css: "CSS",
    csv: "CSV",
    dockerfile: "Dockerfile",
    go: "Go",
    graphql: "GraphQL",
    html: "HTML",
    java: "Java",
    javascript: "JavaScript",
    js: "JavaScript",
    json: "JSON",
    jsx: "JSX",
    kotlin: "Kotlin",
    markdown: "Markdown",
    md: "Markdown",
    powershell: "PowerShell",
    ps1: "PowerShell",
    python: "Python",
    py: "Python",
    r: "R",
    ruby: "Ruby",
    rust: "Rust",
    rs: "Rust",
    scss: "SCSS",
    shell: "Shell",
    sql: "SQL",
    swift: "Swift",
    text: "Plain text",
    toml: "TOML",
    ts: "TypeScript",
    tsx: "TSX",
    typescript: "TypeScript",
    xml: "XML",
    yaml: "YAML",
    yml: "YAML",
  };

  const language = languageId
    ? languageLabels[languageId] ??
      languageId.charAt(0).toUpperCase() + languageId.slice(1)
    : "Plain text";
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(codeText);
    } catch {
      // Clipboard access may be unavailable in this browser.
    }
  }

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-border bg-[#171717] text-[#eeeeee]">
      <div className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 bg-[#242424] px-3">
        <span className="text-xs font-medium text-white/75">
          {language}
        </span>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 text-white/75 hover:bg-white/10 hover:text-white"
            onClick={() => setWrapped((current) => !current)}
            aria-label={wrapped ? "Disable code wrapping" : "Enable code wrapping"}
            title={wrapped ? "Disable wrapping" : "Wrap lines"}
            aria-pressed={wrapped}
          >
            <WrapText className="size-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 text-white/75 hover:bg-white/10 hover:text-white"
            onClick={() => void copyCode()}
            aria-label="Copy code"
            title="Copy code"
          >
            <Copy className="size-4" />
          </Button>
        </div>
      </div>

      <pre
        className={`max-w-full bg-[#171717] p-4 text-xs leading-6 text-[#eeeeee] ${
          wrapped
            ? "whitespace-pre-wrap break-words"
            : "overflow-x-auto whitespace-pre"
        }`}
      >
        <code className="bg-transparent p-0 font-mono text-[#eeeeee]">
          {codeText}
        </code>
      </pre>
    </div>
  );
}

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
};

const suggestions = [
  "Tell me something interesting.",
  "Let's talk about creativity.",
  "What makes a great conversation?",
];

const API_URL =
  process.env.NEXT_PUBLIC_PENDO_API_URL?.replace(/\/$/, "") ??
  "http://127.0.0.1:4000";

function buildChatContext(messages: Message[]) {
  const latestMessage = messages[messages.length - 1];

  if (!latestMessage || latestMessage.role !== "user") {
    throw new Error("The conversation context is invalid.");
  }

  const context: Message[] = [latestMessage];
  let characterCount = latestMessage.content.length;

  for (let index = messages.length - 2; index >= 1; index -= 2) {
    const assistantMessage = messages[index];
    const userMessage = messages[index - 1];

    if (
      assistantMessage.role !== "assistant" ||
      userMessage.role !== "user"
    ) {
      break;
    }

    const pairCharacters =
      userMessage.content.length + assistantMessage.content.length;

    if (
      context.length + 2 > 20 ||
      characterCount + pairCharacters > 12000
    ) {
      break;
    }

    context.unshift(userMessage, assistantMessage);
    characterCount += pairCharacters;
  }

  return context.map(({ role, content }) => ({ role, content }));
}
export function TalkInterface() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [notice, setNotice] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [speakResponses, setSpeakResponses] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [feedback, setFeedback] = useState<
    Record<string, "up" | "down">
  >({});
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState("");
  const [speechRate, setSpeechRate] = useState(1);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;

    const loadVoices = () => {
      const browserVoices = window.speechSynthesis.getVoices();
      const seenVoiceURIs = new Set<string>();
      const voices = browserVoices.filter((voice) => {
        if (seenVoiceURIs.has(voice.voiceURI)) return false;
        seenVoiceURIs.add(voice.voiceURI);
        return true;
      });

      setAvailableVoices(voices);
      setSelectedVoiceURI((current) =>
        (current && voices.some((voice) => voice.voiceURI === current)
          ? current
          : voices.find((voice) => voice.default)?.voiceURI ||
            voices[0]?.voiceURI ||
            ""),
      );
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
  }

  async function copyResponse(content: string) {
    try {
      await navigator.clipboard.writeText(content);
      setNotice("Pendo's response copied to clipboard.");
    } catch {
      setNotice("Unable to copy the response. Check your browser permissions.");
    }
  }

  function rateResponse(messageId: string, rating: "up" | "down") {
    setFeedback((current) => {
      const next = { ...current };

      if (next[messageId] === rating) {
        delete next[messageId];
      } else {
        next[messageId] = rating;
      }

      return next;
    });
  }

  async function shareResponse(content: string) {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Pendo response",
          text: content,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    await copyResponse(content);
    setNotice("Native sharing isn't available. The response was copied instead.");
  }

  function speak(text: string) {
    if (!("speechSynthesis" in window)) {
      setNotice(
        "Speech output is not supported by this browser. Text conversation is still available.",
      );
      return;
    }

    const spokenText = text
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
      .replace(/\[([^\]]+)\]\((?:https?:\/\/)[^)]+\)/g, "$1")
      .replace(/https?:\/\/\S+/g, "")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/^\s{0,3}#{1,6}\s*/gm, "")
      .replace(/^\s*>\s?/gm, "")
      .replace(/^\s*[-*+]\s+/gm, "")
      .replace(/^\s*\d+[.)]\s+/gm, "")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/__(.*?)__/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/_(.*?)_/g, "$1")
      .replace(/~~(.*?)~~/g, "$1")
      .replace(/[ \t]*\n+[ \t]*/g, " ")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\s+([,.;!?])/g, "$1")
      .trim();

    if (!spokenText) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(spokenText);
    const selectedVoice = availableVoices.find(
      (voice) => voice.voiceURI === selectedVoiceURI,
    );

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = speechRate;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const content = draft.trim();

    if (!content || isSending) return;

    if (content.length > 4000) {
      setNotice("Your message is too long. Please keep it under 4,000 characters.");
      return;
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setDraft("");
    setNotice("");
    setIsSending(true);

    try {
      const response = await fetch(`${API_URL}/chat/message`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: buildChatContext(nextMessages),
        }),
        cache: "no-store",
      });

      const payload: unknown = await response.json();

      if (!response.ok) {
        const errorPayload = payload as {
          error?: string;
        };

        throw new Error(
          errorPayload.error ??
            `Pendo could not respond (HTTP ${response.status}).`,
        );
      }

      if (
        typeof payload !== "object" ||
        payload === null ||
        !("reply" in payload) ||
        typeof payload.reply !== "string" ||
        !payload.reply.trim()
      ) {
        throw new Error("Pendo returned an empty or invalid response.");
      }

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: payload.reply.trim(),
        createdAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages([...nextMessages, assistantMessage]);

      if (speakResponses) {
        speak(assistantMessage.content);
      }
    } catch (error) {
      setMessages(messages);
      setDraft(content);

      setNotice(
        error instanceof Error
          ? error.message
          : "Something went wrong while contacting Pendo. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  }

  const hasMessages = messages.length > 0;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7 px-5 py-7 md:px-8 md:py-9">
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1.5 rounded-full px-3 py-1">
            <MessageCircle className="size-3" />
            TALK TO PENDO
          </Badge>
          <Badge variant="secondary">AI conversation</Badge>
        </div>

        <div className="max-w-3xl space-y-2">
          <h1 className="text-3xl font-medium tracking-tight md:text-4xl">
            A conversation that feels{" "}
            <span className="font-serif italic text-[#8273ad]">
              natural.
            </span>
          </h1>
          <p className="text-sm leading-7 text-muted-foreground md:text-base">
            Meet Pendo in a space designed for thoughtful, expressive
            conversation. Talk through text and hear Pendo&apos;s voice when
            you choose.
          </p>
        </div>
      </section>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <Card className="min-w-0 overflow-hidden rounded-2xl border-border/70 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-border/70 px-5 py-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eeeaf3] text-[#71618f]">
                <Sparkles className="size-5" />
              </div>
              <div className="min-w-0 space-y-0.5">
                <CardTitle className="text-sm">Pendo</CardTitle>
                <CardDescription className="text-xs">
                  Your AI personality · Created by WambuLabs
                </CardDescription>
              </div>
            </div>

            <Badge variant="outline" className="shrink-0 gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              AI ready
            </Badge>
          </CardHeader>

          <CardContent className="space-y-5 p-4 sm:p-6">
            <div className="flex min-h-[360px] flex-col gap-6 sm:min-h-[420px]">
              {!hasMessages && (
                <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-5 py-8 text-center">
                  <div className="relative grid size-28 place-items-center rounded-full bg-[#eeeaf3]">
                    <div className="absolute inset-2 rounded-full border border-[#cfc4df]" />
                    <div className="grid size-16 place-items-center rounded-full bg-[#292631] font-serif text-4xl text-[#f5f3ef] shadow-lg">
                      p
                    </div>
                    <span className="absolute right-2 top-3 size-3 rounded-full border-2 border-card bg-emerald-500" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xl font-medium tracking-tight">
                      Hello. I&apos;m Pendo.
                    </h2>
                    <p className="mx-auto max-w-sm text-sm leading-6 text-muted-foreground">
                      I&apos;m here for ideas, interesting conversations,
                      questions, laughter, and everything in between.
                      What would you like to talk about?
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-2">
                    {suggestions.map((suggestion) => (
                      <Button
                        key={suggestion}
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-auto whitespace-normal rounded-full px-3 py-2 text-xs"
                        onClick={() => setDraft(suggestion)}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {hasMessages && (
                <div
                  className="flex flex-col gap-4"
                  aria-live="polite"
                  aria-label="Conversation with Pendo"
                >
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={
                        message.role === "user"
                          ? "ml-auto max-w-[85%] space-y-1"
                          : "mr-auto max-w-[90%] space-y-1"
                      }
                    >
                      <div
                        className={
                          message.role === "user"
                            ? "rounded-2xl rounded-br-md bg-[#292631] px-4 py-3 text-sm leading-6 text-white"
                            : "rounded-2xl rounded-bl-md border border-border bg-muted/50 px-4 py-3 text-sm leading-6 text-foreground"
                        }
                      >
                        <div
                          className={`space-y-2 break-words [&_.katex-display]:my-4 [&_.katex-display]:overflow-x-auto ${message.role === "user" ? "text-white" : "text-foreground"} [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_h1]:mt-3 [&_h1]:text-lg [&_h1]:font-semibold [&_h2]:mt-3 [&_h2]:text-base [&_h2]:font-semibold [&_h3]:mt-2 [&_h3]:text-sm [&_h3]:font-semibold [&_p]:my-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-1 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border  [&_pre]:p-3 [&_pre]:text-xs [&_code]:rounded [&_code]:bg-background/70 [&_code]:px-1 [&_code]:py-0.5 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_code]:font-mono [&_blockquote]:my-2 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/40 [&_blockquote]:pl-3 [&_blockquote]:text-muted-foreground [&_table]:my-3 [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-border [&_th]:p-2 [&_th]:text-left [&_td]:border [&_td]:border-border [&_td]:p-2 [&_hr]:my-3 [&_hr]:border-border`}
                        >
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm, remarkMath]}
                            rehypePlugins={[rehypeKatex]}
                            components={{
                              pre: ({ children }) => (
                                <CodeBlock>{children}</CodeBlock>
                              ),
                              a: ({ ...props }) => (
                                <a
                                  {...props}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                />
                              ),
                            }}
                          >
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      </div>

                      <p
                        className={`text-[10px] text-muted-foreground ${
                          message.role === "user" ? "text-right" : "text-left"
                        }`}
                      >
                        {message.role === "user" ? "You" : "Pendo"} ·{" "}
                        {message.createdAt}
                      </p>

                      {message.role === "assistant" && (
                        <div className="flex items-center gap-0.5 pt-0.5">
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="size-8 p-0"
                            onClick={() => void copyResponse(message.content)}
                            aria-label="Copy Pendo's response"
                          >
                            <Copy className="size-4" />
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className={`size-8 p-0 ${
                              feedback[message.id] === "up"
                                ? "bg-accent text-accent-foreground"
                                : ""
                            }`}
                            onClick={() => rateResponse(message.id, "up")}
                            aria-label="Good response"
                            title="Good response"
                            aria-pressed={feedback[message.id] === "up"}
                          >
                            <ThumbsUp className="size-4" />
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className={`size-8 p-0 ${
                              feedback[message.id] === "down"
                                ? "bg-accent text-accent-foreground"
                                : ""
                            }`}
                            onClick={() => rateResponse(message.id, "down")}
                            aria-label="Bad response"
                            title="Bad response"
                            aria-pressed={feedback[message.id] === "down"}
                          >
                            <ThumbsDown className="size-4" />
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="size-8 p-0"
                            aria-label={isSpeaking ? "Stop reading aloud" : "Read response aloud"}
                            title={isSpeaking ? "Stop reading aloud" : "Read aloud"}
                            onClick={() =>
                              isSpeaking
                                ? stopSpeaking()
                                : speak(message.content)
                            }
                          >
                            {isSpeaking ? (
                              <VolumeX className="size-4" />
                            ) : (
                              <Volume2 className="size-4" />
                            )}
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="size-8 p-0"
                            onClick={() => void shareResponse(message.content)}
                            aria-label="Share Pendo response"
                            title="Share response"
                          >
                            <Share2 className="size-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}

                  {isSending && (
                    <div
                      className="mr-auto rounded-2xl rounded-bl-md border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground"
                      role="status"
                    >
                      Pendo is thinking...
                    </div>
                  )}
                </div>
              )}
            </div>

            {notice && (
              <div
                role="status"
                className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-xs leading-5 text-muted-foreground"
              >
                {notice}
              </div>
            )}

            <Separator />

            <form onSubmit={handleSubmit} className="space-y-3">
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Say something to Pendo..."
                aria-label="Message Pendo"
                rows={3}
                maxLength={4000}
                disabled={isSending}
                className="min-h-24 resize-y rounded-xl"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MessageCircle className="size-3.5" />
                  Private conversation request
                </div>

                <Button
                  type="submit"
                  disabled={!draft.trim() || isSending}
                  className="gap-2 rounded-full px-4"
                >
                  {isSending ? "Thinking..." : "Send message"}
                  <ArrowUp className="size-4" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <aside className="space-y-4">
          <Card className="rounded-2xl border-border/70 shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Conversation settings</CardTitle>
              <CardDescription>
                You control how Pendo responds.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-muted">
                  <Wifi className="size-4 text-emerald-600" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">Gemini AI</p>
                  <p className="text-xs text-muted-foreground">
                    Server-side conversation service
                  </p>
                </div>
                <Badge variant="outline">Ready</Badge>
              </div>

              <Separator />

              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-muted">
                  <Volume2 className="size-4 text-muted-foreground" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">Speech output</p>
                  <p className="text-xs text-muted-foreground">
                    Browser-native voice
                  </p>
                </div>
                <Badge variant="outline">
                  {speakResponses ? "Enabled" : "Off"}
                </Badge>
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-3">
                <input
                  type="checkbox"
                  checked={speakResponses}
                  onChange={(event) => {
                    const enabled = event.target.checked;
                    setSpeakResponses(enabled);

                    if (!enabled) {
                      stopSpeaking();
                    }
                  }}
                  className="mt-0.5 size-4 shrink-0 accent-[#8273ad]"
                />
                <span className="space-y-1">
                  <span className="block text-sm font-medium">
                    Speak Pendo&apos;s replies
                  </span>
                  <span className="block text-xs leading-5 text-muted-foreground">
                    Uses your browser&apos;s speech synthesis. Audio is
                    generated locally by the browser.
                  </span>
                </span>
              </label>

              <div className="space-y-2">
                <label htmlFor="pendo-voice" className="text-sm font-medium">
                  Voice
                </label>
                <select
                  id="pendo-voice"
                  value={selectedVoiceURI}
                  onChange={(event) => setSelectedVoiceURI(event.target.value)}
                  disabled={availableVoices.length === 0}
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                >
                  {availableVoices.length === 0 && (
                    <option value="">Default browser voice</option>
                  )}
                  {availableVoices.map((voice) => (
                    <option key={voice.voiceURI} value={voice.voiceURI}>
                      {voice.name} ({voice.lang}){voice.default ? " · Default" : ""}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-muted-foreground">
                  Voices depend on your browser and operating system.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2"
                  onClick={() =>
                    speak("Hello! I'm Pendo. It's lovely to meet you. How are you doing today?")
                  }
                >
                  Preview selected voice
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="pendo-speech-rate" className="text-sm font-medium">
                    Speaking speed
                  </label>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {speechRate.toFixed(2)}×
                  </span>
                </div>
                <input
                  id="pendo-speech-rate"
                  type="range"
                  min="0.75"
                  max="1.25"
                  step="0.05"
                  value={speechRate}
                  onChange={(event) => setSpeechRate(Number(event.target.value))}
                  className="w-full accent-[#8273ad]"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Slower</span>
                  <span>Faster</span>
                </div>
              </div>

              {isSpeaking && (
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2"
                  onClick={stopSpeaking}
                >
                  <VolumeX className="size-4" />
                  Stop speaking
                </Button>
              )}

              <Separator />

              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-muted">
                  <WifiOff className="size-4 text-muted-foreground" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">Microphone</p>
                  <p className="text-xs text-muted-foreground">
                    Not requested or activated
                  </p>
                </div>
                <Badge variant="outline">Off</Badge>
              </div>

              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-muted">
                  <ShieldCheck className="size-4 text-muted-foreground" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">Camera</p>
                  <p className="text-xs text-muted-foreground">
                    Not requested or activated
                  </p>
                </div>
                <Badge variant="outline">Off</Badge>
              </div>

              <p className="text-xs leading-5 text-muted-foreground">
                Your messages are sent to the configured Gemini API
                provider to generate responses. Browser speech output
                does not require microphone access.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border/70 shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Conversation principles</CardTitle>
              <CardDescription>
                What we&apos;re building toward.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-[#8273ad]" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Natural conversation</p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    Context-aware exchanges that build on what you say.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <AudioLines className="mt-0.5 size-4 shrink-0 text-[#8273ad]" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Voice presence</p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    Optional spoken responses with browser-native speech.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#8273ad]" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">User control</p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    Separate, explicit permissions for future audio
                    and visual features.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-[#8273ad]" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Room to grow</p>
                  <p className="text-xs leading-5 text-muted-foreground">
                    A foundation for richer live conversations.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground">
        <span>A WambuLabs creation.</span>
        <span>Powered by Gemini · Optional browser speech output</span>
      </footer>
    </div>
  );
}







