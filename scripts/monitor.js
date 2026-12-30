// Övervakar repot och omnämnanden av Split-Flap Card och skickar nytt till Discord.
// Körs av .github/workflows/monitor.yml. Beskrivs i docs/monitoring.md.
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const HOUR = 3600e3;
const DAY = 24 * HOUR;
const FORUM = "https://community.home-assistant.io";
const FORUM_TOPIC = "1041326";
const FORUM_SLUG = "split-flap-card-a-mechanical-departure-board-card-for-your-dashboard";
const FORUM_USER = "jarvis_nocturne";
const COLORS = { error: 0xc0392b, contact: 0xd4af5a, media: 0x9e785c };
const BAD_RUNS = ["failure", "timed_out", "startup_failure"];
const FAILS_BEFORE_ALERT = 4;

// ---------- Text ----------

export function clip(text, max) {
  const chars = [...String(text ?? "").replace(/\s+/g, " ").trim()];
  return chars.length > max ? `${chars.slice(0, max - 1).join("")}…` : chars.join("");
}

// Andras text ska visas som text: inga dolda länkar, omnämnanden eller formatering.
export function escapeMarkdown(text) {
  return String(text ?? "").replace(/[\\`*_~|<>[\]()#@]/g, "\\$&");
}

export function decodeEntities(text) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  return String(text ?? "").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, code) => {
    if (code[0] !== "#") return named[code.toLowerCase()] ?? all;
    const hex = code[1].toLowerCase() === "x";
    const point = parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : "";
  });
}

export function stripTags(html) {
  return String(html ?? "")
    .split("<")
    .map((part, i) => (i === 0 ? part : part.slice(part.indexOf(">") + 1)))
    .join(" ");
}

export function parseFeed(xml) {
  const blocks = String(xml).match(/<(item|entry)[\s>][\s\S]*?<\/\1>/g) ?? [];
  const tag = (block, name) => {
    const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
    if (!m) return "";
    const cdata = m[1].match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
    return cdata ? cdata[1] : decodeEntities(m[1]);
  };
  const plain = (html) => decodeEntities(stripTags(html));
  return blocks.map((block) => {
    const href = block.match(/<link[^>]*\shref="([^"]+)"/);
    const date = Date.parse(tag(block, "pubDate") || tag(block, "published") || tag(block, "updated"));
    return {
      title: plain(tag(block, "title")),
      url: unwrapUrl(tag(block, "link").trim() || decodeEntities(href?.[1] ?? "")),
      text: plain(tag(block, "description") || tag(block, "content") || tag(block, "summary")),
      author: plain(tag(block, "dc:creator") || tag(tag(block, "author"), "name")).trim(),
      date: Number.isNaN(date) ? null : date,
    };
  });
}

// Google Alerts lägger den riktiga adressen i en omdirigering.
export function unwrapUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname === "www.google.com" && u.pathname === "/url") {
      return u.searchParams.get("url") ?? u.searchParams.get("q") ?? url;
    }
  } catch {
    return "";
  }
  return url;
}

// "exact": gäller säkert detta kort. "maybe": rätt namn, men det finns andra kort som heter likadant.
export function relevance({ title = "", text = "", url = "" }) {
  const all = `${title} ${text} ${url}`.toLowerCase();
  if (/ha-split-flap-card|ph13t0n/.test(all) || all.includes(`/${FORUM_TOPIC}`)) return "exact";
  if (/split[-\s]?flap[-\s]card/.test(all) && /home[-\s]?assistant|\bhacs\b|lovelace/.test(all)) return "maybe";
  return null;
}

export function isOwnPage(url, author = "") {
  if (author.toLowerCase().replace(/^@/, "").startsWith(FORUM_USER)) return true;
  try {
    const u = new URL(url);
    return ["github.com", "raw.githubusercontent.com"].includes(u.hostname) && /^\/ph13t0n(\/|$)/i.test(u.pathname);
  } catch {
    return true;
  }
}

// ---------- Hämtning ----------

async function request(url, options = {}, retry = true) {
  const res = await fetch(url, {
    ...options,
    headers: { "User-Agent": "split-flap-card-monitor (+https://github.com/ph13t0n/ha-split-flap-card)", ...options.headers },
    signal: AbortSignal.timeout(20e3),
  });
  if (res.status === 429 && retry) {
    const wait = Number(res.headers.get("retry-after")) || 20;
    await new Promise((done) => setTimeout(done, Math.min(wait, 60) * 1000));
    return request(url, options, false);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}
const getJson = async (url, headers) => (await request(url, { headers })).json();
const getFeed = async (url) => parseFeed(await (await request(url)).text());

function githubSources({ repo, token, since }) {
  const owner = repo.split("/")[0].toLowerCase();
  const api = (path) =>
    getJson(`https://api.github.com/${path}`, {
      Accept: "application/vnd.github+json",
      ...(token && { Authorization: `Bearer ${token}` }),
    });
  const foreign = (user) => user && user.login.toLowerCase() !== owner;
  const human = (user) => foreign(user) && user.type !== "Bot";
  const from = new Date(since).toISOString();

  const comments = (path, kind) => async () =>
    (await api(`repos/${repo}/${path}?since=${from}&sort=updated&direction=desc&per_page=100`))
      .filter((c) => human(c.user))
      .map((c) => ({
        key: `${kind}:${c.id}`, color: "contact", label: "💬 Ny kommentar",
        title: `Ärende #${(c.issue_url ?? c.pull_request_url).split("/").pop()}`,
        url: c.html_url, text: c.body, author: c.user.login, date: Date.parse(c.created_at),
      }));

  return {
    "Issues och PR": async () =>
      (await api(`repos/${repo}/issues?state=all&since=${from}&per_page=100`))
        .filter((i) => foreign(i.user))
        .map((i) => {
          const bug = !i.pull_request && (i.labels.some((l) => l.name === "bug") || /\bbug\b/i.test(i.title));
          return {
            key: `issue:${i.number}`, color: bug ? "error" : "contact",
            label: i.pull_request ? "🔧 Ny pull request" : bug ? "🐞 Ny felrapport" : "📨 Nytt ärende",
            title: `#${i.number} ${i.title}`, url: i.html_url, text: i.body,
            author: i.user.login, date: Date.parse(i.created_at),
          };
        }),
    Kommentarer: comments("issues/comments", "comment"),
    Kodkommentarer: comments("pulls/comments", "review-comment"),
    "Kontroller i Actions": async () =>
      (await api(`repos/${repo}/actions/runs?status=completed&created=%3E${from.slice(0, 10)}&per_page=100`)).workflow_runs
        .filter((r) => BAD_RUNS.includes(r.conclusion))
        .map((r) => ({
          key: `run:${r.id}:${r.run_attempt}`, color: "error", label: "❌ Kontroll misslyckades",
          title: `${r.name} på ${r.head_branch}`, url: r.html_url, text: r.display_title, date: Date.parse(r.updated_at),
        })),
    Säkerhetsvarningar: async () =>
      (await api(`repos/${repo}/code-scanning/alerts?state=open&per_page=100`)).map((a) => ({
        key: `alert:${a.number}`, color: "error", label: "🛡️ Säkerhetsvarning (CodeQL)",
        title: a.rule.description, url: a.html_url, text: a.most_recent_instance?.location?.path,
        date: Date.parse(a.created_at),
      })),
  };
}

