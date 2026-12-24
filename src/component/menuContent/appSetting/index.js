import { message } from '../../message';

import { version } from '../../version';

import * as form from '../../form';

import { node } from '../../../utility/node';

import { APP_NAME } from '../../../constant';

import { Link } from '../../link';
import { Splash } from '../../splash';

// what changed in this version, update with every release
const updates = [
  'menuContentAppUpdate1',
  'menuContentAppUpdate2',
  'menuContentAppUpdate3',
  'menuContentAppUpdate4',
  'menuContentAppUpdate5',
  'menuContentAppUpdate6',
  'menuContentAppUpdate7',
  'menuContentAppUpdate8'
];

const contributors = [
  { name: 'zombieFox', work: 'menuContentAppContributorCreator' },
  { name: 'samrth012', work: 'menuContentAppContributorMaintainer' },
  { name: 'sa1ntsinner', work: 'menuContentAppContributorPerformance' },
  { name: 'Nikitamce', work: 'menuContentAppContributorLanguage' },
  { name: 'z3n4j', work: 'menuContentAppContributorSlovenian' },
  { name: 'bonelike04', work: 'menuContentAppContributorVietnamese' },
  { name: 'palacios22c', work: 'menuContentAppContributorSpanish' },
  { name: 'ystyle', work: 'menuContentAppContributorChinese' },
  { name: 'daiyam', work: 'menuContentAppContributorBackground' },
  { name: 'THEAbhishekjoshi', work: 'menuContentAppContributorFade' },
  { name: 'nicode3141', work: 'menuContentAppContributorBookmark' },
  { name: 'Pukimaa', work: 'menuContentAppContributorLunar' }
];

const appSetting = {};

appSetting.app = (parent) => {

  appSetting.app.para1 = node(`p:${message.get('menuContentAppPara1') || 'Text'}`);

  appSetting.app.link1 = new Link({
    text: message.get('menuContentAppLink1'),
    href: `https://www.reddit.com/r/${APP_NAME}`,
    openNew: true
  });

  appSetting.app.para2 = node(`p:${message.get('menuContentAppPara2') || 'Text'}`);

  appSetting.app.link2 = new Link({
    text: message.get('menuContentAppLink2'),
    href: `https://github.com/zombieFox/${APP_NAME}`,
    openNew: true
  });

  appSetting.app.link3 = new Link({
    text: message.get('menuContentAppLink3'),
    href: `https://github.com/zombieFox/${APP_NAME}/blob/master/license`,
    openNew: true
  });

  appSetting.app.credit = node('p', [
    node(`span:${message.get('menuContentAppCredit')}&nbsp;`),
    new Link({
      text: `samrth012/${APP_NAME}`,
      href: `https://github.com/samrth012/${APP_NAME}`,
      openNew: true
    }).link()
  ]);

  appSetting.app.updates = node('div', [
    node(`h2:${message.get('menuContentAppUpdatesHeading')} ${version.number}`),
    node('ul', updates.map((item) => node(`li:${message.get(item)}`)))
  ]);

  appSetting.app.contributors = node('div', [
    node(`h2:${message.get('menuContentAppContributorsHeading')}`),
    node('ul', contributors.map((item) => node('li', [
      new Link({
        text: item.name,
        href: `https://github.com/${item.name}`,
        openNew: true
      }).link(),
      node(`span:&nbsp;— ${message.get(item.work)}`)
    ])))
  ]);

  const splash = new Splash();

  parent.appendChild(
    node('div', [
      splash.splash(),
      appSetting.app.credit,
      node('hr'),
      appSetting.app.updates,
      node('hr'),
      appSetting.app.contributors,
      node('hr'),
      form.wrap({
        children: [
          appSetting.app.para1,
          form.indent({
            children: [
              node('p', [
                appSetting.app.link1.link()
              ])
            ]
          })
        ]
      }),
      form.wrap({
        children: [
          appSetting.app.para2,
          form.indent({
            children: [
              node('p', [
                appSetting.app.link2.link()
              ]),
              node('p', [
                appSetting.app.link3.link()
              ])
            ]
          })
        ]
      })
    ])
  );

};

export { appSetting };
