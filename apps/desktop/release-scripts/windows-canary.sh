#!/bin/bash -ex

DIST_PATH="${HOME}/fchat-rising/apps/desktop/dist"

export NODE_OPTIONS=--openssl-legacy-provider

cd "${HOME}/fchat-rising"
git checkout canary
git pull
pnpm

rm -rf "${DIST_PATH}"

cd apps/desktop
rm -rf app
pnpm build
node pack.js
