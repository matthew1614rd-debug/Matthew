#!/bin/bash
# bash animals/publish.sh a.mp4 [b.mp4 ...] -> puts the files on the "media-animals" branch and prints public links.
# Same as studio/publish.sh but on its own branch, so the studio channel's "media" files are never replaced.
# That branch only ever holds the newest files. File names must be new each time.
set -e; URL=$(git -C "$(dirname "$0")" remote get-url origin); D=$(mktemp -d); cp "$@" $D/; cd $D
git init -q -b media-animals; git add .; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "Latest animal episodes"
git push -f "$URL" media-animals 2>&1 | tail -1; P=${URL#https://github.com/}; P=${P%.git}
for f in *.mp4; do L=https://raw.githubusercontent.com/$P/media-animals/$f; echo "$L $(curl -sIL $L | grep -c 'HTTP/2 200')"; done
