# Animal Shorts guide (new channel)

Second channel, started January 1, 2027. It is separate from the "studio/" channel: its own episodes, its own tracker (animals/episodes.json) and its own media branch. Never upload these videos to the studio channel, and never upload studio videos here.

## Status
- **Posting: ON** (owner's word, Jan 1, 2027). Upload the oldest ready episode once a day.
- **How uploads go:** through Zapier's YouTube "Upload Video" action with connection **021940fe-2bc1-805f-8749-dc047965fc14** ("YouTube #2" = Storyteller15, channel UCPJjYwW6pUKym8ES5SWUcfA). Always pass that connection id; Zapier's default YouTube connection is the studio channel (Story Books 14). Before uploading, check with Find Channel on that connection that it returns Storyteller15.
- Windsor.ai's free limit of 1 upload a day is shared with the studio channel, which uses it, so don't upload this channel through Windsor.
- This channel: **Storyteller15**, Windsor.ai YouTube account **311038** (linked Jan 1, 2027). The studio channel is Windsor account 281758; never post animal videos there.
- Uploads: **public**, **not made for kids** (owner's choice, Jan 1, 2027).

## Format: AI animal mini-stories
Blocky 3D animal comedy Shorts, 1080x1920, 30 fps, **25 to 30 seconds** (about 65 to 75 spoken words). An animal causes a problem in the first frame and the story pays off fast.

Rotate these 5 angles. Never run the same angle 3 times in a row:
1. **Pet mess, then a fix:** a pet breaks something, then repairs it in a satisfying way.
2. **Kindness paid back:** someone helps a scary or wild animal, and it comes back with a reward.
3. **Recurring characters:** the same animals in episodes, each a full mini story.
4. **Animal point of view:** a tiny camera riding an ant, mole or scorpion into its hidden world.
5. **Night-camera surprises:** grainy doorbell-cam style clips of animals doing funny things. Keep them clearly cartoon, so nobody takes them for real footage.

## Script rules
- 0-2 s: the hook. The problem or danger is already on screen and said in one line ("Biscuit just broke Grandma's favorite vase.").
- 2-6 s: a ticking clock or a stake ("And Grandma gets home in ten minutes.").
- Payoff by about 20 s. A new joke or cut every 2 to 3 seconds.
- Last 2 s: a hidden detail or twist that makes people rewatch, then a soft comment question on screen ("Where should Biscuit hide it?").
- Try to make the last frame match the first so the Short loops.
- Hook types to rotate: surprise, fear (a dangerous animal, never hurt), desire (a reward), ego (spot the hidden thing), curiosity.
- Each episode needs its own plot. YouTube refuses ad money for channels that look mass-produced from one template, so vary angle, set and twist.

## Characters
- **Biscuit:** fluffy golden retriever puppy, red collar. Well-meaning, causes accidents, fixes them in clever ways.
- **Grandma:** gray bun, purple cardigan, round glasses. Biscuit's owner.
- Add new recurring animals here (name, look, personality) the first time they appear, and reuse the exact same look every time.

## Safety and originality
- Clean: no swearing, gore, weapons, drugs, real people or brands. Animals are never hurt on screen. Nothing dangerous to copy (no real animal handling tips).
- Original only: no characters, scripts, sounds or catchphrases from other creators, games or shows.
- Read animals/episodes.json first. Never repeat a premise.

## Look and sound
- Reuse the studio engine: studio/world.js, studio/film.py and studio/build.sh work on any episode folder. Build animals as blocky characters the same way people are built.
- Narrator: the same Kokoro engine, but a warmer, friendlier voice than the studio channel's (try af_heart or am_michael, normal speed). Pick one on the first episode, write it here, and keep it.
- Big one-word yellow captions, because most people watch with the sound off.
- Music drops out right before the payoff and the twist.

## Making an episode
Filming happens on GitHub's computers (workflow "Film animal episodes", .github/workflows/film-animals.yml), because they have the Chrome that studio/film.py needs. No local install is needed to make an episode.
1. Copy the newest animal episode folder (001-biscuit-vase is the model) to animals/episodes/NNN-short-name.
2. Write the lines in voice.py, the shots in main.js and the sound effects in audio.py. Shots and effects are keyed to line numbers (s0(i), e0(i), st(i)), so no local voice recording is needed.
3. Check main.js syntax: `cp main.js /tmp/c.mjs && node --check /tmp/c.mjs`.
4. Push to main. The workflow records the voice, films the episode and adds NNN-short-name.mp4 to the "media-animals" branch and the "animals-preview" branch. It takes about 6 minutes. Follow it with `gh api repos/matthew1614rd-debug/Matthew/actions/runs?per_page=3`.
5. Download https://raw.githubusercontent.com/matthew1614rd-debug/Matthew/media-animals/NNN-short-name.mp4, pull 12 stills with ffmpeg across the video and look at them. Fix hidden faces, blocked action, captions over faces and anything in the wrong place, then push again. Repeat until clean. Check it is 25 to 30 seconds (never over 60) with sound.
6. For a quick look without a full film, run the workflow by hand with mode "sheet" (stills go to the animals-preview branch as NNN-short-name-sheet.jpg).
7. Add the episode to animals/episodes.json with "status": "ready", its file link, title, description and tags, and push.
8. animals/publish.sh is what the workflow uses; never run studio/publish.sh for this channel.

## Title, description, tags
- Title under 60 characters that repeats the hook, one emoji, then #shorts.
- Description: one line plus the comment question, then 3 to 5 hashtags (#shorts #dog #animals #funny #animation).

## Daily plan
- Target 2 Shorts made a day, 1 uploaded a day through Zapier (see Status).
- Every Sunday: compare the week's views and average view time by angle, keep the 2 best, drop the weakest.
