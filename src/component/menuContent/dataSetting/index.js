import { message } from '../../message';

import { state } from '../../state';
import { data } from '../../data';
import { autoBackup } from '../../autoBackup';
import { bookmarkImport } from '../../bookmarkImport';
import { menu } from '../../menu';

import * as form from '../../form';

import { Button } from '../../button';
import { Alert } from '../../alert';
import { DropFile } from '../../dropFile';
import { Link } from '../../link';

import { Control_checkbox } from '../../control/checkbox';
import { Control_helperText } from '../../control/helperText';
import { Control_inputButton } from '../../control/inputButton';

import { node } from '../../../utility/node';
import { complexNode } from '../../../utility/complexNode';

const dataSetting = {};

dataSetting.control = {
  restore: {},
  backup: {},
  automatic: {},
  import: {},
  clear: {}
};

dataSetting.restore = (parent) => {

  dataSetting.control.restore.restoreElement = new Control_inputButton({
    id: 'restore-data',
    type: 'file',
    buttonHideInput: true,
    labelText: message.get('menuContentDataRestoreFile'),
    inputButtonStyle: ['line'],
    action: () => {
      data.import.file({
        fileList: dataSetting.control.restore.restoreElement.input.files,
        feedback: dataSetting.control.restore.feedback,
        input: dataSetting.control.restore.restoreElement
      });
    }
  });

  dataSetting.control.restore.paste = new Button({
    text: message.get('menuContentDataRestoreClipboard'),
    style: ['line'],
    func: () => {
      data.import.paste({
        feedback: dataSetting.control.restore.feedback,
      });
    }
  });

  dataSetting.control.restore.restoreHelper = new Control_helperText({
    text: [message.get('menuContentDataRestoreHelperPara1')]
  });

  dataSetting.control.restore.feedback = form.feedback();

  data.feedback.clear.render(dataSetting.control.restore.feedback);

  data.feedback.empty.render(dataSetting.control.restore.feedback);

  dataSetting.control.restore.drop = new DropFile({
    heading: message.get('menuContentDataRestoreDrop'),
    dropAaction: () => {
      data.import.drop({
        fileList: dataSetting.control.restore.drop.files,
        feedback: dataSetting.control.restore.feedback,
      });
    },
    children: [
      dataSetting.control.restore.restoreElement.button,
      dataSetting.control.restore.paste.button
    ]
  });

  parent.appendChild(
    node('div', [
      dataSetting.control.restore.drop.wrap(),
      form.wrap({
        children: [
          dataSetting.control.restore.feedback
        ]
      }),
      dataSetting.control.restore.restoreHelper.wrap()
    ])
  );

};

dataSetting.backup = (parent) => {

  dataSetting.control.backup.export = new Button({
    text: message.get('menuContentDataBackupFile'),
    style: ['line'],
    func: () => {
      data.export();
    }
  });

  dataSetting.control.backup.copy = new Button({
    text: message.get('menuContentDataBackupClipboard'),
    style: ['line'],
    func: () => {
      navigator.clipboard.writeText(JSON.stringify(data.load()));
    }
  });

  dataSetting.control.backup.exportHelper = new Control_helperText({
    text: [
      message.get('menuContentDataBackupHelperPara1'),
      message.get('menuContentDataBackupHelperPara2')
    ]
  });

  parent.appendChild(
    node('div', [
      form.wrap({
        children: [
          form.inline({
            gap: 'small',
            equalGap: true,
            wrap: true,
            children: [
              dataSetting.control.backup.export.wrap(),
              dataSetting.control.backup.copy.wrap()
            ]
          })
        ]
      }),
      dataSetting.control.backup.exportHelper.wrap()
    ])
  );

};

