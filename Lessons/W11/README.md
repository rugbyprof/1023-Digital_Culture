# Big Data

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 11**

What makes data "big"? Who uses it, and what for? And how do you know when not to believe it?

You don't need any programming for this lesson. Two short example programs use what you learned in [functions](../W07/README.md) and [loops](../W06/README.md).

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [What is big data?](#1-what-is-big-data) | [HTML](./decks/1-what-is-big-data.html) · [PDF](./decks/1-what-is-big-data.pdf) · [source](./decks/1-what-is-big-data.md) |
| 2 | [How big data is used](#2-how-big-data-is-used) | [HTML](./decks/2-using-big-data.html) · [PDF](./decks/2-using-big-data.pdf) · [source](./decks/2-using-big-data.md) |
| 3 | [Working with big data](#3-working-with-big-data) | [HTML](./decks/3-working-with-big-data.html) · [PDF](./decks/3-working-with-big-data.pdf) · [source](./decks/3-working-with-big-data.md) |

**Studying for Test 3?** The [topic list](../W12/CMPS_1023_Test_3_Topic_List.pdf) asks for the four Vs (part 1), and how big data is used (part 2).

**Also this week:** the [Excel lesson](./Excel/README.md), the [Excel assignment](./1023_Excel_Assignment_Spring_27.pdf), and the [Eleven Tips](./Big_Data_Tips_Summary-Copy.pdf) handout.

After this lesson you should be able to:

- name the four Vs, and give an example of each
- explain several ways that big data is used
- say why more data isn't always better data
- tell two things that go together from one thing that causes another
- explain why some jobs need many computers at once

---

## 1. What is big data?

Data becomes **big** when the usual tools can't keep up with it. There might be too much, it might come in too fast, or it might be in too many forms.

![Volume, velocity, variety, and veracity.](./images/v-all.svg)

| | The question | For example |
| --- | --- | --- |
| **Volume** | How much? | NOAA keeps more than 60 petabytes of weather, ocean, and climate records |
| **Velocity** | How fast? | A bank has to spot a stolen card before the sale goes through |
| **Variety** | How many kinds? | A hospital has X-rays, doctors' notes, and heart monitor readings |
| **Veracity** | How true? | Typos, broken sensors, fake reviews |

### How big?

A thousand megabytes is a **gigabyte**. A thousand of those is a **terabyte**, about what a laptop holds. A thousand of those is a **petabyte**.

[how_long.py](./examples/how_long.py) works out how long it would take to count that high, one number every second. A million takes 11.6 days. A billion takes 31.7 **years**.

### Kinds of data

**Structured** data fits in rows and columns, like a gradebook. **Unstructured** data doesn't: photos, texts, voices, and videos.

### One typo

![Two bar charts. With the typo, Thursday is 71,000 steps. Without it, the days run from 5,900 to 8,100.](./images/steps.svg)

With the typo, the average is 16,157 steps, which is more than any real day. Without it, the average is 7,017. Try it with [steps.py](./examples/steps.py). **Garbage in, garbage out.**

---

## 2. How big data is used

| Who | What they look at | What they do with it |
| --- | --- | --- |
| **Weather service** | Satellites, stations, ships | Forecast a storm |
| **Stores** | What people buy together | Suggest things, and stock shelves |
| **Hospitals** | Thousands of patients' records | Learn which treatments work |
| **Banks** | Every card sale | Spot the strange one |
| **Delivery companies** | Trucks, roads, packages | Plan shorter routes |
| **Teams** | Every play | Choose the next one |

![Collect, store, clean, analyze, decide.](./images/pipeline.svg)

### How it goes wrong

- **It isn't true.** Google Flu Trends counted searches to guess where the flu was. It guessed too high in 100 out of 108 weeks. A search for "flu" isn't the same as having it.
- **It's the wrong tool.** In 2020, England's health agency used an old Excel format that stops at about 65,000 rows. Nearly 16,000 COVID cases weren't reported on time.
- **It isn't a cause.** Ice cream sales and drownings go up together. That's a **correlation**. The cause is summer.
- **Someone is missing.** Data from a phone app leaves out everyone without the phone, or the app.

### "We took the names out"

![Hospital data without names, and a public list with names, share ZIP code, birth date, and sex.](./images/match.svg)

About 87% of people in the United States could likely be picked out with only those three facts, according to a study that used the 1990 census. Taking out the names doesn't make data anonymous.

### Five questions to ask

1. Where did it come from?
2. Who's missing?
3. How was it cleaned, and what was left out?
4. Is it a cause, or do they only go together?
5. Who could be hurt by this?

---

## 3. Working with big data

These are the tips from the [handout](./Big_Data_Tips_Summary-Copy.pdf), in plain words.

| | Tip | Why |
| :---: | --- | --- |
| 1 | Keep your raw data raw | You may need to go back to it. Work on a copy |
| 2 | Visualize the information | Graphs show outliers, the values far from all the rest |
| 3 | Show your workflow | Write down what you did, and in what order |
| 4 | Use version control | You can go back to any earlier version |
| 5 | Record metadata | Data about the data: when, where, what units |
| 6 | Automate | There's too much to do by hand |
| 7 | Make computing time count | Test on a small piece first |
| 8 | Capture your environment | Which computer, program, and version |
| 9 | Don't download the data | Send the program to the data |
| 10 | Start early | Time at the beginning saves time later |
| 11 | Get help | Someone has had your problem before |

### High-performance computing

![One computer does eight parts in 8 hours. Four computers take 2 hours, and a little more.](./images/split.svg)

Doing parts of a job at the same time is **parallel processing**. **High-performance computing** (HPC) uses many computers together, called a **cluster**. Some jobs don't split well: ten ovens won't bake one cake any faster.

---

## Practice

1. Which V is it?
   - a. Ten years of security video.
   - b. Survey answers from people who clicked without reading.
   - c. Stock prices that change many times a second.
   - d. A folder with spreadsheets, recordings, and drawings.
2. Give two examples of structured data, and two of unstructured data.
3. Name three ways big data is used. Write one sentence about each.
4. Students who own more books get better grades. Should a school give everyone 100 books? Explain.
5. A restaurant's online reviews average 4.9 stars. Give two reasons not to trust that number.
6. A company says its data is anonymous because it removed the names. What would you ask?
7. The step counter says 0 for one day. Is it a mistake? What would you do with it?
8. Which could be split across 100 computers: checking 1,000,000 photos for cats, or following a recipe with 100 steps?

<details>
<summary>Answers</summary>

1. a. Volume. (Variety is wrong here, because it's all one kind.) b. Veracity. c. Velocity. d. Variety.
2. Structured: a gradebook, a phone's call log. Unstructured: photos, voice messages. Yours may be different.
3. See the table in part 2. A good answer says what data is used, and what someone does with it.
4. No, not from this alone. They go together, but books may not be the cause. Families with more money or more time may have more books, and also more help with school.
5. Some reviews may be fake. People who had an ordinary meal may not write one. The restaurant might ask only happy customers.
6. What else is in it? A ZIP code, a birth date, and sex may be enough to work out who somebody is.
7. You can't tell from the number. Maybe the battery died, or maybe you were sick in bed. Find out if you can, keep the raw data, and write down what you decided.
8. The photos. Each one can be checked without waiting for the others. Most steps in a recipe have to wait for the one before.

</details>

---

## Where the facts come from

| Fact | Source |
| --- | --- |
| What big data is, and what the Vs mean | [NIST Big Data Interoperability Framework, Volume 1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-1r2.pdf) |
| 10 terabytes a day | [Rubin Observatory](https://rubinobservatory.org/explore/how-rubin-works/technology/data) |
| 7 million alerts a night | [Rubin Observatory, key numbers](https://rubinobservatory.org/for-scientists/rubin-101/key-numbers) |
| More than 60 petabytes | [NOAA National Centers for Environmental Information](https://www.ncei.noaa.gov/about-us) |
| 500 hours of video a minute | [Statista](https://www.statista.com/statistics/259477/hours-of-video-uploaded-to-youtube-every-minute/), using YouTube's number from 2022 |
| UPS routes | [UPS](https://about.ups.com/gb/en/newsroom/press-releases/innovation-driven/ups-to-enhance-orion-with-continuous-delivery-route-optimization.html). The savings are the company's own estimate |
| Google Flu Trends | [Lazer and others, *The Parable of Google Flu*, Science, 2014](https://dash.harvard.edu/handle/1/12016836) |
| England's lost cases | [BBC News, October 2020](https://www.bbc.com/news/technology-54423988) |
| Excel's row limit | [Microsoft](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3) |
| 87% | [Sweeney, *Simple Demographics Often Identify People Uniquely*, 2000](https://dataprivacylab.org/projects/identifiability/paper1.pdf) |
| Midwestern State's cluster | [MSU Texas news, 2018](https://news.msutexas.edu/2018/06/msu-texas-introduces-new-computer-science-minors.php) |
| The eleven tips | Nowogrodzki, A. (2020). [Eleven tips for working with large data sets](https://doi.org/10.1038/d41586-020-00062-z). *Nature*, 577, 439–440 |

Looked up in December 2026.

---

## What's next

**Next week:** Exam 3. Use the [topic list](../W12/CMPS_1023_Test_3_Topic_List.pdf) to study. It covers the culture article, [cybersecurity](../W10/Cybersecurity/README.md), big data, and [Excel](./Excel/README.md).

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all three decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
