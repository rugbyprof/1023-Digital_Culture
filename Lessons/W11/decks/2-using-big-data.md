---
marp: true
theme: msu
size: 16:9
paginate: true
title: How big data is used
description: What big data is good for, and how it goes wrong.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-big-data-dark.png)

<!-- _class: title -->

### CMPS 1023 / BIG DATA 2 OF 3

## How big data is used

It can find what nobody would notice. It can also be wrong, very confidently.

<!-- Second of three. How is big data used? is the other Big Data question on the Test 3 topic list. Students should leave with three or four uses they can explain. -->

---

## Who uses it?

| Who | What they look at | What they do with it |
| --- | --- | --- |
| **Weather service** | Satellites, stations, ships | Forecast a storm |
| **Stores** | What people buy together | Suggest things, and stock shelves |
| **Hospitals** | Thousands of patients' records | Learn which treatments work |
| **Banks** | Every card sale | Spot the strange one |
| **Delivery companies** | Trucks, roads, packages | Plan shorter routes |
| **Teams** | Every play | Choose the next one |

<!-- For the test, students should be able to explain a few of these in a sentence, not only list them. UPS says its route system, ORION, saves about 100 million miles and 10 million gallons of fuel a year. Those are the company's own numbers. You could also use your own work here: MSU's 2018 news story describes the database you and your students built with a local doctor for cochlear implant patients. -->

---

## Three kinds of questions

| | The question | At a grocery store |
| --- | --- | --- |
| **Describe** | What happened? | We sold out of chips on Saturday |
| **Predict** | What will happen next? | We'll sell out again for the big game |
| **Decide** | What should we do? | Order twice as many by Thursday |

Each one is **harder** than the one before.

And each one depends on the one before being **right**.

<!-- The formal names are descriptive, predictive, and prescriptive analytics. They aren't on the topic list. -->

---

<!-- _class: walk -->

## From data to a decision

![Collect, store, clean, analyze, decide.](../images/pipeline.svg)

"You might also like…" goes through **all five**.

1. **Collect** what everyone buys, and **store** it.
2. **Clean** out the fake accounts and the mistakes.
3. **Analyze:** people who bought a tent often bought a lantern.
4. **Decide:** show you a lantern.

Skip the **gold** one, and the rest is built on garbage.

<!-- Cleaning is veracity from part 1, turned into a job. It usually takes a lot longer than people expect. -->

---

## It goes wrong: Google Flu Trends

**The idea (2008):** people search for "flu" when they're sick. Count the searches, and you'll know where the flu is before the doctors do.

**What happened:** it guessed **too high** in **100 out of 108** weeks, starting in August 2011.

At one point it said **more than twice** as many flu visits as the CDC did.

Billions of searches. Still wrong. **Why?**

<!-- Source: Lazer, Kennedy, King, and Vespignani, The Parable of Google Flu, Science, March 2014. The authors blame big data hubris, which means assuming that lots of data can replace careful work, and changes that Google made to its own search. Another likely reason: people search for flu when it's in the news, or when they only have a cold. Which V failed? Veracity: a search for flu isn't the same as having it. Volume couldn't fix it. -->

---

## It goes wrong: a full spreadsheet

In 2020, England's health agency kept its COVID test results in an **old** Excel file format.

- That format stops at about **65,000 rows**.
- When it was full, the rest were **left off**. Nobody noticed at first.
- Nearly **16,000 cases** weren't reported on time.

Even today's Excel stops at **1,048,576** rows.

> The wrong tool can lose data without telling you.

<!-- Sources: BBC News, October 2020, and Microsoft's page of Excel limits. The people those cases had been near weren't told quickly, either. This is a good bridge to the Excel assignment this week. Excel is a great tool for the size of job it's made for. -->

---

## Two things together isn't a cause

When **ice cream** sales go up, so do **drownings**.

Does ice cream make people drown?

- **Correlation:** two things go up and down **together**.
- **Causation:** one of them **makes** the other happen.

With enough data, you'll **always** find things that go together. Some are only luck.

<!-- It's summer. Hot weather sells ice cream and fills swimming pools. Ask for other examples: people who carry lighters get more lung cancer, and it isn't the lighter. -->

---

## Who's missing?

A city makes an app. It uses people's **phones** to feel bumps in the road, and then fixes the potholes.

- Which neighborhoods get fixed **first**?
- Who doesn't show up in the data at **all**?

A **big** group can still leave people out. A million answers from the same kind of person aren't better than a thousand from everybody.

<!-- Whoever has a smartphone, a car, and the app. Boston tried an app like this, called Street Bump, and it's the usual example. The word for this is bias. It connects to the digital divide, and to the week 9 article, which asks who puts in the data, and which data are important. -->

---

<!-- _class: walk -->

## "We took the names out"

![Hospital data without names and a public list with names share ZIP code, birth date, and sex.](../images/match.svg)

ZIP code, birth date, and sex. How many people in the U.S. could be picked out with only **those three**?

<!-- Take guesses before going on. A public list could be a list of voters. -->

---

## About 87%

That's what Latanya Sweeney found, using numbers from the 1990 census.

Each piece is **harmless**. Together, they're nearly a **name**.

- Taking out names doesn't make data **anonymous**.
- The more data there is, the **easier** it gets to match.
- Data you gave to one company can end up with **another**.

Did you agree to that? When?

<!-- Source: L. Sweeney, Simple Demographics Often Identify People Uniquely, 2000. She bought the voter list for Cambridge, Massachusetts, for twenty dollars. Say likely unique rather than always. This is confidentiality, and privacy, which come back next week in Cybersecurity. -->

---

<!-- _class: dark -->

## What's wrong with this?

1. "Our app's users love our app. 98% of them said so."
2. "Towns with more firefighters have more fires. Hire fewer firefighters!"
3. "We have a billion rows, so it must be right."
4. "It's anonymous. We only kept your phone's location, all day, every day."

<!-- 1: who's missing? Everybody who quit. 2: correlation. Bigger towns have more of both. 3: volume isn't veracity. 4: where a phone spends the night and the workday is a home and a job. That's a name. -->

---

## Five questions to ask

When somebody says "the data shows…"

1. Where did it **come from**?
2. Who's **missing**?
3. How was it **cleaned**, and what was left out?
4. Is it a **cause**, or do they only go together?
5. Who could be **hurt** by this?

You don't need to know any math to ask these.

<!-- This is the part to keep for life outside of class. Try them on a headline from this week. -->

---

## Your turn

A school wants to use data to find students who might **drop out**, so it can help them early.

1. What data could it **use**?
2. How could that data be **wrong**?
3. Who might be **missing**, or treated unfairly?
4. Should the students be **told**?

<!-- 1: grades, attendance, D2L logins, meal plan swipes. 2: a student who downloads everything once looks like someone who never logs in. 3: commuters, people who work, people who share a computer. 4: no single right answer. Ask for reasons on both sides. -->

---

<!-- _class: dark -->

## What to Remember

- Uses: **forecast**, **suggest**, **spot** what's strange, plan **routes**, improve **care**.
- More data doesn't fix **wrong** data.
- Going together isn't a **cause**.
- Ask who's **missing**.
- No names doesn't mean **anonymous**.

Next: how to work with it **well**.

<!-- If time is short, skip the three kinds of questions and the full spreadsheet. Keep who uses it, Google Flu, and the five questions. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
