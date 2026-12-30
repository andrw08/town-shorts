# How to make a new "In this town..." Short

Vertical 1080x1920, 25 to 45 seconds, 3D blocky characters, voice and word-by-word captions.

1. Read `../LOG.md`. Never repeat a town rule or title that is listed there.
2. `bash kit/get_voice.sh` (downloads the voice once per workspace; both files must say OK).
3. Write `kit/stories/<slug>.py`: `TITLE`, `DESC`, `ST` (one list of sentences per scene, `|` splits captions, put a comma where the voice should pause), `MOOD` (one letter per scene: j happy, k sad, m danger, s sneaky), `THEME` (background music that fits the story: playful candy adventure spooky beach winter space cozy robot jungle magic silly), `SFX` (scene, sentence, seconds after the sentence starts, sound: pop jump boom win bell splash crack fall rumble sad).
4. Write `kit/stories/<slug>.js`: `F=[(t,D,S)=>{...}, ...]`, one function per scene. t = seconds, D = scene length, S = start time of each sentence. Each ends with `flush(DAY or NIGHT, cameraPosition, lookAt, fov)`. Copy the style of the two existing stories. Everything available is in `kit/lib.js` (town, person, dragon, monster, pup, car, house, cake, candy, lava, bell, mailbox, tree, glyph, conf, orb, light, halo) and `B(...)` draws a rounded box for new props.
5. `python3 kit/build.py <slug> voice` then `test`. Look at `kit/out_<slug>/test.png`. Fix anything cut off, hidden behind the captions (top 18 to 30 percent) or confusing. Check the printed pronunciations; fix odd ones with `SAY={'word':'phonemes'}` in the story file.
6. `python3 kit/build.py <slug> render 0,1,2,...` (two processes with half the scenes each is fastest, about 10 minutes), then `final`. The video is `kit/out_<slug>/<slug>.mp4`.
7. `kit/publish_file.sh <slug>` puts the video online and prints its link for the YouTube upload. Then add a row to `LOG.md`, and commit and push only the story files and `LOG.md` to main (never the mp4).

## Story rules
- A town with one strange rule, a kid called Zero (blue shirt) who breaks it or doesn't fit it, a problem, a kind or funny twist, and a question at the end.
- Suitable for all ages: no violence, weapons, blood, romance, swearing, real people, brands, politics, religion, or dangerous stunts a child could copy.
- Original characters only. Never use known characters, logos or music.
- Title: "In This Town, <rule>. <twist from Zero>." Under 100 characters.
- Description: the ending question, then `#shorts #roblox #story`.

## Music
- Every video needs a `THEME` that fits its story, and try not to use the same one twice in a row. MOOD makes the same tune happy, sad, tense or sneaky scene by scene.
- The music is made from scratch in `kit/music.py`. Never use songs from anywhere else.
- `final` prints how far the music sits under the voice. It must be 15 to 20 dB, so the voice is always easy to hear. Don't turn the music up.
