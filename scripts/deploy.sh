#!/bin/bash
set -e

# Load env vars
if [ -f .env.deploy ]; then
  export $(grep -v '^#' .env.deploy | xargs)
fi

# Auto-detect repo name from folder name if not set
if [ -z "$GITHUB_REPO" ]; then
  REPO_NAME=$(basename "$(pwd)")
else
  REPO_NAME=$GITHUB_REPO
fi

REPO_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}.git"

echo "➡️  Checking GitHub repo: $REPO_NAME"

# Ensure git initialized
git init
git branch -M main

# If no commit, create an initial commit
if ! git rev-parse --verify HEAD >/dev/null 2>&1; then
  git add .
  git commit -m "Initial commit"
fi

# Try to create the repo via gh; if it fails, set remote and push
if command -v gh >/dev/null 2>&1; then
  if ! gh repo view "$GITHUB_USER/$REPO_NAME" > /dev/null 2>&1; then
    echo "📦 Repo not found. Creating new repo..."
    gh repo create "$GITHUB_USER/$REPO_NAME" --public --source=. --remote=origin --push || true
  fi
fi

# Set remote and push
git remote add origin "$REPO_URL" 2>/dev/null || true
git add .
git commit -m "chore: update portfolio $(date)" || true
git push -u origin main

echo "🚀 Deploying to Vercel..."
if command -v vercel >/dev/null 2>&1; then
  vercel --token "$VERCEL_TOKEN" --prod --confirm --yes
else
  echo "vercel CLI not found. Please run 'vercel' or install vercel CLI."
fi
