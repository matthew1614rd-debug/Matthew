# "You're geeked" Shorts guide (third channel)

Started January 1, 2027. Separate from studio/ and animals/: its own episodes, tracker (geeked/episodes.json), workflow (.github/workflows/film-geeked.yml) and media branch (media-geeked). Never upload these videos to Story Books 14 or Storyteller15, and never upload their videos here.

## Status
- **Posting: the owner posts each episode himself from the YouTube app** (his choice, Jan 1, 2027), so he can add "Voyage Voyage". Never upload to this channel through Zapier, Windsor or anything else unless the owner changes this line.
- Daily run (set up Jan 1, 2027, 11:43 AM PT): makes 1 no-music episode, saves it as /mnt/project-files/geeked/episode-NNN-short-name-no-music.mp4 and sends it to the owner.
- Channel: **Geeked ASF Toons**, handle @bangbangninergang-u7q, channel id **UCnN1-go6iZkc5bv75SNlubA** (made by the owner Jan 1, 2027).
- Zapier YouTube connection: **02c7c1fe-a953-8321-8345-c28e743c2e21** ("YouTube #4"), checked Jan 1, 2027: Find Channel returns UCnN1-go6iZkc5bv75SNlubA Geeked ASF Toons. ("YouTube #3", 02b4a123-6a0b-8591-955a-71df9c5f3533, is a second Storyteller15 connection: never use it here.)
- Music note: a song from the YouTube app (like "Voyage Voyage") can only be added by the owner when posting from the app. A Zapier upload goes out with no music. Never use Zapier's default connection (Story Books 14) or 021940fe-2bc1-805f-8749-dc047965fc14 (Storyteller15). Always check the connection with Find Channel returns UCnN1-go6iZkc5bv75SNlubA before an upload.

