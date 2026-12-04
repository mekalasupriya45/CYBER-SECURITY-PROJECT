import { FormEvent, useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowUp, RotateCcw } from 'lucide-react';
import { QUICK_ADVISOR_PROMPTS } from '../data/marwadiCampus';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

interface ChatbotWorkspaceProps {
  pendingPrompt: string | null;
  pendingTopic: string | null;
  onConsumePendingPrompt: () => void;
  onOpenCloudSetup: () => void;
}

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function ChatbotWorkspace({
  pendingPrompt,
  pendingTopic,
  onConsumePendingPrompt,
  onOpenCloudSetup,
}: ChatbotWorkspaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);
  const lastConsumedRef = useRef<string | null>(null);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  async function submitPrompt(promptText: string, topicOverride?: string | null) {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;

    const topicToUse = topicOverride !== undefined ? topicOverride : activeTopic;
    if (topicOverride !== undefined) {
      setActiveTopic(topicOverride);
    }

    const userTurn: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: formatTime(),
    };

    const nextHistory = [...messages, userTurn];
    setMessages(nextHistory);
    setInput('');
    setErrorMessage(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicToUse ?? undefined,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const payload = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok || !payload.reply) {
        throw new Error(
          payload.error || `Server returned status ${response.status}.`
        );
      }

      const assistantTurn: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: payload.reply,
        timestamp: formatTime(),
      };
      setMessages((prev) => [...prev, assistantTurn]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to connect to the campus advisor service.';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (pendingPrompt && pendingPrompt !== lastConsumedRef.current && !isLoading) {
      lastConsumedRef.current = pendingPrompt;
      void submitPrompt(pendingPrompt, pendingTopic);
      onConsumePendingPrompt();
    }
  }, [pendingPrompt, pendingTopic, isLoading]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitPrompt(input);
  };

  const handleReset = () => {
    setMessages([]);
    setActiveTopic(null);
    setErrorMessage(null);
    lastConsumedRef.current = null;
  };

  return (
    <section
      aria-labelledby="advisor-heading"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Marwadi University, Rajkot · Server-Side Gemini AI
          </p>
          <h1
            id="advisor-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            AI Campus Advisor
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Ask live questions about admissions, engineering & management programs,
            campus hostels, Rajkot transport routes, and student life.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              New Session
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
            <div className="text-xs text-slate-500">
              <span className="font-semibold text-slate-800">Live Session</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{activeTopic ? activeTopic : 'General Campus Guidance'}</span>
            </div>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              {messages.length} {messages.length === 1 ? 'message' : 'messages'}
            </span>
          </div>

          <div className="min-h-[380px] max-h-[540px] flex-1 overflow-y-auto px-5 py-6">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col justify-center py-8">
                <h2 className="text-base font-semibold text-slate-900">
                  Start a conversation with the Marwadi University Advisor
                </h2>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-600">
                  Responses are generated live by Gemini on the backend server. Select a
                  starter prompt below or type your own question.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {QUICK_ADVISOR_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void submitPrompt(prompt, null)}
                      disabled={isLoading}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-left text-xs leading-relaxed font-medium text-slate-700 transition-colors hover:border-sky-800 hover:bg-white hover:text-slate-900 disabled:opacity-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div className="mb-1 flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">
                          {isUser ? 'You' : 'MU Campus Advisor'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{msg.timestamp}</span>
                      </div>
                      <div
                        className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                          isUser
                            ? 'bg-sky-900 text-white'
                            : 'border border-slate-200 bg-slate-50 text-slate-800'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex flex-col items-start">
                    <div className="mb-1 text-xs font-medium text-slate-700">
                      MU Campus Advisor
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                      Generating response...
                    </div>
                  </div>
                )}
                <div ref={scrollAnchorRef} />
              </div>
            )}
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mx-5 mb-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              <div>
                <p className="font-semibold">Unable to complete Gemini request</p>
                <p className="mt-0.5 text-red-700">{errorMessage}</p>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 p-4"
          >
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <label htmlFor="chat-prompt-input" className="sr-only">
                  Ask a question about Marwadi University, Rajkot
                </label>
                <textarea
                  id="chat-prompt-input"
                  rows={2}
                  maxLength={4000}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      void submitPrompt(input);
                    }
                  }}
                  placeholder="Ask about B.Tech eligibility, hostel life, bus routes, or scholarships..."
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-800 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-sky-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-sky-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <span>Send</span>
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
              <span>Press Enter to send · Shift+Enter for new line</span>
              <span className="font-mono tabular-nums">{input.length}/4000</span>
            </div>
          </form>
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Session Persistence Notice
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Conversations stay active in your current browser session. Saving chat
              history across devices and accessing personal student records requires
              enabling Firebase Authentication and Cloud Firestore.
            </p>
            <button
              type="button"
              onClick={onOpenCloudSetup}
              className="mt-4 inline-flex items-center text-xs font-semibold text-sky-900 hover:underline"
            >
              View Cloud & Auth Readiness →
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Official Campus Desk
            </h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div className="border-b border-slate-100 pb-2.5">
                <dt className="text-xs text-slate-500">Campus Address</dt>
                <dd className="mt-0.5 font-medium text-slate-800">
                  Rajkot–Morbi Highway, Gauridad, Rajkot, Gujarat 360003
                </dd>
              </div>
              <div className="border-b border-slate-100 pb-2.5">
                <dt className="text-xs text-slate-500">Accreditation</dt>
                <dd className="mt-0.5 font-medium text-slate-800">
                  NAAC A+ Accredited University
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Scope of AI Guidance</dt>
                <dd className="mt-0.5 text-slate-600">
                  Program info, campus facilities, admissions workflow, and academic schools.
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
}
