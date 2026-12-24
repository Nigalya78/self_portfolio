"use client";

import { useMemo, useState } from "react";
import { parseOrder } from "@/lib/parse-order";

const samples = [
  { label: "English", text: "Hi, I need 2 packs of ragi laddu and 1 idli podi. Please deliver to RS Puram tomorrow" },
  { label: "Tamil in English letters", text: "Anna, rendu ragi laddu, oru murukku venum, Gandhipuram ku naalaiku" },
  { label: "With weights", text: "250g masala peanuts, 3 garlic podi + 1 dry fruit laddu by Friday" },
];

export default function ChatToOrder() {
  const [message, setMessage] = useState(samples[0].text);
  const order = useMemo(() => parseOrder(message), [message]);

  return (
    <section className="demo" aria-labelledby="demo-title">
      <h2 id="demo-title">Try it: chat to order</h2>
      <div className="demo-samples" role="group" aria-label="Sample messages">
        {samples.map((s) => (
          <button key={s.label} type="button" aria-pressed={message === s.text} onClick={() => setMessage(s.text)}>
            {s.label}
          </button>
        ))}
      </div>

      <label htmlFor="message">Customer message</label>
      <textarea id="message" rows={3} maxLength={240} value={message} onChange={(e) => setMessage(e.target.value)} />

      <div className="slip" aria-live="polite">
        <p className="slip-title">Order</p>
        {order.lines.length ? (
          <ul>
            {order.lines.map((l) => (
              <li key={l.item + (l.size ?? "")}>
                <span>{l.item}{l.size ? `, ${l.size}` : ""}</span>
                <span className="qty">× {l.quantity}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="slip-empty">No items found. Try “2 ragi laddu and 1 murukku”.</p>
        )}
        <dl>
          <div><dt>Deliver to</dt><dd>{order.deliverTo ?? "Not given"}</dd></div>
          <div><dt>When</dt><dd>{order.when ?? "Not given"}</dd></div>
        </dl>
      </div>
      <p className="demo-note">
        A simple rule-based demo that runs in your browser. The converter I built during my internship used an LLM.
      </p>
    </section>
  );
}
