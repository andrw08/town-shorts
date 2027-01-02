# First: is a video already waiting?
If `READY.md` (repo root) lists a video for today's date and this run's slot, don't make a new one. Check the file (READY.md says how: get it with git, because the shell can't open the link), wait for the posting time, post that one, log it, and empty the list in `READY.md`.

# Two kinds of days (the user asked for this on 2027-01-01)
Run `python3 kit/daytype.py`. **WHEEL** days: all three videos are wheel videos (next section). **TOWN** days: all three are "In this town..." stories (everything after that). The days take turns, starting with WHEEL on 2027-01-02.

# WHEEL videos: "Spin the wheel! Who are you waking up as?"
Model: `stories/wheel-cristiano-ronaldo`. A prize wheel spins, lands on a famous person, and "you" live the true story of HOW THEY BECAME FAMOUS or the best in the world. The user's words: energetic, with sound effects, like the video they sent (a wheel of streamers, sports legends and celebrities, then one life told fast with jokes, dates and big numbers).
1. `python3 kit/spin.py` picks the person for real. Use its winner, names and slice. If true facts are too thin, or the person has died recently or is in serious bad news right now, spin again.
2. **Check every fact first** with WebSearch: at least two good sources each (official sites, big news or sports outlets, the person's own interviews). Write the facts and sources as a comment in the `.py`. Anything that changes (goals, followers, titles) must be checked that day and said loosely ("almost a thousand goals"). If you can't confirm it, leave it out.
3. **Real person rules, no exceptions:** adults only. Only public, already well-known career and childhood facts they have shared themselves. Nothing about dating, family trouble, health, religion, politics, crime, lawsuits, drama, money problems of others, or rumors. Never make up quotes, feelings presented as fact, or events. Be kind: jokes are about the situation, never about looks, race, accent or body. Don't say or hint that they made or approve the video.
4. **Never draw the real person.** Zero plays "you": same face, hair and duck, in a plain shirt that fits the job (see `KIT`, `GRN`, `BOY`). No real logos, team badges, brand names on signs, or product designs. Names as words are fine.
5. Story shape, 32 to 40 seconds, 80 to 110 words, said fast and excited (SPEED 1.07 to 1.12):
   - 0 to 2 s: wheel already spinning in frame 1, "Spin the wheel! Who are you waking up as?"
   - 2 to 4 s: it lands, the name slams down, confetti, bell, cheer.
   - 4 to 7 s: the promise ("You become one of the greatest soccer players ever! But it starts here.").
   - Then childhood, the problem, the thing everybody laughed at, leaving or losing something, hard work (three super quick cuts), the big break.
   - The single most famous moment in slow motion with about 3 seconds of no talking (`HOLD`), a shockwave and the crowd.
   - Two huge numbers, then a last line that flips the joke from the start ("Not bad for a crybaby.").
   - "So, who's next?" back at the wheel, ending on the same picture as frame 1.
6. A sound on every hit: aim for 50 or more in `SFX`. Extra sounds: tick, cheer, kick, cry. `SPIN=[(scene,win,number of names,4)]` makes the wheel click by itself in time with the picture. A new place, angle or surprise every 1 to 2 seconds.
7. Helpers in `lib.js`: `wheelstage(t,angle,names,{win,sp})`, `spinA(u,win,n)`, `SHOW`, `stadium(t,{up,net})`, `STAD`, `ball(matrix,size)`, `SIGN(...)` for real words, `glyph` for big numbers. Look in the model for an island, sea, pier, brick alley, scoreboard and fireworks. Build new places that fit the person: a stage, a bedroom with a computer, a gym, a track.
8. Themes don't matter on wheel days. Instead use three different kinds in a day when you can (sports legend, streamer, celebrity); `spin.py` helps with that.
9. Title: "You Spin the Wheel and Wake Up as <Name>" (or a close variation, under 100 characters). Description: a question, then `#shorts` and two hashtags that fit. Write the kind in the Theme column of `LOG.md` and name the slug `wheel-<name>`.
10. Ages and tone: the "Who it's for" section counts here too. The voice, captions, realistic look, avatars, camera and "keep people watching" sections also apply. The town law, town sign and made-up story rules don't.

# How to make a new "In this town..." Short

Vertical 1080x1920, 25 to 45 seconds, 3D blocky characters, voice and word-by-word captions.

1. Read `../LOG.md`. Never repeat a town rule or title that is listed there.
2. `bash kit/get_voice.sh` (downloads the voice once per workspace; both files must say OK).
3. Write `kit/stories/<slug>.py`: `TITLE`, `DESC`, `ST` (one list of sentences per scene, `|` splits captions, put a comma where the voice should pause), `MOOD` (one letter per scene: j happy, k sad, m danger, s sneaky), `THEME` (background music that fits the story: playful candy adventure spooky beach winter space cozy robot jungle magic silly), `SFX` (scene, sentence, seconds after the sentence starts, sound: pop jump boom win bell splash crack fall rumble sad).
4. Write `kit/stories/<slug>.js`: `F=[(t,D,S)=>{...}, ...]`, one function per scene. t = seconds, D = scene length, S = start time of each sentence. Each ends with `flush(DAY or NIGHT, cameraPosition, lookAt, fov)`. Copy the style of `stories/sleepwalk-town.js` and `.py`: that is the look and pace the user wants. Everything available is in `kit/lib.js` (town, person, dragon, monster, pup, car, house, cake, candy, lava, bell, mailbox, tree, glyph, conf, orb, light, halo) and `B(...)` draws a rounded box for new props.
5. `python3 kit/build.py <slug> voice` then `test`. Look at `kit/out_<slug>/test.png`. Fix anything cut off, hidden behind the captions (top 18 to 30 percent) or confusing. Check the printed pronunciations; fix odd ones with `SAY={'word':'phonemes'}` in the story file.
6. `python3 kit/build.py <slug> render 0,1,2,...` (two processes with half the scenes each is fastest; about 45 minutes for 30 seconds of video, so run both in the background and check with foreground waits of 9 minutes or less), then `final`. The video is `kit/out_<slug>/<slug>.mp4`.
7. `kit/publish_file.sh <slug>` puts the video online and prints its link for the YouTube upload. Then add a row to `LOG.md`, and commit and push only the story files and `LOG.md` to main (never the mp4).

## Style: few words, big action (the user asked for this look every time)
- 60 to 85 spoken words. The pictures tell the story. 25 to 35 seconds.
- Two or three camera cuts per scene, each from a new angle: low, high, straight up, over the shoulder. Use `shots(...)`, not `flush(...)`.
- Zero does one TINY thing (squeaks a duck, taps a button, blinks) and the effect is ENORMOUS. That moment gets slow motion, an orbiting camera, a shockwave and about 3 seconds with no talking (`HOLD`).
- One monster or big thing is enough. Everything moves: hats, leaves, hair, water, clouds.
- Every sound lands on the exact frame of the hit. Cut the music just before the big moment (`MUSIC`) and bring it back after.
- Zero always has his rubber duck on his shoulder (in scary stories set `window.NODUCK=1` at the top of the js).
- The last line stops half way ("And that's why...") so it runs straight into the first line when the Short loops. Then the ending question goes in the description only.
- Same Zero every time. Everyone else gets their own colors.

## Effects in `lib.js`
- `shots(t,D,[[start,ENV,eyeFrom,eyeTo,lookFrom,lookTo,fov,roll,{orbit:1.5}],...])` cuts with a punch. `orbit` swings around the look point (radians), `{soft:1}` turns the punch off. Look for a camera inside a prop or person.
- `slow(t,start,length,speed)` slow motion. `shock(x,y,z,u,color,R)` blast, u from 0 to 1. `debris(x,y,z,seconds,n,colors)`, `rush(t)` speed lines, `bolt(a,b,t)` lightning, `aura(x,y,z,t,color)`, `smoke`, `leaves`, `snow`, `motes`, `zzz`, `nightcap`, `duck`, `light(x,y,z,radius,color,power)`, `halo`.
- Every frame you may set `FX.shake`, `FX.rad` (zoom blur), `FX.flash`, `FX.ca`, `FX.dof`, `FX.sat`.
- Skies: DAY, NIGHT, GOLD (sunset), STORM, DAWN, or copy MOON from sleepwalk-town.
- `person` options: walk, arm, elbow, out, mouth, brow, look, hy, hp, roll, sq (squash), sleep, night (cap color), glow (eyes), aura, wave, noduck, quiet (mouth ignores the voice).
- Surfaces for `B(...)`, as the number after the color: -1 grass, -2 wood, -3 roof, -4 plaster, -5 road, -6 cloth, -7 shiny, -8 fluffy, -9 stone.
- Extra timing in the `.py`: `PRE={scene:quiet seconds before the first word}`, `HOLD={scene:extra seconds after}`, `TAIL`, `MUSIC=[(scene,seconds,volume)]`. Extra sounds: squeak stomp whoosh snore hit rise boom.
- Besides `test`, draw a few action moments between the words too, since most of the action happens there.

## Realistic look (the user asked for this, always keep it)
- Surfaces are automatic for people, houses, trees, grass and the giant. For new props use the numbers above plus: -10 hair, -11 skin, -12 fur, -14 lit window.
- Copy `MOON` for nights. `wet:1` in a sky gives a wet road with real reflections (0 is dry, .4 is damp) and `hz` is the haze in the air (.3 to .6). For one shot set `FX.wet` or `FX.hz`; use `FX.hz=.1` when a bright `light(...)` sits close to the camera, or it fogs the picture.
- Light like a film: one cool or warm main light, warm lamps, dark corners. Keep faces lit with a soft `light(...)` in front. Don't light everything evenly.
- Feet must not slide. When someone walks at speed v, use `walk:t*r` with r=2.6+v*.9 and `stride:Math.asin(Math.min(.9,v*PI/r/3))` (see `slp` in sleepwalk-town).
- Camera moves blur by themselves (`FX.mb=0` turns it off).
- It draws slowly (about 2.4 seconds per frame for one process), so 30 seconds at 60 fps takes about 45 minutes with two processes.

## Story rules
- A town with one strange rule, a kid called Zero (blue shirt) who breaks it or doesn't fit it, a problem, and a twist that fits the theme.
- Suitable for all ages: no violence, weapons, blood, romance, swearing, real people (town stories only), brands, politics, religion, or dangerous stunts a child could copy.
- Original characters only. Never use known characters, logos or music.
- Title: "In This Town, <rule>. <twist from Zero>." Under 100 characters.
- Description: the ending question, then `#shorts #roblox #story`.

## Music
- Every video needs a `THEME` that fits its story, and try not to use the same one twice in a row. MOOD makes the same tune happy, sad, tense or sneaky scene by scene.
- The music is made from scratch in `kit/music.py`. Never use songs from anywhere else.
- `final` prints how far the music sits under the voice. It must be 15 to 20 dB, so the voice is always easy to hear. Don't turn the music up.

## The rule must be CRAZY (the user asked for this)
- Every video starts "In this town," and then one ridiculous law or rule that makes people say "wait, what?". Best form: "it's illegal to ...", "nobody is allowed to ...", "you must ... or ...". It should be about something everybody does every day, so viewers imagine living there. "Something strange lives here" is not enough: it has to be a RULE.
- Good kinds of rules: illegal to look under your bed, everyone must walk backwards on Mondays, nobody may say their own name after dark, you must ask permission from your chair before you sit. Invent new ones. The user pointed to another channel's "In This Town, It's Illegal to Finish a..." as the kind of title they like: same kind of idea, never that rule or that story.
- Zero breaks the rule in the first half and the title says so: "In This Town, It's Illegal to Look Under Your Bed. I Looked."

### The story shape the user likes (from a Short they filmed for us)
1. Seconds 0 to 4: a giant sign with the crazy law, Zero in front of it, the voice reading it out. Use `lawsign(x,z,'TOWN LAW No. 27',['IT IS ILLEGAL','TO ...'],size)`; new law number each time. Keep every word readable: nobody in front of the words. `SIGN(matrix,w,h,heading,[lines],{bg,fg,hd})` puts real words on anything (posters, doors, notes, shop signs).
2. Then 3 or 4 quick examples of how the law ruins normal life, each in a different place: home, school, shop, street, bus. Each one is a small joke or a small scare, and somebody gets caught for breaking it.
3. Zero breaks the law, and the big moment happens.
4. Near the end we learn WHO made the law and WHY, and the reason is surprising (silly, sweet or spooky, to fit the theme).
5. The law changes or comes true, then the loop ending.
Use many different places in one video, and characters with different hair, clothes and ages. Invent every law, character and line: never reuse the ones from that Short (finishing sentences, a judge in love).
The newest model for the opening and pace is `stories/grow-up-town-v2`; for look also use `under-bed-town` and `sleepwalk-town`.

## Who it's for (the user asked for this)
Clean enough for any kid, but fun for teens and adults too. Aim at about ages 9 to 16, never at toddlers.
- Keep out: anything inappropriate (swearing, rude or sexual jokes, blood, injury, weapons, drugs, alcohol, bullying played for laughs, dating between kids).
- Also keep out anything babyish: sing-song or talking-down narration, "yay, let's count!", potty jokes, a moral spelled out at the end, cute-for-cute's-sake plots.
- Use instead: dry, deadpan humor, clever twists, real suspense, feelings that are shown and not explained. Zero talks like a smart, slightly sarcastic kid of about 13. Trust viewers to get the joke.
- Scary means tense and creepy, not gory or cruel, and Zero is never shown hurt.
- Test: would a 7-year-old's parent be fine with it, AND would a 15-year-old keep watching? Both must be yes.

## Hook (first seconds)
- Get straight to the point. The first sentence is the town's strange rule, said in under 3 seconds, with no greeting, intro or slow scene-setting.
- The very first picture must already show that strange thing happening. By about second 5 the viewer knows the rule and what could go wrong.

## Themes: one per video
- Every story has exactly one `KIND`: funny, scary, friends, love or family. The whole video stays in that theme, from the first line to the last. Never mix them (no jokes in a scary one, no scares in a funny one).
- Any order is fine, but all videos on the same day must have different themes, and try not to repeat the last video's theme. Over a week, use all five.
- funny: silly rule, silly twist. scary: spooky from start to finish with an eerie ending, but safe for all ages (shadows, glowing eyes, strange sounds; no blood, injury, death or weapons, nobody gets hurt). friends: loyalty, making a friend, saying sorry. love: caring and kindness, such as grandparents who still dance, a pet who waits at the door, or a neighbor who helps; never crushes, dating or kissing between kids. family: brothers and sisters, parents, grandparents.
- Match the music THEME and MOOD letters to the KIND. Slow the voice a little for scary, love and sad moments with `SPEED={scene: 0.9}`.
- Write the KIND in the Theme column of `LOG.md`.

## Characters look like Roblox avatars (the user asked for this)
- `person()` already does it: square torso, straight block arms and legs, rounded block head, flat printed face, hair made of curved strands. Don't add fingers, noses, ears or round cheeks.
- Head tops are at about y 4.1, lower than in the older stories, so aim cameras at y 3.3 to 3.6 for faces. Redraw tests when copying old shots.
- Extra options: `sit:1` (`kn:0` legs straight out, `kn:1` legs hanging), `sock:color`, `hr` head tilt. `p.short:1` gives short sleeves.
- `LK(matrix,width,length,bend,color,thickness)` draws one curved pointed strand: hair, fur, grass, claws, spikes.

## What the best Shorts makers do (researched 2027-01-01, the user asked for this in every video)
Sources: Jenny Hoyos interviews ("Shorts Genius Shares Everything She Knows" and Creator Science episode 167), Paddy Galloway's study of 5,400 Shorts, the MrBeast production guide, YouTube's Shorts lead Todd Sherman. Only Galloway's is measured data (2023, and it shows links, not causes); the rest is expert advice. Model: `stories/grow-up-town-v2`.
1. **Frame 1 works with the sound off.** One picture must already show the law AND somebody breaking it (a giant kid behind a "no growing up" sign). Would this frame work as a thumbnail? If not, change it. Good Shorts keep 70 to 90 percent of people from swiping; under 60 percent rarely do well.
2. **Hook plus promise by about second 3 or 4.** Line 1 is the law. Line 2 is a short promise of what is coming ("I grew sixty feet."), with a picture of it. Then go back and tell how it happened.
3. **Join scenes with BUT or SO, never "and then".** Each scene is caused by the last one or goes against it.
4. **Simple words.** About 5th grade level or lower, short sentences. Simple words, not babyish jokes.
5. **Length about 34 seconds, 30 to 38 is fine.** Only as long as the story needs. Every second must earn its place: cut any pause over half a second that isn't the big moment or the last quiet beat.
6. **Keep the promise, then make it bigger.** Show at least what the title and hook said, and add a twist.
7. **Make it personal.** Zero wants or loses something, so people care how it ends.
8. **End right on the payoff.** Never sound like it's wrapping up (no "so in the end"). Write the last line first. Last frame equals first frame, so it loops.
9. **After posting**, if the user shares the YouTube Studio retention graph, find the second where it drops and fix that in the next video.

## Keep people watching to the end (the user asked for this)
- Open a question in the first 6 seconds that only the last line answers ("There are three rules. I forgot rule three."). Never answer it early.
- Something new every 2 to 3 seconds: a new place, angle, sound or surprise. Each step is bigger than the last one.
- Go very quiet just before the big moment, and again just before the last twist.
- Hide one small thing that people only notice when they watch again.
- The last frame matches the first frame (same camera and pose), so the loop is invisible.
- Inside scenes: see `under-bed-town` (`room`, `bed`, moonlight through a window, `floor:1` for a shiny floor). `shock(...,R,1)` is the soft version for indoors.
- Captions go away by themselves in scenes where `HOLD` is 1 or more.
- If a caption covers a face or a sign, move it for that scene with `CAPY={scene:pixels from the top}` in the `.py` (normal is 350, do not go under 200).
- Themes rotate: never the same theme as the last video, and never twice in a day.

## Big files
If the finished mp4 is over 45 MB, shrink it before publishing: `ffmpeg -i in.mp4 -c:v libx264 -b:v 7M -maxrate 11M -bufsize 16M -preset veryfast -pix_fmt yuv420p -c:a copy -movflags +faststart out.mp4`.

## Ideas to use
- None waiting. Invent a new one.

## Channel name
On 2026-12-31 YouTube started showing the channel as "This Crazy Town" (id UCwOhSoxmoSexf7-M72CRENQ) for the same connection that used to show "crazy stories". Either name is fine after an upload; mention any other name in the report.