function mediaSources({ repo, token, feeds }) {
  const headers = { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) };
  const q = encodeURIComponent;

  // Egna sidor och ovidkommande träffar bort; samma adress från flera källor blir en post.
  // "raw" är antalet hämtade före filtret och visas i loggen, så att en tom källa märks.
  const mentions = (items, trusted = false) => {
    const kept = items.flatMap((item) => {
      const match = relevance(item) ?? (trusted ? "maybe" : null);
      if (!match || !item.url || isOwnPage(item.url, item.author)) return [];
      return [{
        ...item, key: `media:${item.url.replace(/#.*$/, "")}`,
        color: "media", label: match === "exact" ? "📰 Omnämnande" : "🔎 Möjligt omnämnande (kan gälla ett annat kort)",
      }];
    });
    return Object.assign(kept, { raw: items.length });
  };

  const sources = {
    "Forumtråden": async () => {
      const posts = await getFeed(`${FORUM}/t/${FORUM_SLUG}/${FORUM_TOPIC}.rss`);
      const replies = posts
        .filter((p) => !isOwnPage(p.url, p.author))
        .map((p) => ({ ...p, key: `forum:${p.url}`, color: "contact", label: "💬 Svar i forumtråden" }));
      return Object.assign(replies, { raw: posts.length });
    },
    "Home Assistant-forumet": async () => {
      const found = await getJson(`${FORUM}/search.json?q=${q('"split-flap card" order:latest')}`);
      const topics = new Map((found.topics ?? []).map((t) => [t.id, t]));
      return mentions(
        (found.posts ?? [])
          .filter((p) => String(p.topic_id) !== FORUM_TOPIC)
          .map((p) => ({
            title: topics.get(p.topic_id)?.title ?? "Inlägg", text: `${p.blurb} (Home Assistant-forumet)`,
            url: `${FORUM}/t/${p.topic_id}/${p.post_number}`, author: p.username, date: Date.parse(p.created_at),
          })),
      );
    },
    "GitHub, andras ärenden": async () => {
      const items = [];
      for (const type of ["issue", "pull-request"]) {
        const query = q(`"ha-split-flap-card" is:${type} -repo:${repo}`);
        items.push(...(await getJson(`https://api.github.com/search/issues?q=${query}&sort=created`, headers)).items);
      }
      return mentions(items.map((i) => ({
        title: i.title, text: i.body, url: i.html_url, author: i.user?.login, date: Date.parse(i.created_at),
      })), true);
    },
    "GitHub, andras kod": async () =>
      mentions(
        (await getJson(`https://api.github.com/search/code?q=${q(`"${repo}"`)}&per_page=100`, headers)).items.map((i) => ({
          title: `${i.repository.full_name}: ${i.path}`, text: `Länkar till ${repo}`,
          url: `${i.repository.html_url}/blob/HEAD/${i.path}`, author: i.repository.owner.login, date: null,
        })),
      ),
    "Hacker News": async () =>
      mentions(
        (await getJson(`https://hn.algolia.com/api/v1/search_by_date?query=${q('"split-flap card"')}`)).hits.map((h) => ({
          title: h.title ?? h.story_title ?? "Kommentar", text: `${stripTags(h.story_text ?? h.comment_text)} ${h.url ?? ""}`,
          url: `https://news.ycombinator.com/item?id=${h.objectID}`, author: h.author, date: h.created_at_i * 1000,
        })),
      ),
    Reddit: async () => mentions(await getFeed(`https://www.reddit.com/r/homeassistant/search.rss?q=${q('"split-flap card"')}&restrict_sr=on&sort=new`)),
    Lemmy: async () =>
      mentions(
        (await getJson(`https://lemmy.world/api/v3/search?q=${q("split-flap card")}&type_=Posts&sort=New&limit=50`)).posts.map((p) => ({
          title: p.post.name, text: `${p.post.body ?? ""} ${p.post.url ?? ""}`, url: p.post.ap_id,
          author: p.creator.name, date: Date.parse(p.post.published),
        })),
      ),
    "Google Nyheter": async () =>
      mentions(await getFeed(`https://news.google.com/rss/search?q=${q('"split-flap card" "home assistant"')}&hl=en-US&gl=US&ceid=US:en`)),
    "Bing (webb och video)": async () =>
      mentions(await getFeed(`https://www.bing.com/search?format=rss&q=${q('"split-flap card" "home assistant"')}`)),
  };
  feeds.forEach((url, i) => {
    sources[`Eget flöde ${i + 1}`] = async () => mentions(await getFeed(url), true);
  });
  return sources;
}

