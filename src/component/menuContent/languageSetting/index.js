import { message } from '../../message';

import { state } from '../../state';
import { data } from '../../data';

import { APP_NAME } from '../../../constant';

import { Alert } from '../../alert';
import { Link } from '../../link';

import { Control_select } from '../../control/select';


import { node } from '../../../utility/node';

const languageSetting = {};

languageSetting.control = {
  language: {}
};

languageSetting.language = (parent) => {

  const selectedLanguageIndex = () => {

    return Math.max(0, message.language.code().indexOf(state.get.current().language));

  };

  languageSetting.control.language.selected = new Control_select({
    path: 'language.selected',
    id: 'language-selected',
    labelText: message.get('menuContentLanguageSelect'),
    srOnly: true,
    option: message.language.name(),
    selected: selectedLanguageIndex(),
    action: () => {

      state.get.current().language = message.language.code()[languageSetting.control.language.selected.selected()];

      data.save.flush();

      data.reload.render();

    }
  });

  languageSetting.control.link = new Link({
    text: message.get('menuContentLanguageAlertLink'),
    href: `https://github.com/samrth012/${APP_NAME}`,
    openNew: true
  });

  languageSetting.control.alert = new Alert({
    iconName: 'globe',
    children: [
      node(`p:${message.get('menuContentLanguageAlertPara') || 'Text'}`),
      node('p', languageSetting.control.link.link())
    ]
  });

  parent.appendChild(
    node('div', [
      languageSetting.control.language.selected.wrap(),
      languageSetting.control.alert.wrap()
    ])
  );

};

export { languageSetting };
