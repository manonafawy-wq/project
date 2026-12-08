// IndexedDB wrapper for user content: admin-managed records, recent
// pages, and settings. All data is LOCAL ONLY — it does not sync
// across devices, and nothing here is a substitute for a backend.
const DB_NAME = "yourguide-db";
const DB_VERSION = 1;

let dbPromise = null;

function openDB() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("records")) {
          const records = db.createObjectStore("records", { keyPath: "id" });
          records.createIndex("type", "type", { unique: false });
          records.createIndex("status", "status", { unique: false });
        }
        if (!db.objectStoreNames.contains("recent")) {
          db.createObjectStore("recent", { keyPath: "path" });
        }
        if (!db.objectStoreNames.contains("settings")) {
          db.createObjectStore("settings", { keyPath: "key" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  return dbPromise;
}

function tx(storeName, mode, fn) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, mode);
        const store = transaction.objectStore(storeName);
        const result = fn(store);
        transaction.oncomplete = () => resolve(result?.result !== undefined ? result.result : result);
        transaction.onerror = () => reject(transaction.error);
      })
  );
}

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

const RECORD_TYPES = ["resource", "database", "tool", "opportunity", "glossary", "course", "announcement"];
const RECORD_STATUSES = ["draft", "published", "archived"];

const contentStore = {
  RECORD_TYPES,
  RECORD_STATUSES,

  // --- admin records CRUD ---
  async listRecords(type) {
    const all = await tx("records", "readonly", (store) => store.getAll());
    return type ? all.filter((r) => r.type === type) : all;
  },

  async getRecord(id) {
    return tx("records", "readonly", (store) => store.get(id)).then((r) => r || null);
  },

  async putRecord(record) {
    return tx("records", "readwrite", (store) => store.put(record));
  },

  async deleteRecord(id) {
    return tx("records", "readwrite", (store) => store.delete(id));
  },

  async bulkPutRecords(records) {
    return openDB().then(
      (db) =>
        new Promise((resolve, reject) => {
          const transaction = db.transaction("records", "readwrite");
          const store = transaction.objectStore("records");
          records.forEach((r) => store.put(r));
          transaction.oncomplete = () => resolve(records.length);
          transaction.onerror = () => reject(transaction.error);
        })
    );
  },

  // --- recent pages ---
  async addRecent(entry) {
    return tx("recent", "readwrite", (store) => store.put(entry));
  },

  async listRecent(limit = 10) {
    const all = await tx("recent", "readonly", (store) => store.getAll());
    return all.sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, limit);
  },

  // --- settings (offline notice ack, etc.) ---
  async getSetting(key) {
    const value = await tx("settings", "readonly", (store) => store.get(key));
    return value ? value.value : null;
  },

  async setSetting(key, value) {
    return tx("settings", "readwrite", (store) => store.put({ key, value }));
  },

  requestToPromise,
};

export default contentStore;
export { RECORD_TYPES, RECORD_STATUSES };
