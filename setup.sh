#!/usr/bin/env bash
set -e
node -v
if [ ! -d "node_modules" ]; then
    npm install --no-audit --no-fund
fi
chmod -R +x node_modules/.bin 2>/dev/null || true
node ./node_modules/vite/bin/vite.js --open /?lab=1
