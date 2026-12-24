// inital check for systems which do not have light or dark mode
if (localStorage.getItem('nightTabStyle')) {
  const style = document.createElement('style');
  style.type = 'text/css';
  style.media = 'screen';
  switch (localStorage.getItem('nightTabStyle')) {
    case 'light':
      style.innerHTML = 'html, body {background-color: rgb(255, 255, 255);}';
      break;
    case 'dark':
      style.innerHTML = 'html, body {background-color: rgb(0, 0, 0);}';
      break;
  }
  document.querySelector('head').appendChild(style);
}

// paint the last used background colour straight away, so there is no flash before nightTab has loaded
(() => {
  const scheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'Dark' : 'Light';

  const color = localStorage.getItem('nightTabBackground' + scheme);

  if (color) {
    document.documentElement.style.backgroundColor = color;
  }
})();
