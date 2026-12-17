"use client";
import {
  useRef,
  useState,
  useSyncExternalStore,
  type SubmitEvent,
} from "react";
import { Icon } from "./Shared";
const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";
const enabled = /^https:\/\/formspree\.io\/f\/[a-z0-9_-]+$/i.test(endpoint);
const subscribe = () => () => {};
export default function ContactForm() {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [status, setStatus] = useState<"error" | "success" | "idle">("idle");
  const [length, setLength] = useState(0);
  const busy = useRef(false);
  const [pending, setPending] = useState(false);
  const [feedback, report] = useState(
    enabled
      ? ""
      : "Preview only. For now, message me on Upwork, Fiverr or LinkedIn.",
  );
  async function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    for (const name of ["name", "message"]) {
      const field = form.elements.namedItem(name) as
        | HTMLInputElement
        | HTMLTextAreaElement;
      if (!field.value.trim()) {
        field.setCustomValidity("Please enter more than spaces.");
        field.reportValidity();
        return;
      }
    }
    if (!enabled) {
      report(
        `Draft only · Nothing sent.\n${data.get("topic")}\n${data.get("message")}\n— ${data.get("name")}`,
      );
      return;
    }
    busy.current = true;
    setPending(true);
    setStatus("idle");
    report("Sending…");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw Error();
      setStatus("success");
      report("Thanks, your message was sent.");
      form.reset();
      setLength(0);
    } catch {
      setStatus("error");
      report(
        "Delivery could not be confirmed. Please retry or reach out via my profiles.",
      );
    } finally {
      busy.current = false;
      setPending(false);
    }
  }
  return (
    <form
      className="panel"
      method="post"
      id="inquiry"
      aria-busy={pending}
      onSubmit={submit}
      onInput={(e) => {
        if (status !== "idle") {
          setStatus("idle");
          report("");
        }
        const field = e.target;
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement
        )
          field.setCustomValidity("");
      }}
    >
      <div className="form-heading">
        <span>
          <Icon name="mail" />
        </span>
        <h3>Get in touch</h3>
      </div>
      <div className="identity">
        <label className="field">
          Your name
          <input
            name="name"
            readOnly={pending}
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Full name"
          />
        </label>
        <label className="field">
          Work email
          <input
            type="email"
            name="email"
            readOnly={pending}
            required
            autoComplete="email"
            placeholder="Work email address"
          />
        </label>
      </div>
      <label className="field">
        What’s this about?
        <select name="topic" disabled={pending}>
          <option>Remote opportunity</option>
          <option>AI automation project</option>
          <option>Full-stack project</option>
          <option>Other enquiry</option>
        </select>
      </label>
      <label className="field">
        <span className="row spread">
          Message <small aria-hidden="true">{length} / 4000</small>
        </span>
        <textarea
          onChange={(e) => setLength(e.currentTarget.value.length)}
          name="message"
          readOnly={pending}
          rows={5}
          placeholder="Tell me about the role, team or project and your timeline…"
          required
          maxLength={4000}
        ></textarea>
      </label>
      <input name="_gotcha" hidden tabIndex={-1} autoComplete="off" />

      <button
        className="btn primary"
        type="submit"
        disabled={!hydrated || pending}
        id="send"
      >
        {enabled ? (
          <>
            {pending ? "Sending…" : "Send message"} <Icon name="arrow" />
          </>
        ) : (
          "Preview message"
        )}
      </button>
      <p id="feedback" data-status={status} role="status">
        {feedback}
      </p>
    </form>
  );
}
