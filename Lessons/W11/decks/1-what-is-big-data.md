---
marp: true
theme: msu
size: 16:9
paginate: true
title: What is big data?
description: What makes data big, and the four Vs.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-big-data-dark.png)

<!-- _class: title -->

### CMPS 1023 / BIG DATA 1 OF 3

## What is big data?

It isn't only about size.

<!-- First of three. The four Vs are on the Test 3 topic list. These decks were written from the topic list and the Eleven Tips handout, since there were no older slides. -->

---

## What did you leave behind today?

Think back to when you woke up.

- What did your **phone** record?
- What did you **tap**, **like**, **watch**, or **skip**?
- Did you **buy** something? Drive past a **camera**?

Now multiply that by everybody.

<!-- Take a few answers. Location, sleep, songs skipped, card swipes, D2L logins. The point is that most of it is recorded without anyone deciding to write it down. -->

---

## Big data

Data becomes **big** when the usual tools can't keep up with it.

It might be:

- **too much** to fit on one computer
- coming in **too fast**
- in **too many** different forms

So "big" isn't one number. What was big in 1990 fits on your phone now.

<!-- NIST's version: extensive datasets, primarily in the characteristics of volume, variety, velocity, and/or variability, that require a scalable architecture for efficient storage, manipulation, and analysis. Scalable means you can add more computers as you need them. -->

---

<!-- _class: walk -->

## The four Vs

![Volume, velocity, variety, and veracity.](../images/v-all.svg)

Four questions to ask about any set of data.

Three of them make data **big**. The last one asks if you should **believe** it.

<!-- All four are on the Test 3 topic list. Other lists have three, five, or even more. People like Vs. This course uses these four. -->

---

<!-- _class: walk -->

## Volume

![Volume is lit up. How much?](../images/v-volume.svg)

**How much** is there?

- The Rubin Observatory, a telescope in Chile, makes about **10 terabytes** every day.
- NOAA keeps more than **60 petabytes** of weather, ocean, and climate records.

How big is that?

<!-- Sources: rubinobservatory.org, and NOAA's National Centers for Environmental Information, ncei.noaa.gov. The next slide has the units. -->

---

## How big is that?

| Size | Is 1,000 of the one above | About as much as |
| --- | --- | --- |
| **Megabyte** (MB) | kilobytes | A minute of music |
| **Gigabyte** (GB) | megabytes | A few hundred photos |
| **Terabyte** (TB) | gigabytes | A whole laptop, full |
| **Petabyte** (PB) | terabytes | 1,000 of those laptops |

NOAA's 60 petabytes would fill about **60,000** laptops.

<!-- The comparisons are rough. Photos vary from 2 to 5 MB. Some people count by 1,024 instead of 1,000, from the powers of two in week 1. The difference doesn't matter here. After peta comes exa. -->

---

<!-- _class: compact -->

## A billion is bigger than it sounds

Count one number every second. How long would it take?

```python
def days(number):
    return number / 60 / 60 / 24

print("A million: ", round(days(1000000), 1), "days")
print("A billion: ", round(days(1000000000) / 365, 1), "years")
```

```text
A million:  11.6 days
A billion:  31.7 years
```

The whole program is [how_long.py](../examples/how_long.py). It does a **trillion**, too.

<!-- Have them guess first. Hardly anybody guesses 31 years. A trillion is about 31,710 years. The function is from week 7. -->

---

<!-- _class: walk -->

## Velocity

![Velocity is lit up. How fast?](../images/v-velocity.svg)

**How fast** does it come in, and how fast do you need an answer?

- YouTube has said about **500 hours** of video are uploaded every **minute**.
- Your bank has to spot a stolen card **before** the sale goes through.

If the answer comes too late, it isn't worth much.

<!-- The YouTube number is one the company has used for years, most recently dated 2022, so call it a rough figure. Rubin is another good example: it's built to send up to about 7 million alerts a night, about a minute after each picture. -->

---

<!-- _class: walk -->

## Variety

![Variety is lit up. How many kinds?](../images/v-variety.svg)

**How many kinds** are there?

| | It looks like | For example |
| --- | --- | --- |
| **Structured** | Rows and columns | A gradebook, a bank statement |
| **Unstructured** | Anything else | Photos, texts, voices, videos |

A computer can add up a column. Finding the **sad** songs is a lot harder.

<!-- There's a middle kind called semi-structured, like an email: the To and From lines are neat fields, and the message isn't. It isn't on the topic list. -->

---

<!-- _class: walk -->

## Veracity

![Veracity is lit up. How true?](../images/v-veracity.svg)

**How true** is it? Can you trust it?

- People **lie** on forms. "Yes, I am over 18."
- Sensors **break**, and people make **typos**.
- Bots write **fake** reviews.

**Garbage in, garbage out.** More garbage doesn't help.

<!-- Veracity means truthfulness. It's the V people forget, and the one that causes the most trouble. NIST: veracity refers to the accuracy of the data, and it uses the same garbage in, garbage out saying. -->

---

## One typo

Seven days of steps. Somebody typed one zero too many.

![Two charts. With the typo, Thursday is 71,000 steps. Without it, every day is between 5,900 and 8,100.](../images/steps.svg)

**With** the typo, the average is **16,157** steps, more than any real day.

**Without** it, the average is **7,017**.

<!-- The real number was probably 7,100. Run steps.py to show the averages. Leaving it out is fine as long as you say so. Changing it to 7,100 is a guess. In a list of seven you can see the mistake. In a billion rows, you need a program or a graph to find it. -->

---

## One company, four Vs

A music app:

| | |
| --- | --- |
| **Volume** | Every song, every listener, every play |
| **Velocity** | Skips and plays, coming in every second |
| **Variety** | Sound, lyrics, cover art, playlists, locations |
| **Veracity** | Was that **you** listening, or your little brother? |

<!-- Ask the class to do the same thing out loud for a store, a hospital, or a football team. -->

---

<!-- _class: dark -->

## Which V is it?

1. A weather station's thermometer has been stuck at 72 for a month.
2. A hospital has X-rays, doctors' notes, and heart monitor readings.
3. A store has 20 years of receipts.
4. A self-driving car has to notice a person **right now**.
5. Half the accounts in a poll turn out to be bots.

<!-- 1 veracity. 2 variety. 3 volume. 4 velocity. 5 veracity. Some could be argued two ways. Accept it if they can explain why. -->

---

## Your turn

Pick an app on your phone.

1. Give one example of **each** of the four Vs.
2. Which V is the **hardest** for that app? Why?
3. Name one thing it knows about you that might be **wrong**.

<!-- Works as a discussion post for the online section. Example for a map app: volume is every road and every phone, velocity is traffic right now, variety is photos, reviews, and GPS, and veracity is a store that closed last year. -->

---

<!-- _class: dark -->

## What to Remember

- **Volume:** how much?
- **Velocity:** how fast?
- **Variety:** how many kinds?
- **Veracity:** how true?
- Big means the **usual tools** can't keep up.

Next: what do people **do** with it?

<!-- If time is short, skip the counting program and the music app. Keep the four Vs and the typo. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