dataSetting.automatic = (parent) => {

  const list = node('div|class:auto-backup-list');

  const empty = () => { list.appendChild(complexNode({ tag: 'p', text: message.get('autoBackupEmpty'), attr: [{ key: 'class', value: 'muted small' }] })); };

  autoBackup.list().then((index) => {

    index.forEach((item) => {

      const restore = new Button({
        text: message.get('autoBackupRestore'),
        style: ['line'],
        size: 'small',
        func: () => {
          autoBackup.read(item.id).then((setup) => { data.import.render(setup); }).catch((error) => {
            console.error('restore failed', error);
            restore.text(message.get('autoBackupRestoreFail'));
            restore.disable();
          });
        }
      });

      list.appendChild(node('div|class:auto-backup-item', [
        node('div', [
          complexNode({ tag: 'p', text: autoBackup.date(item.time) }),
          complexNode({ tag: 'p', text: autoBackup.count(item) + (item.type === 'safety' ? ', ' + message.get('autoBackupSafety') : ''), attr: [{ key: 'class', value: 'muted small' }] })
        ]),
        restore.button
      ]));

    });

    if (index.length === 0) { empty(); }

  }).catch(empty);

  dataSetting.control.automatic.active = new Control_checkbox({
    object: state.get.current(),
    id: 'autoBackup-active',
    path: 'autoBackup.active',
    labelText: message.get('autoBackupActiveLabel'),
    description: message.get('autoBackupActiveDescription'),
    action: () => { data.save(); }
  });

  dataSetting.control.automatic.helper = new Control_helperText({
    text: [message.get('autoBackupHelperPara1'), message.get('autoBackupHelperPara2')]
  });

  parent.appendChild(
    node('div', [
      dataSetting.control.automatic.active.wrap(),
      node('hr'),
      form.wrap({ children: [list] }),
      dataSetting.control.automatic.helper.wrap()
    ])
  );

};

dataSetting.import = (parent) => {

  const feedback = form.feedback();

  dataSetting.control.import.file = new Control_inputButton({
    id: 'import-bookmark',
    type: 'file',
    buttonHideInput: true,
    labelText: message.get('menuContentDataImportFile'),
    inputButtonStyle: ['line'],
    action: () => {

      const input = dataSetting.control.import.file.input;

      if (input.files.length > 0) {
        bookmarkImport.file(input.files[0], feedback).catch((error) => { console.error('import failed', error); });
      }

      // so the same file can be picked again
      input.value = '';

    }
  });

  dataSetting.control.import.file.input.accept = '.html,.htm,text/html';

  dataSetting.control.import.helper = new Control_helperText({
    text: [
      message.get('menuContentDataImportHelperPara1'),
      message.get('menuContentDataImportHelperPara2'),
      message.get('menuContentDataImportHelperPara3')
    ]
  });

  parent.appendChild(
    node('div', [
      form.wrap({ children: [dataSetting.control.import.file.button] }),
      feedback,
      dataSetting.control.import.helper.wrap()
    ])
  );

};

dataSetting.clear = (parent) => {

  dataSetting.control.clear.all = new Button({
    text: message.get('menuContentDataClearAll'),
    style: ['line'],
    func: () => {
      menu.close();
      data.clear.all.render();
    }
  });

  dataSetting.control.clear.partial = new Button({
    text: message.get('menuContentDataClearPartial'),
    style: ['line'],
    func: () => {
      menu.close();
      data.clear.partial.render();
    }
  });

  dataSetting.control.clear.link = new Link({
    text: message.get('menuContentDataClearAlertLink'),
    href: '#menu-content-item-backup'
  });

  dataSetting.control.clear.alert = new Alert({
    iconName: 'warning',
    children: [
      node(`p:${message.get('menuContentDataClearAlertPara') || 'Text'}|class:small`),
      node('p|class:small', dataSetting.control.clear.link.link())
    ]
  });

  dataSetting.control.clear.helper = new Control_helperText({
    text: [
      message.get('menuContentDataClearHelperPara1'),
      message.get('menuContentDataClearHelperPara2')
    ]
  });

  parent.appendChild(
    node('div', [
      form.wrap({
        children: [
          form.inline({
            gap: 'small',
            equalGap: true,
            wrap: true,
            children: [
              dataSetting.control.clear.all.wrap(),
              dataSetting.control.clear.partial.wrap()
            ]
          })
        ]
      }),
      dataSetting.control.clear.alert.wrap(),
      dataSetting.control.clear.helper.wrap()
    ])
  );

};

export { dataSetting };
