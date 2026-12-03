// KA Frame — same-origin Open Graph fetcher for picknest.xyz/kaframe
// GET /api/og?url=<article-url> -> { ok, title, description, image, date }
// Runs server-side on Vercel, so no CORS or third-party proxy limits.
function decodeEntities(s) {
  if (!s) return "";
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();
}
function meta(html, names) {
  for (const name of names) {
    const patterns = [
      new RegExp('<meta[^>]+(?:property|name)=["\']' + name + '["\'][^>]*content=["\']([^"\']*)["\']', "i"),
      new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']' + name + '["\']', "i")
    ];
    for (const re of patterns) {
      const m = html.match(re);
      if (m && m[1]) return decodeEntities(m[1]);
    }
  }
  return "";
}
module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
  const target = (req.query && req.query.url) || "";
  if (!/^https?:\/\//i.test(target)) { res.status(400).json({ ok: false, error: "bad url" }); return; }
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 12000);
    const r = await fetch(target, {
      redirect: "follow",
      signal: ctrl.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (Linux; Android 13; RMX5101) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36",
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "bn,en;q=0.8"
      }
    });
    clearTimeout(t);
    if (!r.ok) { res.status(200).json({ ok: false, error: "http " + r.status }); return; }
    const html = await r.text();
    const title = meta(html, ["og:title", "twitter:title"]) ||
      decodeEntities((html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || "");
    const description = meta(html, ["og:description", "twitter:description", "description"]);
    let image = meta(html, ["og:image", "twitter:image"]);
    if (image) { try { image = new URL(image, target).href; } catch (e) {} }
    let date = meta(html, ["article:published_time", "datePublished", "date"]);
    if (!date) {
      const m = html.match(/"datePublished"\s*:\s*"([^"]+)"/);
      if (m) date = m[1];
    }
    if (!title) { res.status(200).json({ ok: false, error: "no title" }); return; }
    res.status(200).json({ ok: true, title, description, image, date });
  } catch (e) {
    res.status(200).json({ ok: false, error: String(e && e.message || e) });
  }
};