// ---------- Discord ----------

export function toEmbed(item) {
  return {
    author: { name: item.label },
    title: clip(escapeMarkdown(clip(item.title, 180)), 256),
    url: /^https?:\/\//.test(item.url) ? item.url : undefined,
    description: escapeMarkdown(clip(item.text, 400)),
    color: COLORS[item.color],
    footer: { text: clip([item.author, item.source].filter(Boolean).join(" · "), 200) },
    timestamp: item.date ? new Date(item.date).toISOString() : undefined,
  };
}

export function checkWebhook(url) {
  const ok = /^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/(?:v\d+\/)?webhooks\/\d+\/[\w-]+$/.test(url);
  if (!ok) throw new Error("DISCORD_WEBHOOK_URL har fel format. Kopiera adressen igen i Discord.");
  return url;
}

async function callDiscord(url, options) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { ...options, signal: AbortSignal.timeout(20e3) });
    if (res.status === 429 && attempt < 4) {
      const wait = Number(res.headers.get("retry-after")) || 2;
      await new Promise((done) => setTimeout(done, Math.min(wait, 60) * 1000));
      continue;
    }
    return res;
  }
}

export function discordClient(webhook) {
  return {
    async send(embed) {
      const res = await callDiscord(`${webhook}?wait=true`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "Split-Flap Card", embeds: [embed], allowed_mentions: { parse: [] } }),
      });
      if (!res.ok) throw new Error(`Discord svarade HTTP ${res.status}`);
      return (await res.json()).id;
    },
    async remove(id) {
      const res = await callDiscord(`${webhook}/messages/${id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 404) throw new Error(`Discord svarade HTTP ${res.status}`);
    },
  };
}

// ---------- Körning ----------

export const emptyState = () => ({ version: 1, seen: {}, fails: {}, messages: [], lastRun: 0, lastMedia: 0 });

export async function run({ state, sources, discord, now = Date.now(), keepDays = 14, log = console.log }) {
  const first = !state.lastRun;
  const items = [];
  const status = [];

  for (const [source, load] of Object.entries(sources)) {
    try {
      const found = await load();
      const wasDown = (state.fails[source] ?? 0) >= FAILS_BEFORE_ALERT;
      delete state.fails[source];
      items.push(...found.map((item) => ({ ...item, source })));
      if (wasDown) items.push(notice(`up:${source}:${now}`, `${source} svarar igen`, "", now));
      status.push(`OK   ${source}: ${found.length}${found.raw === undefined ? "" : ` av ${found.raw} hämtade`}`);
    } catch (error) {
      state.fails[source] = (state.fails[source] ?? 0) + 1;
      if (state.fails[source] === FAILS_BEFORE_ALERT) {
        items.push(notice(`down:${source}:${now}`, `${source} svarar inte`,
          `${FAILS_BEFORE_ALERT} försök i rad har misslyckats (${error.message}). Övriga källor bevakas som vanligt.`, now));
      }
      status.push(`FEL  ${source}: ${error.message}`);
    }
  }

  // Första körningen: gamla poster är inte nyheter. Det senaste dygnet skickas ändå, om minnet gått förlorat.
  const fresh = [];
  for (const item of items) {
    const known = item.key in state.seen;
    if (known || (first && !(item.date && now - item.date < DAY))) state.seen[item.key] = now;
    else if (!fresh.some((other) => other.key === item.key)) fresh.push(item);
  }
  fresh.sort((a, b) => (a.date ?? now) - (b.date ?? now));

  if (first) {
    fresh.unshift(notice(`start:${now}`, "Övervakningen är igång",
      `Källor som svarar: ${status.filter((s) => s.startsWith("OK")).length} av ${status.length}. Bara nytt skickas från och med nu.`, now));
  }

  log(status.join("\n"));
  for (const item of fresh) {
    log(`NYTT ${item.label}: ${clip(item.title, 100)} ${item.url ?? ""}`);
    const id = await discord.send(toEmbed(item));
    state.seen[item.key] = now;
    if (id) state.messages.push({ id, at: now });
  }

  const old = state.messages.filter((m) => now - m.at > keepDays * DAY);
  for (const message of old) {
    try {
      await discord.remove(message.id);
      state.messages = state.messages.filter((m) => m !== message);
    } catch (error) {
      log(`Kunde inte ta bort ett gammalt meddelande: ${error.message}`);
    }
  }
  for (const [key, at] of Object.entries(state.seen)) if (now - at > 180 * DAY) delete state.seen[key];
  state.lastRun = now;
  return { sent: fresh.length, status };
}

const notice = (key, title, text, date) => ({ key, title, text, date, url: "", color: "media", label: "ℹ️ Övervakning" });

// GitHub pausar schemalagda flöden efter 60 dagar utan aktivitet i repot.
export function inactivityNotice(pushedAt, now) {
  const days = Math.floor((now - pushedAt) / DAY);
  if (days < 50) return [];
  return [notice(`inactive:${pushedAt}`, "Övervakningen pausas snart av GitHub",
    `Repot har inte ändrats på ${days} dagar. Efter 60 dagar stänger GitHub av schemat. Gör en ändring i repot, eller slå på flödet igen under Actions.`, now)];
}

async function main() {
  const env = process.env;
  const dryRun = env.MONITOR_DRY_RUN === "true";
  const stateFile = env.MONITOR_STATE_FILE ?? "monitor-state.json";
  const repo = env.GITHUB_REPOSITORY ?? "ph13t0n/ha-split-flap-card";
  const token = env.GITHUB_TOKEN;
  if (!dryRun && !env.DISCORD_WEBHOOK_URL) {
    console.log("::warning::Hemligheten DISCORD_WEBHOOK_URL saknas, inget skickas. Se docs/monitoring.md.");
    return;
  }
  const discord = dryRun
    ? { send: async () => null, remove: async () => {} }
    : discordClient(checkWebhook(env.DISCORD_WEBHOOK_URL.trim()));

  let state = emptyState();
  try {
    state = { ...state, ...JSON.parse(await readFile(stateFile, "utf8")) };
  } catch (error) {
    if (error.code !== "ENOENT") console.log("::warning::Minnesfilen gick inte att läsa, börjar om.");
  }

  const since = (state.lastRun || Date.now()) - 2 * DAY;
  const mediaDue = env.MONITOR_MEDIA === "true" || Date.now() - state.lastMedia > 5.5 * HOUR;
  const feeds = (env.MONITOR_FEEDS ?? "").split(/\s+/).filter((u) => u.startsWith("https://"));
  const sources = {
    ...githubSources({ repo, token, since }),
    "Repots aktivitet": async () => {
      const info = await getJson(`https://api.github.com/repos/${repo}`, token && { Authorization: `Bearer ${token}` });
      return inactivityNotice(Date.parse(info.pushed_at), Date.now());
    },
    ...(mediaDue && mediaSources({ repo, token, feeds })),
  };
  try {
    await run({ state, sources, discord });
    if (mediaDue) state.lastMedia = Date.now();
  } finally {
    // Sparas även om Discord fallerar halvvägs, så att inget skickas dubbelt.
    if (!dryRun) await writeFile(stateFile, JSON.stringify(state));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(`::error::${error.message}`);
    process.exitCode = 1;
  });
}
