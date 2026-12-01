import { useState } from "react";
import type { FormEvent } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = question.trim();

    if (!text || busy) return;

    // Keep recent successful messages and add the new question.
    const conversation: Message[] = [
      ...messages.slice(-8),
      { role: "user", content: text },
    ];

    const payload = conversation.map(({ role, content }) => ({
      role,
      content: content.slice(0, 2000),
    }));

    while (
      payload.length > 1 &&
      payload.reduce((total, item) => total + item.content.length, 0) > 12000
    ) {
      payload.splice(0, 2);
    }

    setPending(text);
    setQuestion("");
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: payload,
        }),
        signal: AbortSignal.timeout(150000),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          typeof result?.error === "string"
            ? result.error
            : "The chat server is unavailable."
        );
      }

      if (typeof result?.reply !== "string" || !result.reply.trim()) {
        throw new Error(
          "The assistant returned an invalid response. Please try again."
        );
      }

      setMessages([
        ...conversation,
        { role: "assistant", content: result.reply },
      ]);
    } catch (caught) {
      setError(
        caught instanceof Error && caught.name === "TimeoutError"
          ? "The response took too long. Try sending your question again."
          : caught instanceof Error
            ? caught.message
            : "Could not connect to the assistant."
      );

      // Restore the question so you can try sending it again.
      setQuestion(text);
    } finally {
      setPending("");
      setBusy(false);
    }
  }

  return (
    <section
      id="chat"
      className="rounded-3xl border border-blue-200 bg-white p-6 sm:p-8"
    >
      <h2 className="text-3xl font-bold tracking-tight">
        Ask our pod
      </h2>

      <p className="mt-3 text-slate-600">
        Ask about our mission, developers, or GitHub profiles.
      </p>

      <div
        role="log"
        aria-live="polite"
        aria-label="Chat conversation"
        className="my-6 max-h-80 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-4"
      >
        {!messages.length && !pending && (
          <p className="text-slate-600">
            Try: “What is your pod’s mission?”
          </p>
        )}

        {messages.map((message, index) => (
          <p
            key={index}
            className={`whitespace-pre-wrap wrap-break-word rounded-xl p-3 ${
              message.role === "user"
                ? "bg-blue-100"
                : "border border-slate-200 bg-white"
            }`}
          >
            <strong>
              {message.role === "user" ? "You" : "Assistant"}:{" "}
            </strong>
            {message.content}
          </p>
        ))}

        {pending && (
          <p className="wrap-break-word rounded-xl bg-blue-100 p-3">
            <strong>You: </strong>
            {pending}
          </p>
        )}

        {busy && (
          <p role="status" className="text-sm text-slate-600">
            Thinking…
          </p>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className="mb-4 rounded-lg bg-red-50 p-3 text-red-800"
        >
          {error}
        </p>
      )}

      <form onSubmit={send}>
        <label
          htmlFor="question"
          className="mb-2 block font-medium"
        >
          Your question
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            maxLength={1000}
            disabled={busy}
            placeholder="What would you like to know?"
            className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 disabled:bg-slate-100"
          />

          <button
            type="submit"
            disabled={busy || !question.trim()}
            className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {busy ? "Sending…" : "Send"}
          </button>
        </div>
      </form>

      <button
        type="button"
        disabled={busy || !messages.length}
        onClick={() => {
          setMessages([]);
          setError("");
        }}
        className="mt-4 text-sm font-medium text-blue-700 underline disabled:cursor-not-allowed disabled:text-slate-400"
      >
        Clear conversation
      </button>
    </section>
  );
}