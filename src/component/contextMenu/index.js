import { Button } from '../button';

import { node } from '../../utility/node';

let current = null;

// the menu that opens with a right click, looks the same as a Dropdown
export const contextMenu = {
  open: ({ event, menuItem = [] }) => {

    // hold shift for the menu of the browser
    if (event.shiftKey) { return; }

    event.preventDefault();

    event.stopPropagation();

    contextMenu.close();

    const button = menuItem.map((item) => new Button({
      text: item.text,
      iconName: item.iconName,
      classList: ['dropdown-menu-button'],
      func: () => {
        contextMenu.close();
        item.action();
      }
    }).button);

    const menu = node('div|class:dropdown-menu context-menu', [node('div|class:dropdown-content', button)]);

    menu.setAttribute('role', 'menu');

    button.forEach((item) => { item.setAttribute('role', 'menuitem'); });

    const before = document.activeElement;

    const clickOut = (event) => { if (!menu.contains(event.target)) { contextMenu.close(); } };

    const key = (event) => {

      const index = button.indexOf(document.activeElement);

      const move = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: button.length - 1 };

      if (event.key === 'Escape' || event.key === 'Tab') {
        contextMenu.close();
        if (before) { before.focus({ preventScroll: true }); }
      } else if (event.key in move) {
        button[(move[event.key] + button.length) % button.length].focus();
      } else {
        return;
      }

      event.preventDefault();

      event.stopPropagation();

    };

    current = () => {
      menu.remove();
      window.removeEventListener('mousedown', clickOut, true);
      window.removeEventListener('keydown', key, true);
      ['scroll', 'resize', 'blur'].forEach((item) => { window.removeEventListener(item, contextMenu.close); });
    };

    window.addEventListener('mousedown', clickOut, true);

    window.addEventListener('keydown', key, true);

    ['scroll', 'resize', 'blur'].forEach((item) => { window.addEventListener(item, contextMenu.close); });

    document.body.appendChild(menu);

    // the keyboard gives no position
    let { clientX: left, clientY: top } = event;

    if (left === 0 && top === 0) {
      ({ left, bottom: top } = event.target.getBoundingClientRect());
    }

    const size = menu.getBoundingClientRect();

    menu.style.setProperty('--dropdown-menu-left', Math.max(0, Math.min(left, window.innerWidth - size.width)));

    menu.style.setProperty('--dropdown-menu-top', Math.max(0, Math.min(top, window.innerHeight - size.height)));

    button[0].focus({ preventScroll: true });

  },
  close: () => {

    if (current) {
      const close = current;
      current = null;
      close();
    }

  }
};
