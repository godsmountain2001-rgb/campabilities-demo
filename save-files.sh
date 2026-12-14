#!/bin/bash
# Downloads every file the site uses from the old Weebly site into ./uploads
cd "$(dirname "$0")"
while read -r url; do
  [ -z "$url" ] && continue
  path="${url#https://www.campabilities.org/}"
  mkdir -p "$(dirname "$path")"
  echo "Saving $path"
  curl -sSL --fail -o "$path" "$url" || echo "  Could not save $url"
done < files-to-save.txt
echo "Done."
