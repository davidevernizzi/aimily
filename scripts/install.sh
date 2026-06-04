#!/usr/bin/env bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$SCRIPT_DIR")"
TEMPLATES="$ROOT/memory/_templates"
MEMORY="$ROOT/memory"

echo ""
echo "=== Aimily — Personal Executive Assistant ==="
echo ""

# ── Data repo setup ────────────────────────────────────────────────────────────

if [ -d "$MEMORY/.git" ]; then
  echo "Data repo already initialized at memory/ — pulling latest..."
  git -C "$MEMORY" pull --quiet
  echo "  done."
else
  echo "Your personal data (goals, projects, tasks) will live in a private git repo"
  echo "inside the memory/ folder."
  echo ""
  echo "You need an empty private git repository. Options:"
  echo "  • GitHub: https://github.com/new  (set to Private)"
  echo "  • GitLab, Gitea, or any other host"
  echo ""
  read -rp "Enter your private data repo URL (or press Enter to skip for now): " DATA_REPO

  if [ -n "$DATA_REPO" ]; then
    git clone "$DATA_REPO" "$MEMORY"
    echo "  cloned data repo → memory/"
  else
    mkdir -p "$MEMORY"
    git -C "$MEMORY" init --quiet
    echo "  initialized local-only data repo at memory/"
    echo "  (you can add a remote later: git -C memory remote add origin <your-repo-url>)"
  fi
fi

# ── Initialize memory files from templates (skip if already populated) ─────────

echo ""
echo "Initializing memory files..."
mkdir -p "$MEMORY/logs"
for template in "$TEMPLATES"/*.md; do
  filename="$(basename "$template")"
  target="$MEMORY/$filename"
  if [ -f "$target" ] && [ "$(wc -l < "$target")" -gt 5 ]; then
    echo "  skipping $filename (already exists)"
  else
    cp "$template" "$target"
    echo "  created  memory/$filename"
  fi
done
echo "  created  memory/logs/"
mkdir -p "$MEMORY/projects"
echo "  created  memory/projects/"
mkdir -p "$MEMORY/journal"
echo "  created  memory/journal/"

# Stage the new files in the data repo
git -C "$MEMORY" add -A
if ! git -C "$MEMORY" diff --cached --quiet; then
  git -C "$MEMORY" commit -m "init: memory files from templates" --quiet
  echo "  committed initial memory files"
fi

echo ""
echo "Setup complete. To get started:"
echo ""
echo "  1. Open this folder in Claude Code:"
echo "     claude ."
echo ""
echo "  2. Run the onboarding skill:"
echo "     /onboard"
echo ""
echo "Your data is versioned separately in memory/ — commit and push it to your"
echo "private repo whenever you want a backup:"
echo "  git -C memory push"
echo ""
