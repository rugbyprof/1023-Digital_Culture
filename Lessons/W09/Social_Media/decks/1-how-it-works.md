---
marp: true
theme: msu
size: 16:9
paginate: true
title: How social media works
description: Who uses it, how it makes money, and how a feed decides.
footer: CMPS 1023 / The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-social-dark.png)

<!-- _class: title -->

### SOCIAL MEDIA 1 OF 3

## How social media works

It's free. So who's paying?

<!-- First of three. Social media is in week 9 of the schedule, but it isn't on the Test 3 topic list, and there were no older slides. These connect to the Cultures and Technology article. -->

---

## What did you see first today?

Think of the first thing in your feed this morning.

- Who **made** it? Do you **know** them?
- Did you **ask** to see it?
- Why was that one **first**?

Somebody decided. Or some**thing** did.

<!-- Nobody has to show their phone. If someone doesn't use social media, ask about YouTube or a store's "recommended for you." -->

---

## What makes it "social"?

TV and newspapers go from **a few** to **many**.

On social media:

- **anyone** can post
- you have a **profile**
- you're **connected** to other people
- people can **answer back**

So is YouTube social media? Is a group chat? A video game?

<!-- The article calls this many to many, on page 7. There's no single right answer to the last line. YouTube has all four. A group chat has no public side. Many games have all four too. -->

---

## It hasn't been around long

| Year     |                                                          |
| -------- | -------------------------------------------------------- |
| **1997** | SixDegrees: profiles, and lists of friends               |
| **2004** | Facebook, for students at one college                    |
| **2005** | YouTube                                                  |
| **2010** | Instagram                                                |
| **2018** | TikTok merges with Musical.ly, and takes off in the U.S. |

The six questions in this week's article are from **1997**, before nearly all of it.

<!-- The article is about how fast technology moves, compared with culture. Ask what was popular when they were in middle school, and where it is now. TikTok came out as Douyin in China in 2016. -->

---

## Who uses what?

U.S. adults who say they **ever** use it, 2026:

| Age       | YouTube | Facebook | Instagram | TikTok | Snapchat |
| --------- | :-----: | :------: | :-------: | :----: | :------: |
| **18–29** |   95%   |   69%    |    79%    |  65%   |   56%    |
| **30–49** |   91%   |   78%    |    64%    |  45%   |   33%    |
| **50–64** |   85%   |   71%    |    41%    |  31%   |   13%    |
| **65+**   |   65%   |   59%    |    21%    |  11%   |    4%    |

Which one is the **most** different by age? Which is the **least**?

<!-- Source: Pew Research Center, Social Media Fact Sheet, survey from January 30 to June 18, 2026. Snapchat goes from 56 to 4, so it's 14 times as common in the youngest group. In points, Instagram has the biggest gap, 58. Facebook is the most even. Ask what an ad for a retirement home should run on. -->

---

## If it's free, who pays?

**Advertisers.** In 2025, Meta (Facebook and Instagram) took in about **$201 billion**.

About **$196 billion** of it was ads. That's **98 cents** of every dollar.

- They aren't selling you an **app**.
- They're selling advertisers your **attention**.

So what does the app need you to **do**?

<!-- Meta's 2025 results, January 2026: revenue 200.97 billion, advertising 196.18 billion, which is 97.6%. The answer is stay. The longer you stay, the more ads you see. The app also learns what you like, so the ads fit you better. -->

---

<!-- _class: walk -->

## The feed learns from you

![You stop and watch. The app writes it down, guesses, and shows you more.](../images/loop.svg)

You don't have to **like** it. Just **stopping** can be enough.

<!-- Apps can record how long you watch, what you skip, search for, share, and come back to. The set of rules that picks what's next is called an algorithm. -->

---

<!-- _class: walk -->

## Your feed isn't my feed

![Two phones with the same app and very different posts.](../images/two-phones.svg)

"**Everybody** is talking about it." Everybody in **your** feed.

<!-- This is sometimes called a filter bubble. How strong it is gets debated, since people pick a lot of it themselves. Try it: have two people open the same app and say the topics of their first three posts, if they're comfortable. -->

---

<!-- _class: compact -->

## An algorithm is somebody's choices

```python
LIKE = 1        # points for each like
COMMENT = 5     # points for each comment
FRIEND = 0      # extra points if it's from a friend
```

```text
32 A friend's photo
140 A news story
1550 An angry rant
1000 A cat video
Shown first: An angry rant
```

Nobody wrote "show **angry** posts." They wrote "**comments** are worth 5."

Angry posts get a lot of comments.

<!-- From feed.py, which uses the loops and functions from weeks 6 and 7. Real feeds use far more than three numbers, and most of them are learned by a computer and not typed in. The point holds: people decide what to aim for. The article says the same on page 9. -->

---

## Change one number

| Change          | Shown first          |
| --------------- | -------------------- |
| Nothing         | An angry rant        |
| `FRIEND = 2000` | **A friend's photo** |
| `COMMENT = 0`   | **A cat video**      |

Same four posts. A different **choice**, and a different **day**.

Which would you pick? Which would make the most **money**?

<!-- Run feed.py and let them call out numbers. Ask what they'd add: time of day, whether it's true, how old the person is. Each one is a value judgment. -->

---

## Built to keep you there

|                    | What it does                              |
| ------------------ | ----------------------------------------- |
| **Endless scroll** | There's never a good place to **stop**    |
| **Autoplay**       | You have to act to **quit**, not to go on |
| **Notifications**  | They bring you **back**                   |
| **Streaks**        | You lose something if you **skip** a day  |
| **Likes**          | You check to see if there are **more**    |

None of these is an accident. Which one works on **you**?

<!-- Compare a book, which has chapters, and a TV show, which ends. The article describes living in one endless moment, on page 10. -->

---

<!-- _class: dark -->

## Why did I see that?

1. You looked up hiking boots **once**. Now every ad is boots.
2. A stranger's video has 4 million views, and you've never heard of them.
3. Your best friend posted yesterday. You never **saw** it.
4. You watched one sad video to the end, and got **ten** more.

<!-- 1: searches are used to pick ads, sometimes from other sites too. 2: feeds show what's likely to keep you there, not only people you follow. 3: the feed isn't in order, and a friend's post may score low. 4: finishing a video counts as interest. -->

---

## Your turn

Look at your own feed for **five minutes**. Count.

1. How many posts are from people you **know**?
2. How many are **ads**, or somebody selling something?
3. How many did you **choose** to follow?
4. What does the app seem to think you **like**? Is it right?

If you don't use any, try a store's or a video site's front page.

<!-- Share only the counts, not the posts. Works as a discussion post for the online section. -->

---

<!-- _class: dark -->

## What to Remember

- On social media, **anyone** can post, and people answer back.
- It's paid for with **ads**, so it needs your **attention**.
- The feed **learns** from what you do.
- An algorithm is somebody's **choices**.
- Your feed isn't **everybody's** feed.

Next: how do you know if it's **true**?

<!-- If time is short, skip the timeline and built to keep you there. Keep who pays, the loop, and feed.py. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
