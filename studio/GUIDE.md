# Shorts studio guide

Blocky 3D comedy Shorts, 1080x1920, 30 fps, 30 to 50 seconds. Audience: 14 to 18 year olds.

## Current format (from December 30, 2026): "What if"
The owner asked to keep the narrator voice and change the videos to "What if something happened", for example "What if Earth stopped for 5 seconds?" Every new episode uses this format until they say otherwise.
- First line is the question. Then walk through it in steps (seconds, days, years) with a counter on screen, one surprising true fact per step, and a visual joke on each.
- Check the science with web search before writing, and only say what sources support. Use "could" where it depends.
- Keep it funny, not gory: people get launched or frozen like cartoons, nobody is hurt on screen.
- End on a deadpan line from someone who missed the point (the penguin: "Did something happen?", Dad: "Who touched the thermostat?!"). Vary who and how.
- Same family, look, captions and sound. Episodes 005 and 006 are the models: space set, Earth, Sun and Moon with faces, flying people, streaks, cow, penguin.
- The school and admin stories below are the old format; their pacing, look and safety rules still apply.

## Story rules
- First line is the hook and says the whole premise in under 2 seconds: "My mom just got admin commands."
- The premise is one absurd rule dropped into real teen life: school, parents, phones, siblings, games.
- A new joke or cut every 2 to 3 seconds. Escalate. Then a twist, then a callback as the last line.
- The channel owner rejected "everybody honks instead of saying hello": random noise with nothing relatable. Avoid that.
- Clean: no swearing, sexual jokes, slurs, drugs, weapons, self-harm, real people, or brands. Nothing dangerous to copy.
- Original only: no characters, scripts, sounds or catchphrases from other creators, games or shows.
- Read episodes.json first. Never repeat a premise, and don't reuse a joke from the last 10. A series sequel (teacher, little brother, or principal gets admin) is fine at most twice a week.

## Look and sound
- Narrator: am_adam sped up with RT=1.34 (see voice.py). Always this voice. Other characters use other Kokoro voices.
- Same hero ("me": black hoodie, blond hair, lime headphones) and family. Add new characters with person().
- One-word yellow captions, commands typed in the green bar, tags above heads, burst() and boom() on punchlines.
- Music drops out right before a punchline (the `off` list in audio.py).

## Making an episode
1. `bash studio/setup.sh`
2. Copy the newest episode folder to `studio/episodes/NNN-short-name`.
3. Write the lines in voice.py (`L`: scene, voice, text, pause after). Then `bash studio/build.sh <folder> voice`.
4. Rewrite the shots in main.js: `SH` is a list of [start time, function(t, u)], where u is seconds into the shot, and s0(i)/e0(i) are the start and end of line i. C(camera xyz, target xyz, fov, roll, shake) sets the camera. Update the caption rule that uses line numbers (`q:[...]`, `y:`). Build new sets when the story needs them.
5. Update audio.py: all its effects are placed by line number.
6. `sheet` at 25 or more moments and look at them. Fix hidden or cut-off faces, blocked action, wrong tags, and captions over mouths. Repeat until clean.
7. `film`, then check a few frames of final.mp4 and that it is under 60 seconds with sound.
8. `bash studio/publish.sh` with a new file name, upload, then add the episode to episodes.json and push to main.

## Ready episodes and upload limits
- An entry with "status": "ready" is finished but not uploaded. Its video is at "file" (media branch). Upload it for its publish_at with its saved title, description and tags, then set video_id and remove "status". Run publish.sh only after every ready file is uploaded, because it replaces the media branch. To keep a file there, pass it to publish.sh again.
- Windsor's free plan allows 1 YouTube upload a day (resets at midnight Pacific).
- What works so far: "my mom got admin commands" reached 1.7K views, 60 likes and 12 subs in under 12 hours.
