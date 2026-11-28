// Search Worker. Keeps the Merriam-Webster key secret (add it as a Secret named MW_KEY).
// Change this to your website's address, with no slash at the end.
const SITE = "https://word-families.av1k18nqd.workers.dev";

export function parse(word, data) {
  const forms = [], seen = new Set();
  const add = (w, cls, def) => {
    w = (w || "").replace(/\*/g, "");
    if (!w || !cls || w.includes(" ") || seen.has(w + "|" + cls)) return;
    seen.add(w + "|" + cls);
    forms.push({ word: w, cls, def: def || "" });
  };
  for (const e of data) {
    if (typeof e !== "object" || e.meta.offensive) continue;
    if (!e.meta.stems.some(s => s.toLowerCase() === word)) continue;
    add(e.hwi.hw, e.fl, e.shortdef?.[0]);
    for (const u of e.uros || []) add(u.ure, u.fl);
  }
  const suggestions = data.filter(x => typeof x === "string").slice(0, 5);
  return { forms, suggestions };
}

export default {
  async fetch(request, env) {
    const headers = { "Access-Control-Allow-Origin": SITE, "Cache-Control": "no-store" };
    const reply = (body, status = 200) => Response.json(body, { status, headers });
    const origin = request.headers.get("Origin");
    if (origin && origin !== SITE) return reply({ error: "Not allowed" }, 403);
    const word = (new URL(request.url).searchParams.get("word") || "").toLowerCase();
    if (!/^[a-z][a-z-]{0,29}$/.test(word)) return reply({ error: "Send one word" }, 400);
    try {
      const r = await fetch(`https://www.dictionaryapi.com/api/v3/references/learners/json/${word}?key=${env.MW_KEY}`);
      return reply(parse(word, await r.json()));
    } catch {
      return reply({ error: "Dictionary unavailable. Check the MW_KEY secret." }, 502);
    }
  }
};
