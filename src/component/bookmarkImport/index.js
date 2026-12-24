import { message } from '../message';

import { state } from '../state';
import { data } from '../data';
import { menu } from '../menu';
import { layout } from '../layout';
import { bookmark } from '../bookmark';
import { groupAndBookmark } from '../groupAndBookmark';
import { autoBackup } from '../autoBackup';

import { Modal } from '../modal';
import { StagedBookmark } from '../stagedBookmark';
import { StagedGroup } from '../stagedGroup';

import { Control_checkbox } from '../control/checkbox';

import { node } from '../../utility/node';
import { complexNode } from '../../utility/complexNode';
import { parseBookmarkFile } from '../../utility/parseBookmarkFile';

import './index.css';

// more than this makes a new tab slow to open, so nothing is chosen in advance
const MANY = 150;

const bookmarkImport = {};

bookmarkImport.group = (folder) => {

  const newGroup = new StagedGroup().group;

  newGroup.name.text = folder.name;

  newGroup.items = folder.items.map((item, i) => {

    const link = new StagedBookmark().link;

    link.url = item.url;

    link.display.name.text = item.name.length > 60 ? item.name.slice(0, 60).trim() + '…' : item.name;

    link.display.visual.letter.text = [...item.name.replace(/[^\p{L}\p{N}]/gu, '')].slice(0, 2).join('').toUpperCase();

    link.color.opacity = state.get.current().theme.bookmark.item.opacity;

    link.border = state.get.current().theme.bookmark.item.border;

    link.timestamp = Date.now() + i;

    return link;

  });

  return newGroup;

};

bookmarkImport.add = async (all) => {

  if (all.length === 0) { return; }

  await autoBackup.safety();

  all.forEach((folder) => { bookmark.all.push(bookmarkImport.group(folder)); });

  layout.area.assemble();

  groupAndBookmark.render();

  data.save.flush();

};

bookmarkImport.render = (all) => {

  const total = all.reduce((count, folder) => count + folder.items.length, 0);

  const choice = {};

  const list = node('div|class:bookmark-import-list');

  all.forEach((folder, i) => {

    choice['folder' + i] = total <= MANY;

    const control = new Control_checkbox({
      object: choice,
      id: 'bookmark-import-' + i,
      path: 'folder' + i,
      labelText: 'Folder',
      description: 'Count'
    });

    const text = control.label.querySelectorAll('.label-block-item');

    folder.name = folder.name || message.get('bookmarkImportUnnamed');

    text[0].textContent = folder.name;

    text[1].textContent = autoBackup.count({ count: folder.items.length });

    list.appendChild(control.wrap());

  });

  const importModal = new Modal({
    heading: message.get('bookmarkImportHeading'),
    content: node('div', [
      complexNode({ tag: 'p', text: message.get(total <= MANY ? 'bookmarkImportPara1' : 'bookmarkImportParaMany') }),
      list
    ]),
    successText: message.get('bookmarkImportSuccessText'),
    cancelText: message.get('bookmarkImportCancelText'),
    width: 'small',
    successAction: () => { bookmarkImport.add(all.filter((folder, i) => choice['folder' + i])); }
  });

  menu.close();

  importModal.open();

};

bookmarkImport.file = async (file, feedback) => {

  const all = parseBookmarkFile(await file.text());

  data.feedback.clear.render(feedback);

  if (all.length > 0) {
    bookmarkImport.render(all);
  } else {
    feedback.appendChild(complexNode({ tag: 'p', text: message.get('bookmarkImportFail'), attr: [{ key: 'class', value: 'small muted' }] }));
    feedback.appendChild(complexNode({ tag: 'p', text: file.name }));
    data.feedback.animation.set.render(feedback, 'is-shake');
  }

};

export { bookmarkImport };
