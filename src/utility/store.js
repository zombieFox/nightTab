// Keeps larger things outside of localStorage. Uses the extension storage when
// there is one, which survives clearing website data, otherwise IndexedDB.

const DATABASE = 'nightTabStore';

const TABLE = 'item';

const extensionStorage = () => {

  const api = (typeof browser !== 'undefined') ? browser : (typeof chrome !== 'undefined') ? chrome : null;

  return (api && api.storage && api.storage.local) ? api.storage.local : null;

};

const database = (name) => {

  let connection = null;

  const open = () => {

    if (!connection) {

      connection = new Promise((resolve, reject) => {

        const request = window.indexedDB.open(name, 1);

        request.onupgradeneeded = () => { request.result.createObjectStore(TABLE); };

        request.onsuccess = () => { resolve(request.result); };

        request.onerror = () => { reject(request.error); };

      });

      connection.catch(() => { connection = null; });

    }

    return connection;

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

  return {
    get: (key) => run('readonly', (table) => table.get(key)),
    set: (key, value) => run('readwrite', (table) => table.put(value, key)),
    remove: (key) => run('readwrite', (table) => table.delete(key)),
    clear: () => run('readwrite', (table) => table.clear())
  };

};

const general = database(DATABASE);

// pictures are too large for the extension storage
export const imageStore = database('nightTabImage');

export const store = {
  get: async (key) => {

    const storage = extensionStorage();

    if (storage) { return (await storage.get(key))[key]; }

    return general.get(key);

  },
  set: async (key, value) => {

    const storage = extensionStorage();

    if (storage) { return storage.set({ [key]: value }); }

    return general.set(key, value);

  },
  remove: async (key) => {

    const storage = extensionStorage();

    if (storage) { return storage.remove(key); }

    return general.remove(key);

  }
};
