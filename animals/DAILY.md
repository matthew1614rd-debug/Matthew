# Daily run for the animal channel

This is the prompt for the scheduled daily run. It makes the day's Shorts and, only when posting is on, uploads one.

1. Read animals/GUIDE.md and animals/episodes.json in the matthew1614rd-debug/matthew repo.
2. Check this week's YouTube Shorts and TikTok trend roundups for animal formats, and (once the channel is linked) the channel's own views for the last 7 days.
3. Pick 2 new premises from the 5 angles, following the rotation and "never repeat" rules.
4. Write both scripts (25 to 30 seconds), build and film both episodes, and check them as the guide says.
5. Put the files on the media-animals branch with `bash animals/publish.sh` (never studio/publish.sh, which replaces the studio channel's media branch) and add both to animals/episodes.json with "status": "ready". Push to main.
6. If animals/GUIDE.md says "Posting: OFF", stop here and report the two titles.
7. If posting is on, and only after checking that no animal upload went out today and that the studio channel's daily upload hasn't used today's Windsor limit: upload the oldest ready episode through Windsor.ai to Storyteller15, Windsor account 311038, only (never account 281758, the studio channel), at the time the guide names. Confirm the upload, set its video_id, remove "status", and push. Leave the other ready episode for the owner to schedule.
8. Report what was made and what was uploaded, with titles.
