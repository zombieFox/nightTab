#!/bin/sh
# Builds dist/safari/nightTab-<version>-safari.dmg from the web build.
# Needs Xcode. Set TEAM_ID to sign with your Apple Development certificate,
# otherwise the app is only signed to run on this Mac.
set -eu
cd "$(dirname "$0")/.."

VERSION=$(node -p "require('./package.json').version")
# Apple needs a build number that goes up with every release: 7.8.0 -> 70800
BUILD=$(node -p "'$VERSION'.split('.').reduce((total, part) => total * 100 + Number(part), 0)")
BUNDLE_ID=${BUNDLE_ID:-com.samrth012.nightTab}
OUT=dist/safari
PROJECT=$OUT/nightTab/nightTab.xcodeproj
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

npm run build

mkdir -p "$OUT"
xcrun safari-web-extension-packager dist/web --project-location "$OUT" --app-name nightTab \
  --bundle-identifier "$BUNDLE_ID" --swift --macos-only --copy-resources --no-open --no-prompt --force

if [ -n "${TEAM_ID:-}" ]; then
  set -- DEVELOPMENT_TEAM="$TEAM_ID" CODE_SIGN_IDENTITY="Apple Development"
else
  set -- CODE_SIGN_IDENTITY="-"
fi

xcodebuild -quiet -project "$PROJECT" -scheme nightTab -configuration Release \
  -derivedDataPath "$WORK/build" -destination 'generic/platform=macOS' \
  ARCHS="arm64 x86_64" ONLY_ACTIVE_ARCH=NO MACOSX_DEPLOYMENT_TARGET=12.0 \
  MARKETING_VERSION="$VERSION" CURRENT_PROJECT_VERSION="$BUILD" CODE_SIGN_STYLE=Manual "$@" build

APP=$WORK/build/Build/Products/Release/nightTab.app
codesign --verify --deep --strict "$APP"

mkdir "$WORK/dmg"
ditto "$APP" "$WORK/dmg/nightTab.app"
ln -s /Applications "$WORK/dmg/Applications"
hdiutil create -volname nightTab -srcfolder "$WORK/dmg" -format UDZO -ov "$OUT/nightTab-$VERSION-safari.dmg"
