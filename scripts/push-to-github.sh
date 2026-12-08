#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
# Usage: bash scripts/push-to-github.sh REPOSITORY_NAME   (needs: gh auth login)
REPO="${1:?Usage: $0 REPOSITORY_NAME}"
git init -b main
git add .
git commit -m "Melalf Cyber Academy v5.0"
gh repo create "$REPO" --public --source=. --remote=origin --push
