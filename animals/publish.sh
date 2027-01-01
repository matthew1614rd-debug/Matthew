#!/bin/bash
# bash animals/publish.sh a.mp4 [b.mp4 ...] -> adds the files to the "media-animals" branch and prints public links.
# Unlike studio/publish.sh it keeps the files already there, so ready episodes from earlier days stay online.
# It never touches the studio channel's "media" branch. File names must be new each time.
set -e; URL=$(git -C "$(dirname "$0")" remote get-url origin); D=$(mktemp -d)
if git ls-remote --exit-code --heads "$URL" media-animals >/dev/null 2>&1; then
  git clone -q --depth 1 -b media-animals "$URL" $D
else
  git init -q -b media-animals $D
fi
cp "$@" $D/; cd $D
git add .; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "Add animal episodes"
git push "$URL" HEAD:media-animals 2>&1 | tail -1; P=${URL#https://github.com/}; P=${P%.git}
for f in "$@"; do f=$(basename "$f"); L=https://raw.githubusercontent.com/$P/media-animals/$f; echo "$L $(curl -sIL $L | grep -c 'HTTP/2 200')"; done
