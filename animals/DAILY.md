# Daily run for the animal channel

This is the prompt for the scheduled daily run. It makes the day's Shorts and, only when posting is on, uploads one.

1. Clone matthew1614rd-debug/Matthew and read animals/GUIDE.md and animals/episodes.json. Never repeat a premise in episodes.json.
2. Check this week's YouTube Shorts and TikTok trend roundups for animal formats, and the channel's own views for the last 7 days (Windsor.ai YouTube account 311038).
3. Pick 2 new premises from the 5 angles, following the rotation rules.
4. Make both episodes as animals/GUIDE.md "Making an episode" says: write voice.py, main.js and audio.py, push, and let the "Film animal episodes" GitHub workflow film them. Check the stills of each video and fix until clean.
5. Add both to animals/episodes.json with "status": "ready", file (the media-animals link), title, description and tags. Push to main.
6. If animals/GUIDE.md says "Posting: OFF", upload nothing. Stop and report the two titles and video links.
7. If posting is on and no animal upload went out today: upload the oldest ready episode through Zapier's YouTube "Upload Video" action with connection_id 021940fe-2bc1-805f-8749-dc047965fc14 (Storyteller15; first confirm with Find Channel on that connection that it returns channel UCPJjYwW6pUKym8ES5SWUcfA). Public, not made for kids, category 15, its saved title, description and tags, and the video link from the media-animals commit. Never use Zapier's default connection or Windsor account 281758. Set its video_id, remove "status", and push.
8. Report what was made and what was uploaded, with titles.
