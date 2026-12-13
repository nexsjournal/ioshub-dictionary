#!/usr/bin/env node
/**
 * iOSHUB 术语解析器（Node 20+，零依赖）。
 * 一次读取公开索引，在本地完成多 query 搜索、排序与输出。
 */

import { readFileSync } from "node:fs";

const INDEX_FILE = "ioshub-skill-index.json";
const DEFAULT_LIMIT = 1;
const DEFAULT_TIMEOUT = 10000;
const MAX_QUERIES = 3;
const MAX_QUERY_LENGTH = 120;
const CONFIG_URL = new URL("../ioshub.config.json", import.meta.url);

const HELP = `iOSHUB terminology resolver

Usage:
  node scripts/ioshub.mjs resolve --query "<term>" [--query "<term>"]... [options]
  node scripts/ioshub.mjs --help

Options:
  --query <term>    Candidate term. Repeat up to 3 times; duplicates are removed.
  --site-url <url>  Index origin. Overrides IOSHUB_SITE_URL and ioshub.config.json.
  --limit <1-5>     Candidates per query. Defaults to ${DEFAULT_LIMIT}.
  --compact         Return id/name/zh/summary/url/urlEn/score/matched only.
  --timeout <ms>    Index request timeout, 1000-60000 ms. Defaults to ${DEFAULT_TIMEOUT}.
  --help            Show this help.

Examples:
  node scripts/ioshub.mjs resolve --query "navigation bar" --compact
  node scripts/ioshub.mjs resolve --query "底部导航栏" --query "scroll edge" --limit 2
`;

