# Daily run for the geeked channel (Geeked ASF Toons)

The owner posts every episode himself from the YouTube app, so he can add a song. This run never uploads anything.

1. Clone matthew1614rd-debug/Matthew and read geeked/GUIDE.md and geeked/episodes.json. Never repeat a premise.
2. Follow GUIDE "Series format v2" (same signature intro every episode, the owner's character design from geeked/reference/character.png as built in shared/base.js, he talks in first person, slow geeked delivery, imagination sequence then reality check, no CTA). Take the next unused premise from the GUIDE list (cross it off), or write a new everyday situation in the same style and add it.
3. Make 1 episode, no music, as geeked/GUIDE.md "Making an episode" says: copy geeked/episodes/005-midnight-snack (the model) and the current geeked/shared/ files to geeked/episodes/NNN-short-name, write voice.py, main.js and audio.py (no music), check main.js with node --check, push to main, and let the "Film geeked episodes" workflow film it (about 20 minutes; push one episode at a time and wait for its run, because a second queued run replaces the first). Download NNN-short-name.mp4 by the media-geeked commit sha, pull 12 stills with ffmpeg and fix until clean.
4. Add it to geeked/episodes.json with "status": "ready", file, title, description and tags. Push to main.
5. Copy the video to /mnt/project-files/geeked/episode-NNN-short-name-no-music.mp4 and send it to the owner with its title, description and tags, ready to paste when he posts.
6. If pushing to the repo fails, say so plainly in the report and stop; do not look for another way to film.
