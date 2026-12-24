import { message } from '../message';

import { state } from '../state';
import { data } from '../data';
import { bookmark } from '../bookmark';
import { group } from '../group';

import { node } from '../../utility/node';
import { complexNode } from '../../utility/complexNode';
import { trimString } from '../../utility/trimString';
import { clearChildNode } from '../../utility/clearChildNode';

import './index.css';

const groupTab = {};

groupTab.element = node('div|class:group-tab');

groupTab.element.setAttribute('role', 'tablist');

// the Group being looked at, so the same tab stays open when Groups are moved
groupTab.current = null;

groupTab.active = () => state.get.current().group.tab.show && !state.get.current().search && bookmark.all.length > 0;

// Groups with the same tab name share a tab
groupTab.list = () => {

  const list = [];

  bookmark.all.forEach((item, i) => {

    const page = trimString(item.page || '');

    const existing = page && list.find((tab) => tab.page === page);

    if (existing) {
      existing.group.push(i);
    } else {
      list.push({
        page: page,
        name: page || trimString(item.name.text || '') || `${message.get('groupTabUnnamed')} ${i + 1}`,
        group: [i]
      });
    }

  });

  return list;

};

groupTab.index = (list = groupTab.list()) => {

  const found = list.findIndex((tab) => tab.group.some((i) => bookmark.all[i] === groupTab.current));

  return (found > -1) ? found : Math.min(Math.max(0, state.get.current().group.tab.active || 0), list.length - 1);

};

// the first Group of the open tab
groupTab.group = () => {

  const list = groupTab.list();

  return list[groupTab.index(list)].group[0];

};

groupTab.select = (item) => { groupTab.current = item; };

groupTab.render = () => {

  const active = groupTab.active();

  const list = active ? groupTab.list() : [];

  const index = active ? groupTab.index(list) : 0;

  if (active) {
    state.get.current().group.tab.active = index;

    groupTab.current = bookmark.all[list[index].group[0]];
  }

  group.area.current.forEach((item, i) => {

    const show = !active || list[index].group.includes(i);

    item.element.group.classList.toggle('is-group-tab-hidden', !show);

    // the tab already shows the name
    item.element.group.classList.toggle('is-group-tab-name', active && !list[index].page);

  });

  bookmark.tile.current.forEach((item) => {

    if (item.video) {
      const position = item.data.position.origin.group;

      if (active && !list[index].group.includes(position)) {
        item.video.pause();
      } else if (active && !bookmark.all[position].collapse) {
        item.video.play();
      }
    }

  });

  clearChildNode(groupTab.element);

  if (!active) {
    groupTab.element.remove();
    return;
  }

  const open = (i, focus) => {

    groupTab.select(bookmark.all[list[i].group[0]]);

    groupTab.render();

    if (focus) { groupTab.element.children[i].focus(); }

    data.save();

  };

  list.forEach((tab, i) => {

    const button = complexNode({ tag: 'button', text: tab.name, attr: [{ key: 'class', value: 'button button-line group-tab-item' }, { key: 'type', value: 'button' }] });

    button.setAttribute('role', 'tab');

    button.setAttribute('aria-selected', i === index);

    button.tabIndex = 1;

    button.classList.toggle('active', i === index);

    button.addEventListener('click', () => { open(i, false); });

    button.addEventListener('keydown', (event) => {

      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

      if (step) {
        event.preventDefault();
        open((i + step + list.length) % list.length, true);
      }

    });

    groupTab.element.appendChild(button);

  });

  bookmark.element.area.insertBefore(groupTab.element, bookmark.element.group);

};

export { groupTab };
