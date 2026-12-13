// Client review links for WannCuts: wann.ca/review/<id>
//
// Storage: one R2 bucket bound as REVIEW_BUCKET.
//   reviews/<id>/meta.json      title, versions, approvals
//   reviews/<id>/v<n>.mp4       the video of each version
//   reviews/<id>/comments.json  client comments (with the version and the time in the video)
// WannCuts authenticates with the secret WANNCUTS_KEY (Authorization: Bearer <key>).
//
// Public (anyone with the link):  GET  /api/review/<id>
//                                  GET  /api/review/<id>/video/<n>
//                                  POST /api/review/<id>/comments   {v, t, text, name}
//                                  POST /api/review/<id>/approve    {v, name}
// WannCuts only:                   PUT  /api/review/<id>/video/<n>   (mp4 body, ?title=...)
//                                  PUT  /api/review/<id>/meta        {title}
//                                  POST /api/review/<id>/resolve     {cid, done}
//                                  DELETE /api/review/<id>

const ID = /^[A-Za-z0-9_-]{6,40}$/;
const MAX_COMMENTS = 400;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

function authed(request, env) {
  const want = env.WANNCUTS_KEY || "";
  const got = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!want || want.length < 16 || got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ got.charCodeAt(i);
  return diff === 0;
}

async function readJSON(env, key, fallback) {
  const obj = await env.REVIEW_BUCKET.get(key);
  if (!obj) return fallback;
  try { return await obj.json(); } catch { return fallback; }
}
const writeJSON = (env, key, data) =>
  env.REVIEW_BUCKET.put(key, JSON.stringify(data), { httpMetadata: { contentType: "application/json" } });

const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, n);

export async function onRequest({ request, env, params }) {
  if (!env.REVIEW_BUCKET) return json({ error: "Review storage is not set up yet." }, 503);
  const parts = Array.isArray(params.path) ? params.path : [params.path].filter(Boolean);
  const [id, what, arg] = parts;
  if (!id || !ID.test(id)) return json({ error: "Not found" }, 404);
  const base = `reviews/${id}/`;
  const method = request.method;

  // ---------- video (GET for the client, PUT from WannCuts)
  if (what === "video" && /^\d{1,4}$/.test(arg || "")) {
    const key = `${base}v${arg}.mp4`;
    if (method === "PUT") {
      if (!authed(request, env)) return json({ error: "Wrong key" }, 401);
      if (!request.body) return json({ error: "No video" }, 400);
      await env.REVIEW_BUCKET.put(key, request.body, { httpMetadata: { contentType: "video/mp4" } });
      const url = new URL(request.url);
      const meta = await readJSON(env, base + "meta.json", { title: "", versions: [], approvals: [] });
      const title = clean(url.searchParams.get("title"), 120);
      if (title) meta.title = title;
      if (!meta.created) meta.created = Date.now();
      const n = Number(arg);
      meta.versions = (meta.versions || []).filter(v => v.n !== n);
      meta.versions.push({ n, label: clean(url.searchParams.get("label"), 60) || `Version ${n}`,
                           duration: Number(url.searchParams.get("duration")) || 0, at: Date.now() });
      meta.versions.sort((a, b) => a.n - b.n);
      await writeJSON(env, base + "meta.json", meta);
      return json({ ok: true, versions: meta.versions });
    }
    if (method !== "GET" && method !== "HEAD") return json({ error: "Method not allowed" }, 405);
    const obj = await env.REVIEW_BUCKET.get(key, { range: request.headers, onlyIf: request.headers });
    if (!obj) return new Response("Not found", { status: 404 });
    const h = new Headers();
    obj.writeHttpMetadata(h);
    h.set("etag", obj.httpEtag);
    h.set("accept-ranges", "bytes");
    h.set("cache-control", "private, max-age=3600");
    if (!("body" in obj) || !obj.body) return new Response(null, { status: 304, headers: h });
    let status = 200;
    if (obj.range && "offset" in obj.range) {
      const start = obj.range.offset || 0;
      const len = obj.range.length ?? obj.size - start;
      h.set("content-range", `bytes ${start}-${start + len - 1}/${obj.size}`);
      h.set("content-length", String(len));
      status = 206;
    } else {
      h.set("content-length", String(obj.size));
    }
    return new Response(method === "HEAD" ? null : obj.body, { status, headers: h });
  }

  // ---------- everything about the review
  if (!what && method === "GET") {
    const meta = await readJSON(env, base + "meta.json", null);
    if (!meta) return json({ error: "Not found" }, 404);
    const comments = await readJSON(env, base + "comments.json", []);
    return json({ ...meta, comments });
  }
  if (!what && method === "DELETE") {
    if (!authed(request, env)) return json({ error: "Wrong key" }, 401);
    const list = await env.REVIEW_BUCKET.list({ prefix: base });
    await Promise.all(list.objects.map(o => env.REVIEW_BUCKET.delete(o.key)));
    return json({ ok: true });
  }
  if (what === "meta" && method === "PUT") {
    if (!authed(request, env)) return json({ error: "Wrong key" }, 401);
    const body = await request.json().catch(() => ({}));
    const meta = await readJSON(env, base + "meta.json", { title: "", versions: [], approvals: [], created: Date.now() });
    if (body.title) meta.title = clean(body.title, 120);
    await writeJSON(env, base + "meta.json", meta);
    return json({ ok: true });
  }
  if (what === "comments" && method === "POST") {
    const meta = await readJSON(env, base + "meta.json", null);
    if (!meta) return json({ error: "Not found" }, 404);
    const body = await request.json().catch(() => ({}));
    const text = clean(body.text, 1000);
    if (!text) return json({ error: "Empty comment" }, 400);
    const comments = await readJSON(env, base + "comments.json", []);
    if (comments.length >= MAX_COMMENTS) return json({ error: "Too many comments" }, 429);
    const c = { id: crypto.randomUUID().slice(0, 8), v: Number(body.v) || 0,
                t: Math.max(0, Math.min(36000, Number(body.t) || 0)), text,
                name: clean(body.name, 40), at: Date.now(), done: false };
    comments.push(c);
    await writeJSON(env, base + "comments.json", comments);
    return json({ ok: true, comment: c });
  }
  if (what === "resolve" && method === "POST") {
    if (!authed(request, env)) return json({ error: "Wrong key" }, 401);
    const body = await request.json().catch(() => ({}));
    const comments = await readJSON(env, base + "comments.json", []);
    for (const c of comments) if (c.id === body.cid) c.done = !!body.done;
    await writeJSON(env, base + "comments.json", comments);
    return json({ ok: true });
  }
  if (what === "approve" && method === "POST") {
    const meta = await readJSON(env, base + "meta.json", null);
    if (!meta) return json({ error: "Not found" }, 404);
    const body = await request.json().catch(() => ({}));
    const v = Number(body.v) || 0;
    if (!(meta.versions || []).some(x => x.n === v)) return json({ error: "Unknown version" }, 400);
    meta.approvals = (meta.approvals || []).filter(a => a.v !== v);
    meta.approvals.push({ v, name: clean(body.name, 40), at: Date.now() });
    await writeJSON(env, base + "meta.json", meta);
    return json({ ok: true });
  }
  return json({ error: "Not found" }, 404);
}
