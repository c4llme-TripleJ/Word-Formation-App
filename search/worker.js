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

const LEARNERS = "Merriam-Webster's Learner's Dictionary with Audio";
const COLLEGIATE = "Merriam-Webster's Collegiate® Dictionary with Audio";

async function lookup(kind, word, key) {
  const r = await fetch(`https://www.dictionaryapi.com/api/v3/references/${kind}/json/${word}?key=${key}`);
  const data = await r.json();
  if (!Array.isArray(data)) throw new Error("bad key or reply");
  return parse(word, data);
}

export default {
  async fetch(request, env) {
    const headers = { "Access-Control-Allow-Origin": SITE, "Cache-Control": "no-store" };
    const reply = (body, status = 200) => Response.json(body, { status, headers });
    const origin = request.headers.get("Origin");
    if (origin !== SITE) return reply({ error: "Not allowed" }, 403);
    const word = (new URL(request.url).searchParams.get("word") || "").toLowerCase();
    if (!/^[a-z][a-z-]{0,29}$/.test(word)) return reply({ error: "Send one word" }, 400);
    try {
      const result = await lookup("learners", word, env.MW_KEY_1);
      result.sources = [LEARNERS];
      // Few results: also ask the Collegiate Dictionary and merge (skipped if it fails).
      if (result.forms.length < 4 && env.MW_KEY_2) {
        try {
          const more = await lookup("collegiate", word, env.MW_KEY_2);
          const seen = new Set(result.forms.map(f => f.word + "|" + f.cls));
          const extra = more.forms.filter(f => !seen.has(f.word + "|" + f.cls));
          if (extra.length) { result.forms.push(...extra); result.sources.push(COLLEGIATE); }
          if (!result.suggestions.length) result.suggestions = more.suggestions;
        } catch {}
      }
      return reply(result);
    } catch {
      return reply({ error: "Dictionary unavailable. Check the MW_KEY_1 secret." }, 502);
    }
  }
};
