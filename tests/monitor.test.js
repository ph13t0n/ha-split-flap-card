import assert from "node:assert/strict";
import test from "node:test";
import {
  checkWebhook, discordClient, emptyState, escapeMarkdown, inactivityNotice, isOwnPage, parseFeed, relevance, run, toEmbed,
} from "../scripts/monitor.js";

const NOW = Date.parse("2027-01-10T12:00:00Z");
const DAY = 24 * 3600e3;
const item = (key, extra) => ({ key, title: key, url: "https://example.com", label: "x", color: "media", date: NOW, ...extra });
const fakeDiscord = () => {
  const sent = [];
  const removed = [];
  return { sent, removed, send: async (e) => { sent.push(e.title); return `id${sent.length}`; }, remove: async (id) => removed.push(id) };
};
const running = () => ({ ...emptyState(), lastRun: NOW - 3600e3 });
const quiet = { log: () => {}, now: NOW };

test("sends each item once, also when two sources find it", async () => {
  const state = running();
  const discord = fakeDiscord();
  const sources = { a: async () => [item("one")], b: async () => [item("one")] };
  await run({ state, sources, discord, ...quiet });
  await run({ state, sources, discord, ...quiet });
  assert.deepEqual(discord.sent, ["one"]);
});

test("first run stays silent about old items but sends the last day", async () => {
  const discord = fakeDiscord();
  const sources = { a: async () => [item("old", { date: NOW - 5 * DAY }), item("undated", { date: null }), item("new")] };
  await run({ state: emptyState(), sources, discord, ...quiet });
  assert.deepEqual(discord.sent, ["Övervakningen är igång", "new"]);
});

test("an item is retried when Discord fails", async () => {
  const state = running();
  const sources = { a: async () => [item("one")] };
  const broken = { send: async () => { throw new Error("down"); }, remove: async () => {} };
  await assert.rejects(run({ state, sources, discord: broken, ...quiet }));
  const discord = fakeDiscord();
  await run({ state, sources, discord, ...quiet });
  assert.deepEqual(discord.sent, ["one"]);
});

test("a broken source does not stop the others and is reported once", async () => {
  const state = running();
  const discord = fakeDiscord();
  const sources = { bad: async () => { throw new Error("HTTP 403"); }, good: async () => [item("one")] };
  for (let i = 0; i < 6; i++) await run({ state, sources, discord, ...quiet });
  assert.deepEqual(discord.sent, ["one", "bad svarar inte"]);
});

test("messages older than two weeks are removed from Discord", async () => {
  const state = { ...running(), messages: [{ id: "old", at: NOW - 15 * DAY }, { id: "new", at: NOW - DAY }] };
  const discord = fakeDiscord();
  await run({ state, sources: {}, discord, ...quiet });
  assert.deepEqual(discord.removed, ["old"]);
  assert.deepEqual(state.messages.map((m) => m.id), ["new"]);
});

test("separates this card from others with the same name", () => {
  assert.equal(relevance({ title: "Nice", text: "github.com/ph13t0n/ha-split-flap-card" }), "exact");
  assert.equal(relevance({ title: "Split-Flap Card for Home Assistant" }), "maybe");
  assert.equal(relevance({ title: "DIY split-flap display" }), null);
  assert.equal(isOwnPage("https://github.com/ph13t0n/ha-split-flap-card/pull/1"), true);
  assert.equal(isOwnPage("https://github.com/someone/list"), false);
  assert.equal(isOwnPage("https://community.home-assistant.io/t/1", "@Jarvis_Nocturne Per"), true);
});

test("reads RSS and Atom, including Google Alerts links", () => {
  const [rss] = parseFeed("<rss><item><title><![CDATA[A &amp; B]]></title><link>https://a.example/1</link><description>&lt;p&gt;Hi&lt;/p&gt;</description><dc:creator>Bo</dc:creator><pubDate>Sat, 09 Jan 2027 10:00:00 GMT</pubDate></item></rss>");
  assert.equal(rss.title, "A & B");
  assert.equal(rss.text.trim(), "Hi");
  assert.equal(rss.author, "Bo");
  assert.equal(rss.date, Date.parse("2027-01-09T10:00:00Z"));
  const [atom] = parseFeed('<feed><entry><title type="html">T</title><link href="https://www.google.com/url?rct=j&amp;url=https://b.example/x&amp;ct=ga"/><published>2027-01-09T10:00:00Z</published></entry></feed>');
  assert.equal(atom.url, "https://b.example/x");
});

test("other people's text cannot create links or mentions", () => {
  assert.equal(escapeMarkdown("[x](http://e) @everyone"), "\\[x\\]\\(http://e\\) \\@everyone");
  const embed = toEmbed(item("k", { title: "[".repeat(500), text: "a".repeat(5000), url: "javascript:alert(1)" }));
  assert.ok(embed.title.length <= 256 && embed.description.length <= 4096);
  assert.equal(embed.url, undefined);
});

test("only accepts a Discord webhook address", () => {
  assert.ok(checkWebhook("https://discord.com/api/webhooks/123/abc-DEF_1"));
  assert.throws(() => checkWebhook("https://example.com/api/webhooks/123/abc"));
});

test("warns before GitHub pauses the schedule", () => {
  assert.equal(inactivityNotice(NOW - 10 * DAY, NOW).length, 0);
  assert.equal(inactivityNotice(NOW - 52 * DAY, NOW).length, 1);
});

test("posts to Discord without pinging anyone and waits out rate limits", async (t) => {
  const calls = [];
  const replies = [new Response("", { status: 429, headers: { "retry-after": "0.01" } }), Response.json({ id: "42" }), new Response(null, { status: 404 })];
  t.mock.method(globalThis, "fetch", async (url, options) => { calls.push({ url, ...options }); return replies.shift(); });
  const discord = discordClient("https://discord.com/api/webhooks/1/a");
  assert.equal(await discord.send(toEmbed(item("k"))), "42");
  await discord.remove("42");
  assert.equal(calls.length, 3);
  assert.deepEqual(JSON.parse(calls[1].body).allowed_mentions, { parse: [] });
  assert.equal(calls[2].url, "https://discord.com/api/webhooks/1/a/messages/42");
});
