#!/bin/sh
# Copies the project vault template into a folder. Never overwrites a file.
#   setup.sh <target folder> "<Project name>"
set -e
src="$(cd "$(dirname "$0")" && pwd)/template"
dest="$1"; name="$2"
[ -n "$dest" ] && [ -n "$name" ] || { echo "Usage: setup.sh <target folder> \"<Project name>\""; exit 1; }
mkdir -p "$dest"; dest="$(cd "$dest" && pwd)"
today="$(date +%Y-%m-%d)"
added=0; kept=0
cd "$src"
find . -type f ! -name '.DS_Store' | while read -r f; do
  out="$dest/${f#./}"
  if [ -e "$out" ]; then echo "kept   ${f#./} (already there)"; continue; fi
  mkdir -p "$(dirname "$out")"
  case "$f" in
    *.md) sed -e "s/{{PROJECT}}/$(printf '%s' "$name" | sed 's/[\/&]/\\&/g')/g" -e "s/{{DATE}}/$today/g" "$f" > "$out" ;;
    *) cp "$f" "$out" ;;
  esac
  echo "added  ${f#./}"
done
echo "Vault ready in $dest"
