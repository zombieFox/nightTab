import { message } from '../message';

import { state } from '../state';
import { data } from '../data';
import { toolbar } from '../toolbar';

import { Button } from '../button';

import { node } from '../../utility/node';
import { complexNode } from '../../utility/complexNode';
import { trimString } from '../../utility/trimString';
import { clearChildNode } from '../../utility/clearChildNode';

import { APP_NAME } from '../../constant';

import './index.css';

const todo = {};

todo.element = {
  panel: node('section|class:todo'),
  list: node('ul|class:todo-list list-unstyled'),
  input: node('input|type:text,class:todo-input,autocomplete:off,tabindex:1,maxlength:500'),
  clear: false
};

const saved = (string) => {
  try { return JSON.parse(string).state.todo.item; } catch (error) { return null; }
};

// other tabs can have changed the list
todo.change = (action) => {

  const current = state.get.current().todo;

  current.item = saved(data.get(APP_NAME)) || current.item;

  action(current.item);

  data.save.flush();

  todo.render();

};

todo.find = (list, id) => list.findIndex((item) => item.id === id);

todo.add = (text) => {

  if (trimString(text) === '') { return; }

  todo.change((list) => {
    list.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), text: trimString(text), done: false });
  });

};

todo.item = (item) => {

  const row = node('li|class:todo-item');

  row.classList.toggle('is-done', item.done);

  const check = node('button|class:todo-check,type:button,tabindex:1,role:checkbox');

  check.setAttribute('aria-checked', item.done);

  check.setAttribute('aria-label', item.text);

  check.addEventListener('click', () => {
    todo.change((list) => {
      const found = list[todo.find(list, item.id)];

      if (found) { found.done = !item.done; }
    });
  });

  // an address on its own is something to read later
  const link = /^https?:\/\/\S+$/i.test(item.text);

  const text = complexNode({ tag: link ? 'a' : 'span', text: link ? item.text.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '') : item.text });

  text.classList.add('todo-text');

  if (link) {
    text.href = item.text;
    text.title = item.text;
    text.tabIndex = 1;
    if (state.get.current().bookmark.newTab) {
      text.target = '_blank';
      text.rel = 'noopener';
    }
  }

  const remove = new Button({
    text: message.get('todoRemove'),
    title: message.get('todoRemove'),
    srOnly: true,
    iconName: 'cross',
    size: 'small',
    style: ['link'],
    classList: ['todo-remove'],
    func: () => {
      todo.change((list) => {
        const index = todo.find(list, item.id);

        if (index > -1) { list.splice(index, 1); }
      });
    }
  });

  [check, text, remove.button].forEach((part) => { row.appendChild(part); });

  return row;

};

todo.render = () => {

  const { show } = state.get.current().toolbar.todo;

  const { open, item } = state.get.current().todo;

  if (toolbar.current) { toolbar.current.update.todo(); }

  if (!show || !open) {
    todo.element.panel.remove();
    return;
  }

  clearChildNode(todo.element.list);

  item.forEach((entry) => { todo.element.list.appendChild(todo.item(entry)); });

  if (item.length === 0) {
    todo.element.list.appendChild(complexNode({ tag: 'li', text: message.get('todoEmpty'), attr: [{ key: 'class', value: 'small muted' }] }));
  }

  todo.element.clear.button.hidden = !item.some((entry) => entry.done);

  // keep clear of a toolbar in the same corner
  const { location, position } = state.get.current().toolbar;

  todo.element.panel.classList.toggle('is-todo-left', location === 'corner' && position === 'bottom-right');

  if (!todo.element.panel.isConnected) { document.body.appendChild(todo.element.panel); }

};

todo.toggle = () => {

  state.get.current().todo.open = !state.get.current().todo.open;

  todo.render();

  if (state.get.current().todo.open) { todo.element.input.focus(); }

  data.save();

};

todo.init = () => {

  todo.element.clear = new Button({
    text: message.get('todoClear'),
    size: 'small',
    style: ['line'],
    func: () => {
      todo.change((list) => { list.splice(0, list.length, ...list.filter((item) => !item.done)); });
    }
  });

  todo.element.input.placeholder = message.get('todoAdd');

  todo.element.input.setAttribute('aria-label', message.get('todoAdd'));

  todo.element.input.addEventListener('keydown', (event) => {
    // not while a word is still being composed, as in Japanese or Chinese
    if (event.key === 'Enter' && !event.isComposing) {
      todo.add(todo.element.input.value);
      todo.element.input.value = '';
      todo.element.list.scrollTop = todo.element.list.scrollHeight;
    }
  });

  todo.element.panel.setAttribute('aria-label', message.get('todoHeading'));

  [
    complexNode({ tag: 'h2', text: message.get('todoHeading'), attr: [{ key: 'class', value: 'todo-heading' }] }),
    todo.element.list,
    todo.element.input,
    todo.element.clear.button
  ].forEach((item) => { todo.element.panel.appendChild(item); });

  window.addEventListener('storage', (event) => {
    if (event.key === APP_NAME && event.newValue) {
      const list = saved(event.newValue);

      if (list && JSON.stringify(list) !== JSON.stringify(state.get.current().todo.item)) {
        state.get.current().todo.item = list;
        todo.render();
      }
    }
  });

  todo.render();

};

export { todo };
