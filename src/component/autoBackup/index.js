import { message } from '../message';

import { state } from '../state';
import { data } from '../data';

import { Modal } from '../modal';

import { node } from '../../utility/node';
import { complexNode } from '../../utility/complexNode';
import { store } from '../../utility/store';

import { APP_NAME } from '../../constant';

import './index.css';

const INDEX = 'autoBackupIndex';

const COPY = 'autoBackupCopy-';

// set while a setup is missing, so the offer to restore is not lost with the tab
const MISSING = APP_NAME + 'Missing';

// one copy for each day nightTab changed, and a few from just before a restore or reset
const LIMIT = { daily: 7, safety: 3 };

const autoBackup = {};

// things that change without the setup changing
const fingerprint = (setup) => {

  const { menu, modal, search, layout, header, bookmark, group, todo, ...rest } = setup.state;

  const string = JSON.stringify([
    rest,
    { ...layout, breakpoint: null },
    { ...header, edit: null },
    { ...bookmark, edit: null, add: null },
    { ...group, edit: null, add: null, tab: { ...group.tab, active: null } },
    { ...todo, open: null },
    setup.bookmark
  ], (key, value) => (key === 'searchMatch' ? undefined : value));

  let hash = 5381;

  for (let i = 0; i < string.length; i++) {
    hash = ((hash * 33) ^ string.charCodeAt(i)) >>> 0;
  }

  return hash + '-' + string.length;

};

// two tabs can open at the same time
const oneAtATime = (action) => {
  return (navigator.locks) ? navigator.locks.request(APP_NAME + 'AutoBackup', action) : action();
};

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

const parse = (string) => {
  try { return JSON.parse(string); } catch (error) { return null; }
};

autoBackup.list = async () => (await store.get(INDEX)) || [];

autoBackup.read = (id) => store.get(COPY + id);

autoBackup.take = ({ type = 'daily' } = {}) => oneAtATime(async () => {

  const current = data.get(APP_NAME);

  const setup = parse(current);

  if (!state.get.current().autoBackup.active || data.get(MISSING) || !setup || !setup.state || !setup.bookmark) { return false; }

  let index = await autoBackup.list();

  const print = fingerprint(setup);

  if (index.length > 0 && index[0].print === print) { return false; }

  const now = Date.now();

  const copy = {
    id: now + '-' + Math.random().toString(36).slice(2, 8),
    time: now,
    type: type,
    version: setup.version,
    count: setup.bookmark.reduce((total, item) => total + item.items.length, 0),
    print: print
  };

  let drop = [];

  const keep = (condition) => {
    drop = drop.concat(index.filter((item) => !condition(item)));
    index = index.filter(condition);
  };

  // today's copy follows today's changes, unless nightTab was updated in between
  if (type === 'daily') {
    keep((item) => !(item.type === 'daily' && item.version === copy.version && sameDay(item.time, now)));
  }

  index.unshift(copy);

  Object.keys(LIMIT).forEach((name) => {
    const allowed = index.filter((item) => item.type === name).slice(0, LIMIT[name]);
    keep((item) => item.type !== name || allowed.includes(item));
  });

  // when storage is full make room by dropping the oldest copies
  for (;;) {
    try {
      await store.set(COPY + copy.id, current);
      break;
    } catch (error) {
      const oldest = index[index.length - 1];

      if (oldest === copy) { throw error; }

      index.pop();

      await store.set(INDEX, index.filter((item) => item !== copy));

      await store.remove(COPY + oldest.id);
    }
  }

  await store.set(INDEX, index);

  for (const item of drop) { await store.remove(COPY + item.id); }

  return true;

});

// a copy that can not be made should never stop what the user asked for
autoBackup.safety = () => {

  data.save.flush();

  return Promise.race([
    autoBackup.take({ type: 'safety' }).catch((error) => { console.error('backup failed', error); }),
    new Promise((resolve) => { setTimeout(resolve, 3000); })
  ]);

};

autoBackup.clear = () => oneAtATime(async () => {

  const index = await autoBackup.list();

  await store.remove(INDEX);

  for (const item of index) { await store.remove(COPY + item.id); }

});

autoBackup.date = (time) => {

  const language = message.language.current().replace('_', '-');

  return new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(time));

};

autoBackup.count = (item) => `${item.count} ${message.get(item.count === 1 ? 'autoBackupBookmark' : 'autoBackupBookmarks')}`;

autoBackup.offer = async () => {

  const index = await autoBackup.list();

  const copy = index[0];

  const setup = copy && await autoBackup.read(copy.id);

  if (!setup) {
    data.remove(MISSING);
    return;
  }

  // the new setup of today must not take the place of this copy
  copy.type = 'safety';

  await store.set(INDEX, index);

  const offerModal = new Modal({
    heading: message.get('autoBackupOfferHeading'),
    content: node('div', [
      complexNode({ tag: 'p', text: message.get('autoBackupOfferPara1') }),
      complexNode({ tag: 'p', text: `${autoBackup.date(copy.time)}, ${autoBackup.count(copy)}` }),
      complexNode({ tag: 'p', text: message.get('autoBackupOfferPara2') })
    ]),
    successText: message.get('autoBackupOfferSuccessText'),
    cancelText: message.get('autoBackupOfferCancelText'),
    width: 'small',
    successAction: () => {
      data.import.apply(setup);
      data.remove(MISSING);
    },
    cancelAction: () => { data.remove(MISSING); }
  });

  offerModal.open();

};

autoBackup.missing = () => { data.set(MISSING, 'true'); };

autoBackup.init = () => {

  if (data.get(MISSING)) {

    autoBackup.offer().catch((error) => { console.error('backup not found', error); });

  } else {

    // wait until the page has been drawn
    setTimeout(() => {
      autoBackup.take().catch((error) => { console.error('backup failed', error); });
    }, 1500);

  }

};

export { autoBackup };
