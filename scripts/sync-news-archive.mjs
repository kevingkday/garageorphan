#!/usr/bin/env node
// Merge news.json into news-archive.json without dropping older articles.
//
//   node scripts/sync-news-archive.mjs
//       Add any article in news.json whose url is not already archived.
//       Existing archive entries are left as first published (slug, summary, week).
//
//   node scripts/sync-news-archive.mjs --rebuild-from-git
//       Rebuild the archive from every historical news.json in git, oldest first,
//       then merge the working copy of news.json. Use this to recover articles
//       that were replaced before the archive existed. Do not use it for the
//       ordinary Sunday update.
//
//   node scripts/sync-news-archive.mjs --check
//       Exit 1 if news.json contains a url that is not in the archive.

import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const newsPath = join(root, "news.json");
const archivePath = join(root, "news-archive.json");

function slugifyTitle(title) {
  const base = String(title || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return base || "article";
}

function uniqueSlug(title, used) {
  let slug = slugifyTitle(title);
  if (!used.has(slug)) {
    used.add(slug);
    return slug;
  }
  let n = 2;
  while (used.has(`${slug}-${n}`)) n += 1;
  const next = `${slug}-${n}`;
  used.add(next);
  return next;
}

function normalizeUrl(url) {
  return String(url || "").trim().replace(/\/+$/, "");
}

function emptyArchive() {
  return { lastUpdated: "", articles: [] };
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function articleFromFeed(item, weekOf, used) {
  const url = String(item.url || "").trim();
  if (!url) return null;
  return {
    slug: uniqueSlug(item.title, used),
    title: String(item.title || "").trim(),
    date: String(item.date || "").trim(),
    source: String(item.source || "").trim(),
    category: String(item.category || "").trim(),
    summary: String(item.summary || "").trim(),
    url,
    weekOf: String(weekOf || item.date || "").trim()
  };
}

// First published copy wins. Later weeks do not overwrite a summary or slug.
function mergeFeed(archive, feed) {
  const used = new Set(archive.articles.map((article) => article.slug));
  const seen = new Set(archive.articles.map((article) => normalizeUrl(article.url)));
  const weekOf = String(feed.lastUpdated || "").trim();
  const incoming = Array.isArray(feed.articles) ? feed.articles : [];
  const added = [];

  for (const item of incoming) {
    const url = normalizeUrl(item && item.url);
    if (!url || seen.has(url)) continue;
    const article = articleFromFeed(item, weekOf, used);
    if (!article) continue;
    archive.articles.push(article);
    seen.add(url);
    added.push(article);
  }

  if (weekOf && (!archive.lastUpdated || weekOf > archive.lastUpdated)) {
    archive.lastUpdated = weekOf;
  }

  archive.articles.sort((a, b) => {
    const byWeek = (b.weekOf || "").localeCompare(a.weekOf || "");
    if (byWeek) return byWeek;
    const byDate = (b.date || "").localeCompare(a.date || "");
    if (byDate) return byDate;
    return (a.title || "").localeCompare(b.title || "");
  });

  return added;
}

function rebuildFromGit() {
  const archive = emptyArchive();
  const commits = execSync("git log --reverse --format=%H -- news.json", {
    cwd: root,
    encoding: "utf8"
  })
    .trim()
    .split("\n")
    .filter(Boolean);

  for (const sha of commits) {
    const raw = execSync(`git show ${sha}:news.json`, { cwd: root, encoding: "utf8" });
    mergeFeed(archive, JSON.parse(raw));
  }
  return archive;
}

function writeArchive(archive) {
  const body = JSON.stringify(archive, null, 2) + "\n";
  writeFileSync(archivePath, body);
}

const args = new Set(process.argv.slice(2));
const checkOnly = args.has("--check");
const rebuild = args.has("--rebuild-from-git");

let archive;
if (rebuild) {
  archive = rebuildFromGit();
} else if (existsSync(archivePath)) {
  archive = readJson(archivePath);
  if (!Array.isArray(archive.articles)) archive.articles = [];
} else {
  archive = emptyArchive();
}

const before = archive.articles.length;
const feed = readJson(newsPath);
const added = mergeFeed(archive, feed);

if (checkOnly && !rebuild) {
  if (added.length > 0) {
    console.error(
      `news.json has ${added.length} article(s) that are not in news-archive.json.`
    );
    for (const article of added) console.error(`  - ${article.title}`);
    console.error("Run: node scripts/sync-news-archive.mjs");
    process.exit(1);
  }
  console.log(`Archive is current (${before} articles).`);
  process.exit(0);
}

writeArchive(archive);
console.log(
  `${rebuild ? "Rebuilt" : "Updated"} news-archive.json: ${archive.articles.length} articles` +
    ` (${added.length} added from the current news.json, ${archive.lastUpdated}).`
);
if (added.length) {
  for (const article of added) console.log(`  + ${article.weekOf}  ${article.slug}`);
}
