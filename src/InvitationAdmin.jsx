import React, { useState } from "react";
import { editions, inviteUrl } from "./invitations";
import "./invitation-admin.css";

const endpoint = "/api/admin/invitations";
const blank = { name: "", kind: "friend", side: "both" };
const linkFor = row => inviteUrl(row, window.location.origin);

export default function InvitationAdmin() {
  const [token, setToken] = useState("");
  const [rows, setRows] = useState(null);
  const [draft, setDraft] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(endpoint, {
        method: rows === null ? "GET" : draft.id ? "PUT" : "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: rows === null ? undefined : JSON.stringify(draft),
      });
      if (!response.headers.get("content-type")?.includes("application/json"))
        throw new Error("API quản trị chưa sẵn sàng.");
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Chưa lưu được. Vui lòng thử lại.");
      if (rows === null) setRows(data);
      else {
        setRows(draft.id ? rows.map(row => row.id === data.id ? data : row) : [data, ...rows]);
        setDraft(blank);
        setMessage("Đã lưu thiệp cho " + data.name + ".");
      }
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  return <main className="invite-admin">
    <h1>Quản lý thiệp mời</h1>
    <form onSubmit={submit}><fieldset disabled={busy}>
      {rows === null ? <label>Khóa quản trị<input type="password" required value={token} onChange={e => setToken(e.target.value)} /></label>
        : <>
          <label>Phiên bản thiệp<select value={draft.side} onChange={e => setDraft({ ...draft, side: e.target.value })}>
            {Object.entries(editions).map(([key, edition]) => (
              <option key={key} value={key}>{edition.label}</option>
            ))}
          </select></label>
          <label>Loại người nhận<select value={draft.kind} onChange={e => setDraft({ ...draft, kind: e.target.value })}>
            <option value="friend">Cá nhân</option><option value="group">Nhóm, công ty, tổ chức</option>
          </select></label>
          <label>Tên ghi trên thiệp<input required maxLength={180} value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></label>
          {draft.name.trim() && <p>Trân trọng kính mời {draft.name.trim()}</p>}
        </>}
      <button>{rows === null ? "Đăng nhập" : draft.id ? "Lưu thay đổi" : "Tạo link mời"}</button>
      {draft.id && <button type="button" onClick={() => setDraft(blank)}>Hủy sửa</button>}
    </fieldset></form>
    <p role="status">{message}</p>
    {rows !== null && <section><h2>Thiệp đã lưu ({rows.length})</h2>
      <ul>{rows.map(row => <li key={row.id}>
        <strong>{row.name}</strong>
        <span>{editions[row.side].label} · {row.kind === "friend" ? "Cá nhân" : "Tập thể"}</span>
        <a href={linkFor(row)}>Mở thiệp</a>
        <button disabled={busy} onClick={async () => {
          try { await navigator.clipboard.writeText(linkFor(row)); setMessage("Đã sao chép link của " + row.name + "."); }
          catch { setMessage("Bạn có thể sao chép địa chỉ từ liên kết Mở thiệp."); }
        }}>Sao chép link</button>
        <button disabled={busy} onClick={() => { setDraft(row); setMessage(""); window.scrollTo(0, 0); }}>Sửa</button>
      </li>)}</ul>
      <button disabled={busy} onClick={() => { setRows(null); setToken(""); setDraft(blank); setMessage(""); }}>Đăng xuất</button>
    </section>}
  </main>;
}