## Format
3D cartoon comedy Shorts in the trending "You're geeked and..." style. 1080x1920, 30 fps. **Any length under 60 seconds** (owner's call, Jan 1, 2027): never trim a script to hit a shorter target.
- The narrator talks to the viewer as "you". The viewer is the geeked guy, who sees an everyday moment through a slow, dreamy, overthinking haze.
- Line 1 is the hook and matches the title: "You're geeked as fuck, and [everyday situation]." The situation is on screen in the first frame. The voice says it in full; the caption shows "f*ck" (owner's call, Jan 1, 2027).
- Audience: 16 and over (owner's call, Jan 1, 2027). Uploads are never "made for kids".
- Middle: he takes the moment way too seriously, one small beat every 2 to 3 seconds.
- Reveal: reality cuts in (usually Mom, or a stranger) and shows what is really going on. Keep the reveal to one simple, clear fact ("You never left the house"); the owner found the pillow reveal confusing.
- Last line: a twist that makes people rewatch, then a comment question on screen. Try to end on the same picture as the start so it loops.

## Characters
- **The geeked guy** ("you"): brown skin, messy dreads with a few gold beads, purple hoodie with white strings, jeans, white shoes. Droopy half-open red-veined eyes with red under-eye bags and rosy cheeks (face2() in episode 001). Faces: daze, side, side2, down, wide, happy.
- **Mom**: same skin, pink robe, dark bun with pink curlers. Always catches him.
- **The friends**: teal shirt with yellow spiky hair, and orange shirt with a black cap. In episode 001 they are only in his head.
- Reuse these exact looks. Add new recurring people here the first time they appear.

## Voices (Kokoro)
- Narrator: **a 50/50 blend of am_puck and am_onyx, speed 0.8, stretched only 4% (STRETCH=1.04)**. Deep-ish but loose, lazy and goofy, never dark. The high feel comes from slow speed, long pauses and "..." inside the lines, not from lowering the pitch (too much lowering made words sound odd and menacing). Countdowns and short lists ("Mirrors... Blinker... Smooth...") are recorded one word at a time with even pauses and no long gap after (see the "count" and "mirror" lines in 001-paper-plate-driver-nomusic/voice.py). Keep it on every episode. Never copy another creator's voice.
- Mom: af_bella 1.08. Friend: am_liam 1.1.

## Content rules
- The owner chose the high, spaced-out angle and knows YouTube may limit ads on these videos (Jan 1, 2027).
- Comedy about the absurd situation and how he sees it. Never show or explain how to use anything: no real drug details, amounts, brands or where to get them.
- No swearing beyond the "as fuck" in the hook.
- Music: make **only the no-music version** (owner's call, Jan 1, 2027): voice and sound effects, no music bed, so the owner adds a song (for example "Voyage Voyage") in the YouTube app when posting. No music() calls in audio.py. Never put a real song into the video file ourselves.
- Original only: no characters, scripts, sounds or catchphrases from other creators. A trending premise is fine, but give it our own beats and twist.

## Premise list (cross off as used, never repeat)
1. ~~New Year's Eve designated driver: the wheel is a paper plate and he never left the house (001).~~
2. The self-checkout says "unexpected item in bagging area" and you think it means you personally. The helper is your math teacher, buying 40 bananas.
3. The waiter says "enjoy your meal" and you say "you too". Then you can't stop thinking about it for a week, in one night.
4. The dentist asks you a question with both hands in your mouth.
5. The automatic doors won't open for you, only for everyone else.
6. Mom says "we have food at home". The food at home is one onion.
7. The teacher says "pick a partner" and everyone pairs up in half a second.
8. The group chat goes silent right after your message.
9. The GPS says "recalculating" for the ninth time and you start apologizing to it.
10. Grandma asks at dinner "so, are you dating anyone?"

## Making an episode
Same engine as animals/: studio/world.js, studio/film.py, studio/build.sh. Filming runs on GitHub ("Film geeked episodes").
1. Copy 005-midnight-snack (the model) to geeked/episodes/NNN-short-name, with the current geeked/shared/ files. Make one version only, with no music.
2. Write the lines in voice.py, the shots in main.js and the sound in audio.py. Shots and sounds are keyed to line numbers (s0(i), e0(i), st(i)).
3. Check syntax: `cp main.js /tmp/c.mjs && node --check /tmp/c.mjs`.
4. Push to main. The workflow records the voice, films, and adds NNN-short-name.mp4 to media-geeked and geeked-preview (about 6 minutes).
5. Download it by the media-geeked commit sha (raw links cache for minutes), pull 12 stills with ffmpeg and check them. Fix and push again until clean. 25 to 35 seconds, with sound.
6. Add it to geeked/episodes.json with "status": "ready", file link, title, description and tags.

## Title, description, tags
- Title: "You're geeked asf and [situation]" (the title keeps "asf"), one emoji, #shorts. Under 60 characters.
- Description: one line plus the comment question, then #shorts #geeked #animation #funny and one topic tag.

## Owner's style notes (Jan 1, 2027, these win over older lines above)
- Same 3D character in an **orange hoodie** (dreads, droopy red-veined eyes). Episode 001 used purple; from 002 on he is orange.
- **Deep, casual male narration with fast delivery and random emphasis.** Narrator blend at speed 1.05, stretch 1.03, short gaps (geeked/shared/voicekit.py). All-caps words are shouted on screen and spoken in lower case so the voice engine doesn't spell them.
- **Huge yellow subtitles with black outlines**; all-caps lines shake; swears are spelled out in the voice and censored on screen (f*ck, b*tch).
- **Quick zooms on words like "BRO", "NAH", "WHAT THE FUCK"** with a thump sound (base.js zoomAt, sfx.py emphasis_thumps).
- **A new visual gag every 2 to 3 seconds** (one shot per line, split long lines). No long introductions: straight into the situation.
- The owner may send his own scripts. Use them as written; only change what the rules here require (for example a college or office setting instead of a school, so the character never reads as under 18).
- Shared code: copy geeked/shared/base.js, voicekit.py and sfx.py into each new episode folder (the film server only serves the episode folder). 005-midnight-snack is the model for new episodes.

## Narrator voice spec (owner, Jan 2, 2027; this wins over older voice lines)
- An original voice: young, male-sounding, casual American accent, slightly raspy and laid-back, naturally fast conversational speech, a little slurred and relaxed.
- Random changes in pitch and emphasis; deadpan with bursts of excitement; natural pauses and breaths. Sounds like telling a friend the most ridiculous story ever.
- Not a professional narrator, not a deep trailer voice, not robotic, not an exaggerated cartoon voice. The same voice for the whole video.
- Use the owner's reference video only as a guide to delivery. Never clone or impersonate that creator's voice.
- Owner APPROVED this voice on Jan 1, 2027 ("Sounds right"): keep it for every episode. Current build (geeked/shared/voicekit.py + sfx.py, copy both into each episode): 75% am_puck + 25% am_michael, speed 1.12, faster and higher on shouted lines, slower and lower on short deadpan lines, small random pitch and pace changes, a breath every few lines, very light warmth (no noise layer, no saturated mix, faded word pieces: these made a crackle). The voice engine has limits: if the owner wants more realism, the best option is him recording the narration himself.

## Series format v2 (owner, Jan 2, 2027: this wins over every older line above)
The owner said the grandma episode "doesnt actually feel like hes geeked" and sent "The Midnight Snack Incident" (episode 005) as the new model.
- Signature intro, IDENTICAL in every episode: line 0 is always ('intro',N,.95,"YOU'RE GEEKED AS FUCK.",.9) and shot 0 is always [0,(t,u)=>{intro(t,u)}] from shared/base.js (extreme close-up on a dark purple backdrop, slow zoom into his eyes, he stares into the camera). Never change, shorten or skip it.
- He is the one talking: first person, his own lines, not a narrator describing him. Other characters (mom, a voice) speak their own lines.
- Geeked delivery: low energy, slow, drawn-out, spaced out, comically confused, random bursts of excitement on all-caps lines. record(L, narr_speed=.84); deadpan lines .74 to .8; long pauses (gap .7 to 2.7) where the script has a beat.
- Story shape: an everyday urge, a big absurd imagination sequence that looks completely different from the real place (same character), then a hard cut back to reality where someone catches him, and a deadpan last line with a slow zoom into his face, then cut to black. About 45 to 60 seconds.
- Use the owner's script lines exactly as written. Never improvise lines that change the jokes.
- No CTA box at the end, no extra text tags. Keep the yellow word captions (exact words, censored on screen only).
- Character = the owner's own design, geeked/reference/character.png (also /mnt/project-files/geeked/character-reference.png), built as makeGuy() in shared/base.js: round clay-like head with light skin, short messy dark-brown dreads with a short fringe, thick short brows, big heavy-lidded red eyes with red lower lids, round button nose, pink cheeks, lazy half smile, orange shirt. Expressions: daze talk yell wide happy side side2 down. Always use this character; never redesign him between shots or episodes.
- Mouth moves with his voice (guyT in 005 main.js). It is mouth movement timed to the voice's loudness, not true lip sync.
- Clean audio: no music, a short original sound sting is fine (choir in sfx.py), no clipping, every word clear.
