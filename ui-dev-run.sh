#!/usr/bin/env bash
# Run the Lit UI with the Vite dev server on port 5173.
set -euo pipefail

cd "$(dirname "$0")/frontend"

if [ ! -d "node_modules" ]; then
  echo "Installing frontend dependencies..."
  npm install
fi

exec npm run dev -- --host 127.0.0.1 --port 5173 "$@"
