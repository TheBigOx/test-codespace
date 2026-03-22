#!/usr/bin/env bash
set -euo pipefail

npm install
npx playwright install --with-deps chromium

echo ""
echo "Setup complete."
echo "Run tests with: npm test"
echo "Open UI mode with: npm run test:ui"
