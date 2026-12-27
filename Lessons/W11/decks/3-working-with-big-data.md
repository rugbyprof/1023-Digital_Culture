---
marp: true
theme: msu
size: 16:9
paginate: true
title: Working with big data
description: Eleven tips, and why big jobs need many computers.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-big-data-dark.png)

<!-- _class: title -->

### BIG DATA 3 OF 3

## Working with big data

Eleven tips, and a very big computer.

<!-- Last of three. The tips are from the Eleven Tips handout, which summarizes Anna Nowogrodzki's 2020 article in Nature. They keep the handout's numbers, but they're grouped here by when you'd use them. The tips aren't on the Test 3 topic list. -->

---

## Eleven tips

| Before you start | While you work | When it's too big |
| --- | --- | --- |
| **1.** Keep raw data raw | **2.** Visualize it | **6.** Automate |
| **10.** Start early | **3.** Show your workflow | **7.** Make computing time count |
| **11.** Get help | **4.** Use version control | **9.** Don't download the data |
| | **5.** Record metadata | |
| | **8.** Capture your environment | |

They work for a class project, too.

<!-- From Eleven tips for working with large data sets, by Anna Nowogrodzki, Nature, 2020. The numbers match the handout. -->

---

## Before you start

**1. Keep your raw data raw.** Never change the original. Work on a **copy**.

You may need to go back. You can't un-delete a column you saved over.

**10. Start early.** Time spent getting to know the data saves time later.

**11. Get help.** Ask people. Somebody has had your problem before.

<!-- steps.py from part 1 does tip 1: it puts the good values in a new list, and leaves the original alone. Ask who has saved over something they needed. -->

---

## 2. Visualize it

Which day is wrong? How long did it take you to see it?

![Two bar charts. The typo, 71,000, towers over the other days.](../images/steps.svg)

Something far away from all the rest is called an **outlier**.

It might be a **mistake**. It might be the most **interesting** thing in the data.

<!-- Same data as in part 1. The handout says graphs expose outliers. Don't throw one out only because it's odd. Find out why first. A bank looking for a stolen card is looking for the outlier. -->

---

## 3 and 4. Leave a trail

**3. Show your workflow.** Write down what you did, and in what order.

**4. Use version control.** Keep every version, not only the last one.

```text
paper.docx
paper_final.docx
paper_final2.docx
paper_final2_REALLY_FINAL.docx
```

Version control keeps **one** file, remembers **every** change, and lets you go back.

<!-- Programmers mostly use a tool called Git. The version history in Google Docs or OneDrive is the same idea, and students already have it. -->

---

## 5 and 8. Write down what it is

**5. Record metadata.** Metadata is data **about** the data.

| The data | The metadata |
| --- | --- |
| A photo | When, where, and what camera |
| `72` | Degrees? Inches? A grade? From which day? |

**8. Capture your environment.** Which computer, which program, and which **version**?

If someone can't **repeat** your work, why should they believe it?

<!-- Without metadata, 72 means nothing. Metadata can also give you away: a photo may carry the place it was taken. -->

---

## 6. Automate

Would you fix **one** typo by hand? A **thousand**? A **billion**?

```python
clean = []
for s in steps:
    if s <= 50000:
        clean.append(s)
```

A loop doesn't get tired, and does it the **same way** every time.

It works for seven numbers, or for seven billion.

<!-- From steps.py. This is a for loop, an if, and a list, all from weeks 4 and 6. This is why a class about digital culture has programming in it. The catch: a wrong rule makes the same mistake a billion times. -->

---

## 7 and 9. When it's too big

**7. Make computing time count.** Try your program on a **small** piece first.

Don't find a typo after it's been running for three days.

**9. Don't download the data.** Send the **program** to the data, not the data to you.

At a fast 100 megabits a second, one petabyte would take about **two and a half years** to download.

<!-- 1 petabyte is 8,000,000,000 megabits. Divide by 100 to get 80,000,000 seconds, which is about 926 days. -->

---

<!-- _class: walk -->

## Split it up

![One computer takes 8 hours. Four computers take 2 hours, and a little more.](../images/split.svg)

Doing parts of a job at the **same time** is called **parallel processing**.

<!-- The little more is the time to hand out the work and put the answers together. -->

---

## High-performance computing

**HPC** is a lot of computers working on one job **together**.

- Each computer is a **node**. A group of them is a **cluster**.
- Weather forecasts, new medicines, and AI all need it.
- Midwestern State got its own cluster in **2016**. It's named **Turing**.

Without HPC, a forecast for **tomorrow** might be ready next week.

<!-- Source for Turing: MSU Texas news, June 2018. CHECK that it's still running before you say it is. The course description mentions big data and the need for high performance computing, and this is that part. Alan Turing was one of the founders of computer science. -->

---

<!-- _class: dark -->

## Can you split it?

Would more people make it go faster?

1. Counting the books in a library
2. Baking one cake
3. Grading 200 exams
4. Reading one mystery novel out loud

<!-- 1 and 3 split well. 2 doesn't: ten ovens won't bake one cake faster. 4 doesn't, since you'd have to finish chapter 1 before chapter 2 makes sense. Some jobs have steps that must happen in order. More computers don't help with those. -->

---

## Your turn

Your group has to study **10,000** photos of birds from a wildlife camera.

1. What **metadata** would you want with each photo?
2. How would you keep your **raw data raw**?
3. What would you **automate**? What needs a person?
4. Four of you have laptops. How would you **split** the work?

<!-- 1: date, time, place, camera. 2: keep one untouched copy, and work on another. 3: sorting by date is easy to automate. Naming the bird is harder, so have a person check some. 4: 2,500 each, but first have everyone do the same 50, to see if you agree. -->

---

<!-- _class: dark -->

## What to Remember

- Keep the **raw** data raw.
- **Look** at it. Graphs show what numbers hide.
- **Write down** what you did.
- Let the **computer** do the boring part, after a **small** test.
- Big jobs get **split** across many computers.

Next: working with data yourself, in **Excel**.

<!-- If time is short, skip the version control and metadata slides. Excel is also this week, and Exam 3 is next week. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
