# [![nightTab](asset/banner/banner-1400-560.png)](https://github.com/samrth012/nightTab/releases/latest)

A neutral new tab page accented with a chosen colour. Customise the layout, style, background and bookmarks in nightTab -- a custom start page.

> **nightTab was created by [zombieFox](https://github.com/zombieFox).** The design, the idea and most of the code are theirs. This is an independent continuation by [samrth012](https://github.com/samrth012) that brings nightTab to Safari and adds fixes and features. It is not the official version and is not run or endorsed by zombieFox.
>
> Original project: [zombieFox/nightTab](https://github.com/zombieFox/nightTab) · [Buy zombieFox a coffee](https://www.buymeacoffee.com/zombieFox/)

# Install

| Safari | Chrome, Edge, Brave |
|:-------------:|:-------------:|
| [![Safari](asset/logo/safari-48.png)](https://github.com/samrth012/nightTab/releases/latest) | [![Chrome](asset/logo/chrome-48.png)](https://github.com/samrth012/nightTab/releases/latest) |
| [Download the .dmg](https://github.com/samrth012/nightTab/releases/latest) | [Download the .zip](https://github.com/samrth012/nightTab/releases/latest) |

If you already use nightTab, export a backup first: Settings → Data.

## Safari

Needs macOS 12 or later.

1. Open the `.dmg` and drag nightTab into Applications.
2. Open nightTab once, then turn it on in Safari → Settings → Extensions.
3. In Safari → Settings → General, set new tabs to open with nightTab.

The app is not notarized by Apple, so macOS may block it the first time. If it does, go to System Settings → Privacy & Security and choose Open Anyway.

## Chrome, Edge, Brave

1. Unzip the download into a folder you will keep.
2. Open `chrome://extensions` and turn on Developer mode.
3. Choose Load unpacked and pick that folder.

This installs separately from the original nightTab, so your settings do not carry over by themselves. Export them from the original and restore them here.

The original nightTab is also available for [Chrome](https://chrome.google.com/webstore/detail/nighttab/hdpcadigjkbcpnlcpbcohpafiaefanki) and [Firefox](https://addons.mozilla.org/firefox/addon/nighttab/).

# What this version adds

- A Safari app for Apple Silicon and Intel Macs
- A fixed number of bookmark columns, and bookmark alignment
- 15 more themes, including soft single colour themes that follow light and dark mode
- A glass effect for any theme
- Groups as tabs, with one or more groups on each tab
- Import for bookmarks exported from Safari, Chrome and other browsers
- Background images straight from your computer
- A to-do list for tasks and links to read later
- Font Awesome 6 icons
- Automatic backup, with an offer to restore your setup if it goes missing
- A right-click menu to edit or remove bookmarks and groups
- Groups that start closed, or stay open one at a time
- A language selector with 19 languages, including Slovenian and Simplified Chinese
- Background images that change on a timer, or fade while you use another window
- A Toolbar that only shows on hover, and Bookmark names on hover
- Custom search engines that work with any search address
- More reliable backups and saving, and no flash when a new tab opens

# Credits

- **[zombieFox](https://github.com/zombieFox)** created nightTab and wrote most of the code.
- **[samrth012](https://github.com/samrth012)** made the Safari version and maintains this one.

With work from:

| Who | What |
|---|---|
| [sa1ntsinner](https://github.com/sa1ntsinner) | Performance improvements and saving fixes |
| [Nikitamce](https://github.com/Nikitamce) | Language selector, Russian translation and fonts ([#498](https://github.com/zombieFox/nightTab/pull/498)) |
| [z3n4j](https://github.com/z3n4j) | Slovenian translation ([#502](https://github.com/zombieFox/nightTab/pull/502)) |
| [bonelike04](https://github.com/bonelike04) | Vietnamese translation ([#495](https://github.com/zombieFox/nightTab/pull/495)) |
| [palacios22c](https://github.com/palacios22c) | Spanish translation ([#473](https://github.com/zombieFox/nightTab/pull/473)) |
| [ystyle](https://github.com/ystyle) | Simplified Chinese translation ([#404](https://github.com/zombieFox/nightTab/pull/404)) |
| [daiyam](https://github.com/daiyam) | Changing background images and a hover fix ([#416](https://github.com/zombieFox/nightTab/pull/416), [#413](https://github.com/zombieFox/nightTab/pull/413)) |
| [THEAbhishekjoshi](https://github.com/THEAbhishekjoshi) | Background fade for inactive windows ([#485](https://github.com/zombieFox/nightTab/pull/485)) |
| [nicode3141](https://github.com/nicode3141) | Theme settings on new bookmarks ([#496](https://github.com/zombieFox/nightTab/pull/496)) |
| [Pukimaa](https://github.com/Pukimaa) | Lunar theme ([#381](https://github.com/zombieFox/nightTab/pull/381)) |

Bookmark icons are by [Font Awesome](https://fontawesome.com) ([license](src/font/fa/LICENSE.txt)).

These changes were first offered to the original project. Each one keeps its author in this repository's history.

# License

nightTab is free software under the [GNU General Public License v3](license), and so is this version. You can use, change and share it under the same license.

# Help

These guides are from the original project and still apply:

- [Project goals](https://github.com/zombieFox/nightTab/wiki/Project-goals)
- [Applying bookmark settings to all](https://github.com/zombieFox/nightTab/wiki/Applying-bookmark-settings-to-all)
- [Browser support](https://github.com/zombieFox/nightTab/wiki/Browser-support)
- [Cookies and cache](https://github.com/zombieFox/nightTab/wiki/Cookies-and-cache)
- [Data backup and restore](https://github.com/zombieFox/nightTab/wiki/Data-backup-and-restore)
- [Local background image](https://github.com/zombieFox/nightTab/wiki/Local-background-image)
- [Protected URLs](https://github.com/zombieFox/nightTab/wiki/Protected-URLs)
- [Recovering settings and bookmarks](https://github.com/zombieFox/nightTab/wiki/Recovering-settings-and-bookmarks)
- [Resetting when opening the browser](https://github.com/zombieFox/nightTab/wiki/Resetting-when-opening-the-browser)
- [Respecting your privacy](https://github.com/zombieFox/nightTab/wiki/Respecting-your-privacy)
- [Setting a background video or image](https://github.com/zombieFox/nightTab/wiki/Setting-a-background-video-or-image)
- [Setting nightTab as your Firefox homepage](https://github.com/zombieFox/nightTab/wiki/Setting-nightTab-as-your-Firefox-homepage)

# Development

- `npm install` gets everything needed
- `npm start` runs a development server, normally at `http://localhost:8080`
- `npm run build` makes a web ready folder in `/dist/web/` and an extension zip in `/dist/extension/`
- `npm run build:safari` makes the Safari app in `/dist/safari/`. It needs a Mac with Xcode. Set `TEAM_ID` to sign it with your own certificate.

# Screenshots

![Groups as tabs and the to-do list](asset/screenshot/feature-tabs-todo.jpg)

## New themes in 7.8.0

|  |  |
|:-------------:|:-------------:|
| ![Liquid theme](asset/screenshot/theme-liquid.jpg)<br>Liquid | ![Liquid Night theme](asset/screenshot/theme-liquid-night.jpg)<br>Liquid Night |
| ![Lilac theme](asset/screenshot/theme-lilac.jpg)<br>Lilac | ![Sage theme](asset/screenshot/theme-sage.jpg)<br>Sage, dark mode |
| ![Apricot theme](asset/screenshot/theme-apricot.jpg)<br>Apricot | ![Aurora theme](asset/screenshot/theme-aurora.jpg)<br>Aurora |
| ![Dusk theme](asset/screenshot/theme-dusk.jpg)<br>Dusk | ![Trench theme](asset/screenshot/theme-trench.jpg)<br>Trench |
| ![Orchid theme](asset/screenshot/theme-orchid.jpg)<br>Orchid | ![Lunar theme](asset/screenshot/theme-lunar.jpg)<br>Lunar |

## Original screenshots

[![nightTab Demo](asset/screenshot/screenshot-001.png)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-002.png)](https://zombiefox.github.io/nightTab/)

## Example nightTab setups:

- [Where to find these setups](https://github.com/zombieFox/nightTab/tree/main/asset/screenshot)
- [How to import these setups](https://github.com/zombieFox/nightTab/wiki/Data-backup-and-restore#restore-data)

[![nightTab Demo](asset/screenshot/screenshot-003.png)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-004.png)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-005.png)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-006.png)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-007.png)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-008.png)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-009.gif)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-010.png)](https://zombiefox.github.io/nightTab/)
[![nightTab Demo](asset/screenshot/screenshot-011.png)](https://zombiefox.github.io/nightTab/)
