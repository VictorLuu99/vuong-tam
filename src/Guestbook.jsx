import React, { useEffect, useState } from "react";
import { Heart, Send } from "lucide-react";
import "./guestbook.css";

const dateFormat = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh",
});

export default function Guestbook() {
  const [wishes, setWishes] = useState([]);
  const [loadState, setLoadState] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoadState("loading");
      try {
        const response = await fetch("/api/wishes", { signal: controller.signal });
        if (!response.ok) throw new Error();
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error();
        setWishes(rows);
        setLoadState("ready");
      } catch {
        if (!controller.signal.aborted) setLoadState("error");
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    if (!name || !message.trim()) {
      setFeedback("Bạn điền tên và lời chúc nhé.");
      return;
    }
    setSending(true);
    setFeedback("");
    try {
      const response = await fetch("/api/wishes", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      if (!response.ok) throw new Error();
      const wish = await response.json();
      setWishes(current => [wish, ...current.filter(row => row.id !== wish.id)]);
      form.reset();
      setMessage("");
      setFeedback("Cảm ơn bạn! Lời chúc của bạn đã có trong sổ.");
    } catch {
      setFeedback("Chưa gửi được lời chúc. Bạn thử lại nhé.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="rsvp" className="guestbook section-pad" aria-label="Sổ lời chúc">
      <form className="wish-form" onSubmit={submit}>
        <h2>Gửi lời chúc</h2>
        <label htmlFor="wish-name">Tên của bạn</label>
        <input id="wish-name" name="name" autoComplete="name" required maxLength={100} placeholder="Ví dụ: Minh - bạn đại học" />
        <label htmlFor="wish-message">Lời chúc</label>
        <textarea id="wish-message" required maxLength={500} value={message} onChange={e => setMessage(e.target.value)} placeholder="Chúc hai bạn trăm năm hạnh phúc…" />
        <small>{message.length}/500</small>
        <button disabled={sending || loadState === "loading"}><Send size={18} /> {sending ? "Đang gửi…" : "Gửi lời chúc"}</button>
        <p role="status">{feedback}</p>
      </form>
      <div className="wish-wall">
        <header><h2>Lời chúc</h2>{loadState === "ready" && <span><Heart size={16} fill="currentColor" /> {wishes.length} lời chúc</span>}</header>
        {loadState === "loading" && <p>Đang tải lời chúc…</p>}
        {loadState === "error" && <p>Chưa tải được sổ lời chúc. <button onClick={() => setAttempt(value => value + 1)}>Thử lại</button></p>}
        {loadState === "ready" && !wishes.length && <p>Hãy gửi lời chúc đầu tiên cho chúng mình nhé!</p>}
        <div className="wish-list">
          {wishes.map(wish => <article key={wish.id}>
            <blockquote>{wish.message}</blockquote>
            <div className="wish-author"><b aria-hidden="true">{Array.from(wish.name)[0].toLocaleUpperCase("vi")}</b>
              <div><strong>{wish.name}</strong><time dateTime={wish.created_at}>{dateFormat.format(new Date(wish.created_at))}</time></div>
            </div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
