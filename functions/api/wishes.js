const reply = (body, status = 200) => Response.json(body, {
  status,
  headers: { "Cache-Control": "no-store" },
});

export async function onRequestGet({ env }) {
  const { results } = await env.DB.prepare(
    "SELECT id, name, message, created_at FROM wishes ORDER BY id DESC"
  ).all();
  return reply(results);
}

export async function onRequestPost({ request, env }) {
  if (!request.headers.get("Content-Type")?.startsWith("application/json")) {
    return reply({ error: "Cần gửi dữ liệu JSON." }, 415);
  }
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!name || name.length > 100 || !message || message.length > 500) {
    return reply({ error: "Vui lòng nhập tên (tối đa 100 ký tự) và lời chúc (tối đa 500 ký tự)." }, 400);
  }
  const wish = await env.DB.prepare(
    "INSERT INTO wishes (name, message, created_at) VALUES (?, ?, ?) RETURNING id, name, message, created_at"
  ).bind(name, message, new Date().toISOString()).first();
  return reply(wish, 201);
}
