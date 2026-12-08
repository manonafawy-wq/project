// Merged content layer: static datasets + admin-created records from
// IndexedDB. Reads return a uniform shape for each content type so
// public views render both seamlessly.
import contentStore from "./store/idb.js";
import { RESOURCES } from "./data/resources.js";
import { DATABASES } from "./data/databases.js";
import { TOOLS } from "./data/tools.js";
import { OPPORTUNITIES } from "./data/opportunities.js";

const STATIC_SETS = {
  resource: RESOURCES,
  database: DATABASES,
  tool: TOOLS,
  opportunity: OPPORTUNITIES,
};

// Normalize a static entry to a record-like shape.
function normalizeStatic(type, entry) {
  return {
    ...entry,
    __type: type,
    __source: "static",
    __status: "published",
    __updatedAt: entry.verified || null,
  };
}

// Normalize an admin record (already has type, status, updatedAt, id).
function normalizeAdmin(record) {
  return { ...record, __type: record.type, __source: "admin", __status: record.status || "draft", __updatedAt: record.updatedAt || null };
}

export async function getMerged(type, lang = "ar") {
  const staticList = (STATIC_SETS[type] || []).map((entry) => normalizeStatic(type, entry));
  let adminList = [];
  try {
    const records = await contentStore.listRecords(type);
    adminList = records.map(normalizeAdmin);
  } catch {
    // IndexedDB unavailable (private mode etc.) — fall back to static only.
  }
  // Admin records with same id override statics (owner edits).
  const adminIds = new Set(adminList.map((r) => r.id));
  const merged = [...staticList.filter((s) => !adminIds.has(s.id)), ...adminList];
  // Only published admin content is public.
  return merged.filter((m) => m.__source === "static" || m.__status === "published");
}

export async function getAllForAdmin(type) {
  const staticList = (STATIC_SETS[type] || []).map((entry) => normalizeStatic(type, entry));
  let adminList = [];
  try {
    const records = await contentStore.listRecords(type);
    adminList = records.map(normalizeAdmin);
  } catch {}
  const adminIds = new Set(adminList.map((r) => r.id));
  return [...staticList.filter((s) => !adminIds.has(s.id)), ...adminList];
}

export async function getMergedGlossary() {
  // Glossary terms come from admin records only (static terms are
  // hard-coded in the dictionaries view for now).
  try {
    const records = await contentStore.listRecords("glossary");
    return records.filter((r) => (r.status || "draft") === "published");
  } catch {
    return [];
  }
}

// Opportunity-specific merged getter that filters by publish status.
export async function getMergedOpportunities() {
  return getMerged("opportunity");
}

export async function findMerged(type, id) {
  const all = await getMerged(type);
  return all.find((item) => item.id === id) || null;
}
