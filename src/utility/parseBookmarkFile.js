import { trimString } from './trimString';

// Reads the bookmark file every browser can export. Returns a list of folders,
// each with the bookmarks directly inside of it.
export const parseBookmarkFile = (string) => {

  const page = new DOMParser().parseFromString(string, 'text/html');

  const all = [];

  const folder = new Map();

  // names are shown as HTML in some places
  const clean = (text) => trimString((text || '').replace(/[<>]/g, '').replace(/\s+/g, ' '));

  const heading = (list) => {

    let item = list && list.previousElementSibling;

    while (item && item.tagName !== 'H3' && item.tagName !== 'H1') { item = item.previousElementSibling; }

    return item ? clean(item.textContent) : '';

  };

  page.querySelectorAll('a[href]').forEach((item) => {

    const url = trimString(item.getAttribute('href'));

    // leaves out scripts and links which only work inside of one browser
    if (!/^(https?|ftp|mailto|tel):/i.test(url)) { return; }

    const list = item.closest('dl');

    if (!folder.has(list)) {
      folder.set(list, { name: heading(list), items: [] });
      all.push(folder.get(list));
    }

    folder.get(list).items.push({ name: clean(item.textContent) || url.replace(/^\w+:(\/\/)?(www\.)?/i, '').replace(/\/$/, ''), url: url });

  });

  return all;

};
