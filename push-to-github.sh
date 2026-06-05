#!/bin/bash
# ─────────────────────────────────────────────────────────────────────────────
# push-to-github.sh
# Run this script once to push your PopX project to a new GitHub repository.
# ─────────────────────────────────────────────────────────────────────────────

# STEP 1: Create repo on GitHub (one-time setup)
# Go to https://github.com/new and create a new repo named "popx-app"
# Leave it empty (no README, no .gitignore)

# STEP 2: Set your GitHub username below
GITHUB_USERNAME="your-github-username"   # ← CHANGE THIS

# STEP 3: Run this script from inside the popx-app folder
# cd popx-app
# bash push-to-github.sh

git remote add origin "https://github.com/${GITHUB_USERNAME}/popx-app.git"
git branch -M main
git push -u origin main

echo "✅ Pushed to https://github.com/${GITHUB_USERNAME}/popx-app"
