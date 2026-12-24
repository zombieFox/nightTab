import { state } from '../state';

import { imageStore } from '../../utility/store';

import './index.css';

// Pictures from this computer. The background address holds "local:id", the
// picture itself is kept in IndexedDB which has far more room than localStorage.

const PREFIX = 'local:';

const TOKEN = /local:[a-z0-9-]+/g;

const LONGEST_SIDE = 3840;

const LARGE_FILE = 3 * 1024 * 1024;

const localImage = {};

const address = {};

// kept as plain bytes, Safari can not keep a Blob in a private window
const keep = async (id, blob) => imageStore.set(id, { type: blob.type, bytes: await blob.arrayBuffer() });

const read = async (id) => {

  const item = await imageStore.get(id);

  return item ? new Blob([item.bytes], { type: item.type }) : false;

};

localImage.is = (item) => item.startsWith(PREFIX);

localImage.id = () => PREFIX + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);

// a photo straight from a camera is larger than any screen
const shrink = async (file) => {

  if (file.size <= LARGE_FILE || !/^image\/(jpeg|png|webp|heic|heif)$/.test(file.type)) { return file; }

  try {

    const picture = await createImageBitmap(file);

    const scale = Math.min(1, LONGEST_SIDE / Math.max(picture.width, picture.height));

    const canvas = document.createElement('canvas');

    canvas.width = Math.round(picture.width * scale);

    canvas.height = Math.round(picture.height * scale);

    canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);

    const smaller = await new Promise((resolve) => { canvas.toBlob(resolve, 'image/jpeg', 0.9); });

    return (smaller && smaller.size < file.size) ? smaller : file;

  } catch (error) {

    return file;

  }

};

// check that the browser can show it before keeping it
const readable = (blob) => new Promise((resolve) => {

  const url = URL.createObjectURL(blob);

  const image = new Image();

  const done = (result) => {
    URL.revokeObjectURL(url);
    resolve(result);
  };

  image.onload = () => { done(true); };

  image.onerror = () => { done(false); };

  image.src = url;

});

localImage.add = async (file) => {

  if (!await readable(file)) { throw new Error('not a picture: ' + file.name); }

  const id = localImage.id();

  await keep(id, await shrink(file));

  if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(() => {}); }

  return id;

};

localImage.url = async (id) => {

  if (!address[id]) {

    const blob = await read(id);

    if (!blob) { return false; }

    address[id] = URL.createObjectURL(blob);

  }

  return address[id];

};

localImage.list = (string) => [...new Set((string || '').match(TOKEN) || [])];

localImage.remove = async (id) => {

  if (address[id]) {
    URL.revokeObjectURL(address[id]);
    delete address[id];
  }

  // a saved theme can still use it
  if (!JSON.stringify(state.get.current().theme).includes(id)) { await imageStore.remove(id); }

};

localImage.clear = () => imageStore.clear();

// pictures travel inside of an exported backup
localImage.pack = async (string) => {

  const all = {};

  for (const id of localImage.list(string)) {

    const blob = await read(id);

    if (blob) {
      all[id] = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => { resolve(reader.result); };
        reader.onerror = () => { reject(reader.error); };
        reader.readAsDataURL(blob);
      });
    }

  }

  return all;

};

localImage.unpack = async (all) => {

  for (const [id, string] of Object.entries(all)) {

    const part = /^data:(image\/[a-z0-9.+-]+);base64,([a-zA-Z0-9+/=]+)$/.exec(string);

    if (part && /^local:[a-z0-9-]+$/.test(id)) {
      await keep(id, new Blob([Uint8Array.from(atob(part[2]), (item) => item.charCodeAt(0))], { type: part[1] }));
    }

  }

};

export { localImage };
