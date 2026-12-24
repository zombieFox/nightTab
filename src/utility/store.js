// Keeps larger things outside of localStorage. Uses the extension storage when
// there is one, which survives clearing website data, otherwise IndexedDB.

const DATABASE = 'nightTabStore';

const TABLE = 'item';

const extensionStorage = () => {

  const api = (typeof browser !== 'undefined') ? browser : (typeof chrome !== 'undefined') ? chrome : null;

  return (api && api.storage && api.storage.local) ? api.storage.local : null;

};

let database = null;

const open = () => {

  if (!database) {

    database = new Promise((resolve, reject) => {

      const request = window.indexedDB.open(DATABASE, 1);

      request.onupgradeneeded = () => { request.result.createObjectStore(TABLE); };

      request.onsuccess = () => { resolve(request.result); };

      request.onerror = () => { reject(request.error); };

    });

    database.catch(() => { database = null; });

  }

  return database;

};

const run = async (mode, action) => {

  const db = await open();

  return new Promise((resolve, reject) => {

    const transaction = db.transaction(TABLE, mode);

    const request = action(transaction.objectStore(TABLE));

    transaction.oncomplete = () => { resolve(request.result); };

    transaction.onerror = () => { reject(transaction.error); };

    transaction.onabort = () => { reject(transaction.error); };

  });

};

export const store = {
  get: async (key) => {

    const storage = extensionStorage();

    if (storage) { return (await storage.get(key))[key]; }

    return run('readonly', (table) => table.get(key));

  },
  set: async (key, value) => {

    const storage = extensionStorage();

    if (storage) { return storage.set({ [key]: value }); }

    return run('readwrite', (table) => table.put(value, key));

  },
  remove: async (key) => {

    const storage = extensionStorage();

    if (storage) { return storage.remove(key); }

    return run('readwrite', (table) => table.delete(key));

  }
};
