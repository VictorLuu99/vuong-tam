const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function onRequest({ request, env }) {
  if (!env.ADMIN_TOKEN) return reply({ error: "Chưa cấu hình khóa quản trị." }, 503);
  const authorization = request.headers.get("Authorization") || "";
  const encoder = new TextEncoder();
  const [actual, expected] = await Promise.all(
    [authorization, "Bearer " + env.ADMIN_TOKEN].map(value =>
      crypto.subtle.digest("SHA-256", encoder.encode(value)))
  );
  if (!crypto.subtle.timingSafeEqual(actual, expected))
    return reply({ error: "Khóa quản trị không đúng." }, 401);

  if (request.method === "GET") {
    const { results } = await env.DB.prepare("SELECT id, kind, name, side FROM invitations ORDER BY rowid DESC").all();
    return reply(results);
  }
  if (!["POST", "PUT"].includes(request.method)) return reply({ error: "Phương thức không hợp lệ." }, 405);
  const data = await request.json().catch(() => null);
  const name = typeof data?.name === "string" ? data.name.trim() : "";
  if (!name || name.length > 180 || !["friend", "group"].includes(data.kind))
    return reply({ error: "Vui lòng kiểm tra tên và loại người nhận." }, 400);

  const { kind, side } = data;
  if (side !== undefined && !["both", "groom", "bride"].includes(side))
    return reply({ error: "Vui lòng chọn phiên bản thiệp." }, 400);
  if (request.method === "PUT") {
    if (typeof data.id !== "string") return reply({ error: "Thiếu mã người nhận." }, 400);
    const result = await env.DB.prepare("UPDATE invitations SET name=?, kind=?, side=COALESCE(?, side) WHERE id=? RETURNING id, name, kind, side")
      .bind(name, kind, side ?? null, data.id).first();
    if (!result) return reply({ error: "Không tìm thấy người nhận." }, 404);
    return reply(result);
  }
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO invitations (id, name, kind, side) VALUES (?, ?, ?, ?)")
    .bind(id, name, kind, side ?? "both").run();
  return reply({ id, name, kind, side: side ?? "both" }, 201);
}
