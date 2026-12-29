# Record your video

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 14**

Your slides are done. Now teach them to us, in your own words, in **5 to 10 minutes**. **Post the video on the D2L discussion board this week.** The exact date is in D2L.

The rules and the points are on the [assignment sheet](../../CMPS-1023-Presentation-Guide.pdf).

**Also this week:** Wednesday, April 28 is the last day to drop with a W.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [Practice out loud](#1-practice-out-loud) | [HTML](./decks/1-practice.html) · [PDF](./decks/1-practice.pdf) · [source](./decks/1-practice.md) |
| 2 | [Record it, and post it](#2-record-it-and-post-it) | [HTML](./decks/2-record-and-post.html) · [PDF](./decks/2-record-and-post.pdf) · [source](./decks/2-record-and-post.md) |

After this lesson you should be able to:

- talk from three words, and not a script
- fit what you want to say into the time you have
- record yourself and your slides, and fix one part without starting over
- figure out how big a video will be
- post it so that everyone can open it

---

## 1. Practice out loud

![A script of four lines on the left. On the right, a card with three words: 2007, basic, free.](./images/three-words.svg)

Aim for seven minutes:

![Hook, 1 minute. Background, 1 minute. Three points, 3 minutes. The other side, 1 minute. Your answer, 1 minute.](./images/seven.svg)

### Time it

Write down the seconds for each slide, then run [talk_timer.py](./examples/talk_timer.py). Paste it into an [online editor](https://www.programiz.com/python-programming/online-compiler/), and select Run. It tells you if you're between 5 and 10 minutes, and which slide is the longest.

### Four times is enough

![1: alone, out loud. 2: with a timer. 3: record it, and watch one minute. 4: for a person, or a pet.](./images/rounds.svg)

---

## 2. Record it, and post it

| | PowerPoint | ScreenPal |
| --- | --- | --- |
| **Start** | **Record**, near the top right | Start the recorder, and choose the screen and the camera |
| **If you mess up** | Do that one slide over | Pause, and go on |
| **Finish** | **Export**, and you get a video | Save it as a video file |
| **Watch out for** | It doesn't record while slides are changing | The free plan stops at 15 minutes |
| **Help** | [Record your presentation](https://support.microsoft.com/en-us/powerpoint/record-your-presentation) | [ScreenPal's recorder](https://screenpal.com/screen-recorder) |

![Talk on slide 1. Stop, and change slides. Talk on slide 2. Stop, and change slides.](./images/pause.svg)

### Test 30 seconds first

Can you hear it? See your face? Read the slides? Do the animations move?

### How long will it take to upload?

![8 minutes is 480 seconds. Times 5 million bits a second is 2,400,000,000 bits. Divide by 8 to get 300 megabytes.](./images/size.svg)

The 5 million is only an example. Yours could be bigger or smaller. If it's too big, export it again at 720p ([how to](https://support.microsoft.com/en-us/powerpoint/turn-your-presentation-into-a-video)), or post a link.

### Before you post

- [ ] It's between 5 and 10 minutes
- [ ] You watched it all the way through
- [ ] We can hear you, see you, and read the slides
- [ ] You look at the camera, and you aren't reading
- [ ] Everyone in the group talks
- [ ] If it's a link, it opens in a private window
- [ ] You kept a copy

---

## Practice

1. Your slides take 20, 15, 60, 45, 70, 65, 60, 40, 30, and 5 seconds. How long is that? Is it long enough?
2. Write three words for this: "In 2009, only 40 percent of the people had an account, but four years later, it was 67 percent."
3. A 6-minute video uses 4 million bits every second. How many megabytes is it?
4. You recorded in PowerPoint, and the first word of slide 4 is missing. Why? Do you have to start over?
5. Your friend opens your link and sees "Video unavailable. This video is private." What do you change?

<details>
<summary>Some answers</summary>

1. 410 seconds, which is 6 minutes and 50 seconds. Yes.
2. For example: "40, 67, four years." Numbers are fine on a card.
3. 180\. Six minutes is 360 seconds. 360 × 4 million is 1,440 million bits, and 1,440 ÷ 8 = 180.
4. You were talking while the slide changed. No. Clear slide 4, and record only that one.
5. Change it from Private to Unlisted.

</details>

---

## Where the facts come from

| Fact | Source |
| --- | --- |
| PowerPoint doesn't record while slides change, and slides are recorded one at a time | [Microsoft](https://support.microsoft.com/en-us/powerpoint/record-your-presentation) |
| Export to 1080p, 720p, or 480p | [Microsoft](https://support.microsoft.com/en-us/powerpoint/turn-your-presentation-into-a-video) |
| 15 minutes on the free plan | [ScreenPal](https://screenpal.com/plans) |

Looked up in December 2026. Plans and buttons change, so check.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for both decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
