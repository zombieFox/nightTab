import { APP_NAME } from '../../constant';

import { state } from '../state';

import { default as en_GB } from '../../locale/en_GB/messages.json';

const message = {};

message.language = {
  // English is always available, other languages are only loaded when used
  pack: { en_GB: Object.fromEntries(Object.entries(en_GB).map(([key, value]) => [key, value.message])) }
};

message.language.list = () => [
  { code: 'system', name: message.get('menuContentLanguageSystem') },
  { code: 'en_GB', name: 'English (GB)' },
  { code: 'en_US', name: 'English (US)' },
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Bahasa Melayu' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' },
  { code: 'fil', name: 'Filipino' },
  { code: 'fr', name: 'Français' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Português' },
  { code: 'sl', name: 'Slovenščina' },
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'ru', name: 'Русский' },
  { code: 'uk', name: 'Українська' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'bn', name: 'বাংলা' },
  { code: 'gu', name: 'ગુજરાતી' },
  { code: 'zh_CN', name: '简体中文' },
  { code: 'ja', name: '日本語' }
];

message.language.name = () => message.language.list().map((item) => item.name);

message.language.code = () => message.language.list().map((item) => item.code);

message.language.supported = ['en_GB', 'en_US', 'id', 'ms', 'de', 'es', 'fil', 'fr', 'it', 'pt', 'sl', 'vi', 'ru', 'uk', 'hi', 'bn', 'gu', 'zh_CN', 'ja'];

// find the best match for the browser language
message.language.system = () => {

  const wanted = (navigator.languages && navigator.languages.length > 0) ? navigator.languages : [navigator.language || 'en'];

  for (const item of wanted) {

    const tag = item.replace(/-/g, '_');

    const base = tag.split('_')[0].toLowerCase();

    if (tag === 'en_US') { return 'en_US'; }

    if (base === 'en') { return 'en_GB'; }

    if (base === 'zh' && !/hant|tw|hk|mo/i.test(tag)) { return 'zh_CN'; }

    if (message.language.supported.includes(base)) { return base; }

  }

  return 'en_GB';

};

message.language.current = () => {

  const selected = state.get.current().language;

  return message.language.supported.includes(selected) ? selected : message.language.system();

};

message.language.load = (code) => {

  if (!(code in message.language.pack)) {

    message.language.pack[code] = {};

    try {

      // the file ships with nightTab and is needed before anything can be drawn
      const request = new XMLHttpRequest();

      request.open('GET', 'language/' + code + '.json', false);

      request.send();

      message.language.pack[code] = JSON.parse(request.responseText);

    } catch (error) {

      console.error('language not loaded', code, error);

    }

  }

  return message.language.pack[code];

};

message.get = (stringId) => {

  let string = message.language.load(message.language.current())[stringId] || message.language.pack.en_GB[stringId] || '';

  if (string.indexOf('{appName}') > -1) {

    string = string.replaceAll('{appName}', APP_NAME);

  }

  return string;

};

export { message };
