// Bảng việc của Hero — API trên Netlify (dữ liệu nằm trong Netlify Blobs, không nằm trong code).
// Biến môi trường (Netlify > Site configuration > Environment variables):
//   BV_PASSWORD  mật khẩu Hero dùng để mở trang
//   BV_TOKEN     chìa khoá riêng của Mac mini để đẩy dữ liệu / lấy phản hồi (để trong ~/.secrets/netlify/bang-viec.json)
//
// 12/11: sửa lỗi tick tự mất. Trước đây mọi tick nằm chung 1 khoá "phan-hoi" (đọc–sửa–ghi) với chế độ
// đọc "eventual" → tick nhanh nhiều việc thì tick sau ghi đè tick trước, và lần tải lại có thể đọc bản cũ.
// Nay: đọc "strong", mỗi tick 1 khoá riêng `tick/<dự án>/<mã>`; Mac ghi xong thì chuyển sang `ghi/...`
// (giữ 1 giờ để trang hiện "đã ghi vào sổ" rồi tự ẩn).
import { getStore } from "@netlify/blobs";

const GIU_DA_GHI_MS = 60 * 60 * 1000; // việc đã ghi vào sổ: hiện thêm 1 giờ rồi ẩn

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const isHero = (req) => !!process.env.BV_PASSWORD && req.headers.get("x-bv-password") === process.env.BV_PASSWORD;
const isMac = (req) => !!process.env.BV_TOKEN && req.headers.get("authorization") === `Bearer ${process.env.BV_TOKEN}`;
const k = (prefix, t) => `${prefix}/${encodeURIComponent(t.du_an)}/${encodeURIComponent(t.id)}`;

async function readPrefix(store, prefix) {
  const { blobs } = await store.list({ prefix: prefix + "/" });
  const out = await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })));
  return out.filter(Boolean);
}

// chuyển hàng chờ kiểu cũ (1 khoá "phan-hoi") sang khoá riêng, chạy 1 lần
async function migrate(store) {
  const old = await store.get("phan-hoi", { type: "json" });
  if (!Array.isArray(old) || !old.length) return;
  for (const t of old) await store.setJSON(k("tick", t), t);
  await store.delete("phan-hoi");
}

async function pending(store) {
  await migrate(store);
  return (await readPrefix(store, "tick")).sort((a, b) => String(a.at).localeCompare(String(b.at)));
}

async function recent(store) {
  const now = Date.now();
  const list = await readPrefix(store, "ghi");
  const keep = [];
  for (const t of list) {
    if (now - Date.parse(t.ghi_at || 0) > GIU_DA_GHI_MS) await store.delete(k("ghi", t));
    else keep.push(t);
  }
  return keep.sort((a, b) => String(b.ghi_at).localeCompare(String(a.ghi_at)));
}

export default async (req) => {
  const store = getStore({ name: "bang-viec", consistency: "strong" });
  const path = new URL(req.url).pathname.replace(/^\/api\/?/, "");

  // Hero xem bảng
  if (path === "data" && req.method === "GET") {
    if (!isHero(req)) return json({ error: "sai mật khẩu" }, 401);
    const data = (await store.get("data", { type: "json" })) || { generated: null, items: [] };
    return json({ ...data, pending: await pending(store), da_ghi: await recent(store) });
  }
  // Mac đẩy bảng mới
  if (path === "data" && req.method === "PUT") {
    if (!isMac(req)) return json({ error: "không có quyền" }, 401);
    await store.setJSON("data", await req.json());
    return json({ ok: true });
  }
  // Hero tick / bỏ tick / ghi chú trên trang
  if (path === "tick" && req.method === "POST") {
    if (!isHero(req)) return json({ error: "sai mật khẩu" }, 401);
    const b = await req.json();
    if (!b.du_an || !b.id || !["xong", "bo-tick"].includes(b.hanh_dong)) return json({ error: "thiếu dữ liệu" }, 400);
    if (b.hanh_dong === "xong") {
      await store.setJSON(k("tick", b), {
        du_an: b.du_an, id: b.id, ghi_chu: String(b.ghi_chu || "").slice(0, 300),
        viec: String(b.viec || "").slice(0, 300), ten_du_an: String(b.ten_du_an || "").slice(0, 60),
        at: new Date().toISOString(),
      });
    } else {
      await store.delete(k("tick", b));
    }
    return json({ ok: true, pending: await pending(store), da_ghi: await recent(store) });
  }
  // Mac lấy phản hồi của Hero
  if (path === "phan-hoi" && req.method === "GET") {
    if (!isMac(req)) return json({ error: "không có quyền" }, 401);
    return json(await pending(store));
  }
  // Mac báo đã ghi vào STATUS.md -> xoá khỏi hàng chờ, giữ 1 giờ ở mục "đã ghi"
  if (path === "phan-hoi" && req.method === "POST") {
    if (!isMac(req)) return json({ error: "không có quyền" }, 401);
    const { done = [] } = await req.json();
    const ghi_at = new Date().toISOString();
    for (const t of done) {
      const cur = (await store.get(k("tick", t), { type: "json" })) || t;
      // Hero tick lại / sửa ghi chú SAU khi Mac đọc → giữ trong hàng chờ cho lần sau
      if (t.at && cur.at && cur.at > t.at) continue;
      await store.setJSON(k("ghi", t), { ...cur, ghi_at });
      await store.delete(k("tick", t));
    }
    return json({ ok: true });
  }
  return json({ error: "không tìm thấy" }, 404);
};

export const config = { path: "/api/*" };
