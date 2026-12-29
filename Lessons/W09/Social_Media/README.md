# Social Media

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 9**

It's free, it's everywhere, and it's very good at keeping you there. How does it work, how do you know what's true, and how do you use it without it using you?

This goes with this week's article, [Cultures and Technology](../README.md). You can do them in either order.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [How social media works](#1-how-social-media-works) | [HTML](./decks/1-how-it-works.html) · [PDF](./decks/1-how-it-works.pdf) · [source](./decks/1-how-it-works.md) |
| 2 | [True, false, or for sale?](#2-true-false-or-for-sale) | [HTML](./decks/2-true-false-or-for-sale.html) · [PDF](./decks/2-true-false-or-for-sale.pdf) · [source](./decks/2-true-false-or-for-sale.md) |
| 3 | [You, online](#3-you-online) | [HTML](./decks/3-you-online.html) · [PDF](./decks/3-you-online.pdf) · [source](./decks/3-you-online.md) |

After this lesson you should be able to:

- say what makes social media different from TV or a newspaper
- explain how it makes money, and how a feed decides what to show
- check a post with four quick moves
- describe your digital footprint, and who might look at it
- make some rules of your own, and give reasons for them

---

## 1. How social media works

On social media anyone can post, you have a profile, you're connected to other people, and they can answer back.

### Who uses what

U.S. adults who say they ever use it, 2026:

| Age | YouTube | Facebook | Instagram | TikTok | Snapchat |
| --- | :---: | :---: | :---: | :---: | :---: |
| **18–29** | 95% | 69% | 79% | 65% | 56% |
| **30–49** | 91% | 78% | 64% | 45% | 33% |
| **50–64** | 85% | 71% | 41% | 31% | 13% |
| **65+** | 65% | 59% | 21% | 11% | 4% |

### Who pays

Advertisers do. In 2025, about 98 cents of every dollar that Meta (Facebook and Instagram) took in came from ads. The longer you stay, the more ads you see.

### How a feed learns

![You stop and watch. The app writes it down, guesses what you'll watch next, and shows you more.](./images/loop.svg)

The rules that pick what's next are called an **algorithm**. People decide what it should aim for.

[feed.py](./examples/feed.py) is a tiny feed with three rules. The angry rant comes first, because comments are worth five points. Change the numbers at the top, and something else wins. It uses the loops and functions from weeks [6](../../W06/README.md) and [7](../../W07/README.md).

![Two phones show very different posts from the same app at the same minute.](./images/two-phones.svg)

"Everybody is talking about it" means everybody in **your** feed.

---

## 2. True, false, or for sale?

![One person posts it, three share it, then nine, then twenty-seven.](./images/spread.svg)

A study of about 126,000 stories on Twitter found that false ones were 70% more likely to be shared, and that people did most of it, not bots. False stories were more surprising.

### Four moves: SIFT

| | | Ask |
| --- | --- | --- |
| **S** | **Stop** | Do I know who this is? How does it make me feel? |
| **I** | **Investigate** the source | Who are they, and what do they want? |
| **F** | **Find** better coverage | Is anyone I trust saying it too? |
| **T** | **Trace** it back | Where did it come from first? |

Don't stare harder at the post. **Leave** it, and see what others say.

### Watch for

- a real photo with a **new story**
- a video that's **cut short**
- an account that's one letter **off**
- something made by **AI**
- a **screenshot** with no link
- a **paid** post that doesn't say so. In the U.S., people who are paid, or given something free, are supposed to tell you clearly

---

## 3. You, online

It can help you and hurt you, sometimes on the same day.

In one experiment, people who turned off Facebook for four weeks felt a little better, and spent more time with friends and family. They also knew less of the news. It was one site, in 2018, so it doesn't settle everything.

Remember that people post the trip, and not the laundry.

### Your digital footprint

It's everything about you online: what you post, what apps record, and what **other people** post about you.

In a 2017 survey, 70% of U.S. employers said they looked at people's social media before hiring. 54% had found something that made them not hire someone, and 44% had found something that made them hire someone.

### Before you post

- Does it say when your home is **empty**?
- Does it show your **address**, your license, or an ID?
- Does it answer a **security question**?
- Is somebody else in it? Did you **ask** them?

### If someone's being cruel

Don't join in, and don't share it. If it's happening to you, save it, block them, and tell someone you trust. In the U.S., you can call or text **988** at any hour if you're having a hard time.

---

## Getting ready for the assignment

The [Social Media Assignment](../1023_Social_Media_Assignment_Spring_27.pdf) has three parts, one for each set of slides. The "Your turn" slide at the end of each set is good practice for it.

1. **Count a feed.** Sort 20 posts into groups.
2. **Check a post.** Use all four SIFT moves, and keep the links as you go.
3. **Make your own rules.** You'll follow one for two days, so don't start on the night it's due.

---

## Practice

1. A radio station has 50,000 listeners. A student's page has 50. Which one is social media, and why?
2. In [feed.py](./examples/feed.py), what comes first if `LIKE = 0`, `COMMENT = 0`, and `FRIEND = 1`?
3. Each person who sees a post gets two others to share it. The first person posts it. How many new people share it in round 5?
4. Which of the four moves is it?
   - a. You search to see if a news site has the same story.
   - b. You notice that you're angry, and put the phone down.
   - c. You find the first person who posted the photo.
   - d. You look up who runs the account.
5. "I set my page to private, so nobody else will ever see it." What's wrong with that?
6. A friend says, "I turned off my social media and I'm happier, so it makes everybody unhappy." What would you say back?
7. Name one thing in your digital footprint that you didn't put there.

<details>
<summary>Some answers</summary>

1. The student's page. It isn't about size. People can answer back and connect with each other, and anyone can start one.
2. The friend's photo. It gets 1 point, and everything else gets 0.
3. 32\. It doubles every time: 2, 4, 8, 16, 32.
4. a. Find better coverage. b. Stop. c. Trace. d. Investigate the source.
5. Anyone who can see it can take a screenshot. The company can see it, too.
6. One person isn't evidence about everybody, and other things may have changed at the same time. In the experiment, people felt a little better on average, but it wasn't a big change, and not everyone is average.
7. For example: a photo you're tagged in, a team list, or what an app recorded about where you went.

</details>

---

## Where the facts come from

| Fact | Source |
| --- | --- |
| Who uses what | [Pew Research Center, Social Media Fact Sheet](https://www.pewresearch.org/internet/fact-sheet/social-media/), survey from January to June 2026 |
| Meta's money | [Meta, full year 2025 results](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx) |
| False stories spread faster | [Vosoughi, Roy, and Aral, *Science*, 2018](https://news.mit.edu/2018/study-twitter-false-news-travels-faster-true-stories-0308) |
| SIFT | [Mike Caulfield, 2019](https://hapgood.us/2019/06/19/sift-the-four-moves/) |
| Cold and batteries | [Apple](https://support.apple.com/118431) |
| Paid posts | [Federal Trade Commission guides, 16 CFR 255.5](https://www.law.cornell.edu/cfr/text/16/255.5) |
| Turning off Facebook | [Allcott and others, *The Welfare Effects of Social Media*, 2020](https://www.nber.org/papers/w25514) |
| Employers | [CareerBuilder survey, 2017, reported by Staffing Industry Analysts](https://www.staffingindustry.com/news/global-daily-news/social-media-candidate-screening-record-high-survey-finds) |

Looked up in December 2026.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all three decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