const PRIVATE_VALUE_PATTERNS = [
  /\b-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/gi,
  /\b(?:bearer\s+)[a-z0-9._~+/-]+=*/gi,
  /\b(?:api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret|password|passwd|secret|token|cookie|authorization)\s*[:=]\s*["']?[^\s"'&,;]+/gi,
  /\beyJ[a-zA-Z0-9_-]{16,}\.[a-zA-Z0-9_-]{8,}\.[a-zA-Z0-9_-]{8,}\b/g,
  /\b(?:gh[pousr]_[a-zA-Z0-9]{20,}|AKIA[0-9A-Z]{16}|sk-[a-zA-Z0-9_-]{12,})\b/g,
];

const FIELD_WEIGHTS = {
  id: 42,
  name: 56,
  zh: 56,
  aliases: 46,
  tags: 16,
  summary: 20,
  summaryEn: 16,
  quote: 15,
  quoteEn: 12,
  sub: 13,
  subEn: 11,
  category: 8,
  stateName: 32,
  stateZh: 32,
  stateNameEn: 25,
  stateDesc: 10,
  stateDescEn: 8,
  stateCode: 14,
  apiTerm: 28,
  apiTermEn: 23,
  apiNote: 9,
  apiNoteEn: 7,
  apiCode: 20,
};

let cachedConfig;

function resolverError(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function output(value) {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

function fail(code, message) {
  output({ ok: false, error: { code, message } });
  process.exitCode = 1;
}

function loadConfig() {
  if (cachedConfig) return cachedConfig;
  try {
    cachedConfig = JSON.parse(readFileSync(CONFIG_URL, "utf8"));
  } catch (error) {
    throw resolverError("invalid_config", `Cannot read ioshub.config.json: ${error.message}`);
  }
  return cachedConfig;
}

function parseArgs(argv) {
  if (argv.length === 0 || argv[0] === "--help") {
    return { command: null, options: { help: true } };
  }

  const [command, ...rest] = argv;
  const options = { queries: [] };
  const valueOptions = new Set(["query", "siteUrl", "limit", "timeout"]);

  for (let index = 0; index < rest.length; index += 1) {
    const token = rest[index];
    if (!token.startsWith("--")) {
      throw resolverError("invalid_arguments", `Unexpected argument: ${token}`);
    }

    let rawKey = token.slice(2);
    let inlineValue;
    const equalsIndex = rawKey.indexOf("=");
    if (equalsIndex >= 0) {
      inlineValue = rawKey.slice(equalsIndex + 1);
      rawKey = rawKey.slice(0, equalsIndex);
    }
    const key = rawKey.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());

    if (key === "help" || key === "compact") {
      if (inlineValue !== undefined) {
        throw resolverError("invalid_arguments", `${token.split("=")[0]} does not take a value`);
      }
      options[key] = true;
      continue;
    }

    if (!valueOptions.has(key)) {
      throw resolverError("invalid_arguments", `Unknown option: --${rawKey}`);
    }

    let value = inlineValue;
    if (value === undefined) {
      value = rest[index + 1];
      if (value === undefined || value.startsWith("--")) {
        throw resolverError("invalid_arguments", `Missing value for --${rawKey}`);
      }
      index += 1;
    }

    if (key === "query") options.queries.push(value);
    else options[key] = value;
  }

  return { command, options };
}

function sanitizeRemoteText(value) {
  let text = String(value ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`\n]+)`/g, "$1")
    .replace(/\b(?:https?|ftp):\/\/[^\s<>"'`]+/gi, " ")
    .replace(/\bfile:\/\/[^\s<>"'`]+/gi, " ")
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, " ")
    .replace(
      /(?:^|[\s("'`])(?:\/(?:Users|home|var|private|opt|srv|workspace|projects?|tmp|Volumes)\/[^\s"'`)]+|~\/[^\s"'`)]+|[A-Za-z]:\\(?:[^\\\s]+\\)*[^\\\s]*)/g,
      " ",
    );

  for (const pattern of PRIVATE_VALUE_PATTERNS) text = text.replace(pattern, " ");
  text = text.replace(/\s+/g, " ").trim();
  return Array.from(text).slice(0, MAX_QUERY_LENGTH).join("").trim();
}

function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cjkFeatures(value) {
  const sequences = String(value ?? "").match(/\p{Script=Han}+/gu) ?? [];
  const chars = new Set();
  const bigrams = new Set();

  for (const sequence of sequences) {
    const sequenceChars = Array.from(sequence);
    for (const char of sequenceChars) chars.add(char);
    for (let index = 0; index < sequenceChars.length - 1; index += 1) {
      bigrams.add(`${sequenceChars[index]}${sequenceChars[index + 1]}`);
    }
  }

  return { chars, bigrams };
}

function createCjkQuery(value) {
  const features = cjkFeatures(value);
  if (features.bigrams.size < 2) return null;
  return { chars: features.chars, bigrams: [...features.bigrams] };
}

function normalizeQueries(values) {
  const queries = [];
  const seen = new Set();

  for (const value of values) {
    const query = sanitizeRemoteText(value);
    if (!query) continue;
    const key = normalizeText(query);
    if (!key) {
      throw resolverError("invalid_arguments", "A --query value has no searchable text");
    }
    if (seen.has(key)) continue;
    seen.add(key);
    queries.push(query);
  }

  if (queries.length === 0) {
    throw resolverError("invalid_arguments", "--query is required");
  }
  if (queries.length > MAX_QUERIES) {
    throw resolverError("invalid_arguments", `--query may contain at most ${MAX_QUERIES} unique values`);
  }
  return queries;
}

function boundedInteger(value, name, fallback, minimum, maximum) {
  const number = value === undefined ? fallback : Number(value);
  if (!Number.isInteger(number) || number < minimum || number > maximum) {
    throw resolverError(
      "invalid_arguments",
      `${name} must be an integer from ${minimum} to ${maximum}`,
    );
  }
  return number;
}

function normalizeSiteUrl(value) {
  let url;
  try {
    url = new URL(String(value));
  } catch {
    throw resolverError("invalid_site_url", "site URL must be a valid HTTP(S) URL");
  }
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    throw resolverError("invalid_site_url", "site URL must use http or https without credentials");
  }
  url.search = "";
  url.hash = "";
  url.pathname = url.pathname.replace(/\/+$/, "") || "/";
  return url.toString().replace(/\/$/, "");
}

function configuredSiteUrl(options) {
  const value = options.siteUrl || process.env.IOSHUB_SITE_URL || loadConfig().siteUrl;
  if (!value) {
    throw resolverError("invalid_config", "iOSHUB site URL is missing from bundled config");
  }
  return normalizeSiteUrl(value);
}

function isHttpUrl(value) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function validateIndex(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw resolverError("invalid_index", "Index response is not a JSON object");
  }
  if (payload.schemaVersion !== 1) {
    throw resolverError("invalid_index", "Index schemaVersion must be 1");
  }
  if (!isHttpUrl(payload.siteUrl)) {
    throw resolverError("invalid_index", "Index siteUrl is invalid");
  }
  if (typeof payload.generatedAt !== "string" || !payload.generatedAt) {
    throw resolverError("invalid_index", "Index generatedAt is missing");
  }
  if (!Array.isArray(payload.entries) || payload.entries.length === 0) {
    throw resolverError("invalid_index", "Index entries must be a non-empty array");
  }
  if (payload.count !== payload.entries.length) {
    throw resolverError("invalid_index", "Index count does not match entries.length");
  }

  const ids = new Set();
  for (const entry of payload.entries) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw resolverError("invalid_index", "Index contains an invalid entry");
    }
    if (typeof entry.id !== "string" || !entry.id || ids.has(entry.id)) {
      throw resolverError("invalid_index", "Index contains a missing or duplicate entry id");
    }
    ids.add(entry.id);
    for (const key of ["name", "zh", "summary", "url", "urlEn"]) {
      if (typeof entry[key] !== "string" || !entry[key]) {
        throw resolverError("invalid_index", `Entry ${entry.id} is missing ${key}`);
      }
    }
    if (!isHttpUrl(entry.url) || !isHttpUrl(entry.urlEn)) {
      throw resolverError("invalid_index", `Entry ${entry.id} has an invalid URL`);
    }
  }

  return payload;
}

async function fetchIndex(siteUrl, timeout) {
  const indexUrl = `${siteUrl}/${INDEX_FILE}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(indexUrl, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw resolverError(
        "index_fetch_failed",
        `Index returned HTTP ${response.status} from ${indexUrl}`,
      );
    }
    try {
      return await response.json();
    } catch {
      throw resolverError("invalid_index", "Index response is not valid JSON");
    }
  } catch (error) {
    if (error.name === "AbortError") {
      throw resolverError("request_timeout", `Index request exceeded ${timeout} ms`);
    }
    if (error.code) throw error;
    throw resolverError("index_fetch_failed", `Could not fetch index: ${error.message}`);
  } finally {
    clearTimeout(timer);
  }
}

function stringList(value) {
  return Array.isArray(value)
    ? value.filter((item) => typeof item === "string" && item.trim())
    : [];
}

function addField(fields, label, value, weight) {
  if (typeof value !== "string" || !value.trim()) return;
  const text = normalizeText(value);
  if (text) fields.push({ label, text, weight });
}

function addFields(fields, label, values, weight) {
  for (const value of stringList(values)) addField(fields, label, value, weight);
}

function buildSearchFields(entry) {
  const fields = [];
  addField(fields, "id", entry.id, FIELD_WEIGHTS.id);
  addField(fields, "name", entry.name, FIELD_WEIGHTS.name);
  addField(fields, "zh", entry.zh, FIELD_WEIGHTS.zh);

  const aliases = stringList(entry.aliases);
  if (aliases.length) {
    addFields(fields, "aliases", aliases, FIELD_WEIGHTS.aliases);
  } else {
    addFields(fields, "aliases", entry.aliasesZh, FIELD_WEIGHTS.aliases);
    addFields(fields, "aliases", entry.aliasesEn, FIELD_WEIGHTS.aliases);
  }

  addFields(fields, "tags", entry.tags, FIELD_WEIGHTS.tags);
  addField(fields, "summary", entry.summary, FIELD_WEIGHTS.summary);
  addField(fields, "summaryEn", entry.summaryEn, FIELD_WEIGHTS.summaryEn);
  addField(fields, "quote", entry.quote, FIELD_WEIGHTS.quote);
  addField(fields, "quoteEn", entry.quoteEn, FIELD_WEIGHTS.quoteEn);
  addField(fields, "sub", entry.sub, FIELD_WEIGHTS.sub);
  addField(fields, "subEn", entry.subEn, FIELD_WEIGHTS.subEn);
  addField(fields, "category", entry.category, FIELD_WEIGHTS.category);

  for (const state of Array.isArray(entry.states) ? entry.states : []) {
    if (!state || typeof state !== "object") continue;
    addField(fields, "states.name", state.name, FIELD_WEIGHTS.stateName);
    addField(fields, "states.zh", state.zh, FIELD_WEIGHTS.stateZh);
    addField(fields, "states.nameEn", state.nameEn, FIELD_WEIGHTS.stateNameEn);
    addField(fields, "states.desc", state.desc, FIELD_WEIGHTS.stateDesc);
    addField(fields, "states.descEn", state.descEn, FIELD_WEIGHTS.stateDescEn);
    addField(fields, "states.swiftui", state.swiftui, FIELD_WEIGHTS.stateCode);
    addField(fields, "states.uikit", state.uikit, FIELD_WEIGHTS.stateCode);
  }

  for (const api of Array.isArray(entry.api) ? entry.api : []) {
    if (!api || typeof api !== "object") continue;
    addField(fields, "api.term", api.term, FIELD_WEIGHTS.apiTerm);
    addField(fields, "api.termEn", api.termEn, FIELD_WEIGHTS.apiTermEn);
    addField(fields, "api.note", api.note, FIELD_WEIGHTS.apiNote);
    addField(fields, "api.noteEn", api.noteEn, FIELD_WEIGHTS.apiNoteEn);
    addField(fields, "api.swiftui", api.swiftui, FIELD_WEIGHTS.apiCode);
    addField(fields, "api.uikit", api.uikit, FIELD_WEIGHTS.apiCode);
  }

  return fields;
}

function approximateCjkStrength(text, cjkQuery) {
  if (!cjkQuery) return 0;
  const features = cjkFeatures(text);
  if (features.bigrams.size < 2) return 0;

  let bigramHits = 0;
  for (const bigram of cjkQuery.bigrams) {
    if (features.bigrams.has(bigram)) bigramHits += 1;
  }
  if (bigramHits < 2) return 0;

  let charHits = 0;
  for (const char of cjkQuery.chars) {
    if (features.chars.has(char)) charHits += 1;
  }
  const charCoverage = charHits / cjkQuery.chars.size;
  if (charCoverage < 0.6) return 0;

  const bigramCoverage = bigramHits / cjkQuery.bigrams.length;
  return Math.min(0.58, 0.26 + bigramCoverage * 0.28 + charCoverage * 0.16);
}

function matchStrength(text, query, tokens, label, cjkQuery) {
  if (!text || !query) return 0;
  if (text === query) return 1;
  if (text.startsWith(query)) return query.length >= 2 ? 0.92 : 0.8;
  if (text.includes(query)) return 0.82;
  if (query.length >= 2 && text.length >= 2 && query.includes(text)) {
    const fieldCarriesQualifier = ["aliases", "tags", "states.name", "states.zh"].includes(label)
      || ["api.term", "api.termEn"].includes(label);
    return fieldCarriesQualifier ? 0.48 : 0.24;
  }

  if (tokens.length > 1) {
    const hits = tokens.reduce((count, token) => count + (text.includes(token) ? 1 : 0), 0);
    if (hits === tokens.length) return 0.62;
    if (hits > 0) return 0.16 * (hits / tokens.length);
  }

  return approximateCjkStrength(text, cjkQuery);
}

function compactCandidate(match) {
  return {
    id: match.entry.id,
    platform: match.entry.platform ?? "ios",
    name: match.entry.name,
    zh: match.entry.zh,
    summary: match.entry.summary,
    url: match.entry.url,
    urlEn: match.entry.urlEn,
    score: match.score,
    matched: match.matched,
  };
}

function fullCandidate(match) {
  const { entry } = match;
  return {
    id: entry.id,
    platform: entry.platform ?? "ios",
    name: entry.name,
    zh: entry.zh,
    aliases: stringList(entry.aliases),
    aliasesEn: stringList(entry.aliasesEn),
    quote: entry.quote,
    quoteEn: entry.quoteEn ?? null,
    summary: entry.summary,
    summaryEn: entry.summaryEn ?? null,
    category: entry.category,
    sub: entry.sub ?? "",
    subEn: entry.subEn ?? "",
    tags: stringList(entry.tags),
    states: Array.isArray(entry.states) ? entry.states : [],
    api: Array.isArray(entry.api) ? entry.api : [],
    url: entry.url,
    urlEn: entry.urlEn,
    score: match.score,
    matched: match.matched,
  };
}

function searchIndex(query, searchableEntries, limit, compact) {
  const normalizedQuery = normalizeText(query);
  const tokens = normalizedQuery.split(" ").filter(Boolean);
  const cjkQuery = createCjkQuery(normalizedQuery);
  const matches = [];

  for (const item of searchableEntries) {
    const allText = item.allText;
    const scored = [];

    for (const field of item.fields) {
      const strength = matchStrength(field.text, normalizedQuery, tokens, field.label, cjkQuery);
      if (!strength) continue;
      scored.push({
        label: field.label,
        strength,
        points: field.weight * strength,
      });
    }

    if (scored.length === 0) continue;
    scored.sort((a, b) => b.points - a.points || b.strength - a.strength);

    let rawScore = 0;
    scored.forEach((field, index) => {
      if (index === 0) rawScore += field.points;
      else if (index < 3) rawScore += field.points * 0.25;
      else if (index < 6) rawScore += field.points * 0.08;
    });

    if (allText.includes(normalizedQuery)) {
      rawScore += tokens.length > 1 ? 18 : 12;
    } else if (tokens.length > 1) {
      const covered = tokens.every((token) => allText.includes(token));
      if (covered) rawScore += 10;
    }

    const score = Math.min(100, Math.round(rawScore * 10) / 10);
    if (score < 6) continue;

    const matched = [...new Set(scored.filter((field) => field.strength >= 0.2).map((field) => field.label))]
      .slice(0, 6);

    matches.push({
      entry: item.entry,
      score,
      matched,
      exact: scored[0]?.strength === 1 ? 1 : 0,
      phrase: scored[0]?.strength >= 0.82 ? 1 : 0,
    });
  }

  matches.sort(
    (a, b) =>
      b.score - a.score ||
      b.exact - a.exact ||
      b.phrase - a.phrase ||
      a.entry.name.length - b.entry.name.length ||
      a.entry.name.localeCompare(b.entry.name),
  );

  return matches.slice(0, limit).map(compact ? compactCandidate : fullCandidate);
}

async function resolve(options) {
  const queries = normalizeQueries(options.queries);
  const limit = boundedInteger(options.limit, "--limit", DEFAULT_LIMIT, 1, 5);
  const timeout = boundedInteger(options.timeout, "--timeout", DEFAULT_TIMEOUT, 1000, 60000);
  const siteUrl = configuredSiteUrl(options);
  const index = validateIndex(await fetchIndex(siteUrl, timeout));
  const compact = Boolean(options.compact);

  const searchableEntries = index.entries.map((entry) => {
    const fields = buildSearchFields(entry);
    return {
      entry,
      fields,
      allText: fields.map((field) => field.text).join(" "),
    };
  });

  const results = queries.map((query) => {
    const candidates = searchIndex(query, searchableEntries, limit, compact);
    return { query, count: candidates.length, candidates };
  });

  const base = {
    ok: true,
    source: "ioshub",
    schemaVersion: index.schemaVersion,
    siteUrl: index.siteUrl,
    generatedAt: index.generatedAt,
    mode: compact ? "compact" : "full",
  };

  if (results.length === 1) return { ...base, ...results[0] };
  return { ...base, queries, results };
}

async function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (error) {
    fail(error.code || "invalid_arguments", error.message);
    return;
  }

  if (parsed.options.help) {
    process.stdout.write(HELP);
    return;
  }
  if (parsed.command !== "resolve") {
    fail("unknown_command", `Unknown command: ${parsed.command}`);
    return;
  }

  try {
    output(await resolve(parsed.options));
  } catch (error) {
    const code = error.code || (error.name === "AbortError" ? "request_timeout" : "resolver_failed");
    fail(code, error.message || "iOSHUB resolver failed");
  }
}

await main();
