#!/bin/bash
# bash studio/publish.sh a.mp4 [b.mp4 ...] -> puts the files on the "media" branch and prints public links.
# That branch only ever holds the newest files, so the repo stays small. File names must be new each time.
set -e; URL=$(git -C "$(dirname "$0")" remote get-url origin); D=$(mktemp -d); cp "$@" $D/; cd $D
git init -q -b media; git add .; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "Latest episodes"
git push -f "$URL" media 2>&1 | tail -1; P=${URL#https://github.com/}; P=${P%.git}
for f in *.mp4; do L=https://raw.githubusercontent.com/$P/media/$f; echo "$L $(curl -sIL $L | grep -c 'HTTP/2 200')"; done
