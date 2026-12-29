# Test 3 Review

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 12**

This is a study guide for Test 3, on the *Cultures and Technology* article, big data, cybersecurity, and Excel. It follows the [Test 3 topic list](./CMPS_1023_Test_3_Topic_List.pdf). There are a lot of words to know, so start early, and practice telling them apart.

The practice questions here were written for this page. They aren't the questions on the test.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [Cultures and technology](#1-cultures-and-technology) | [HTML](./decks/1-culture.html) · [PDF](./decks/1-culture.pdf) · [source](./decks/1-culture.md) |
| 2 | [Big data](#2-big-data) | [HTML](./decks/2-big-data.html) · [PDF](./decks/2-big-data.pdf) · [source](./decks/2-big-data.md) |
| 3 | [Cybersecurity](#3-cybersecurity) | [HTML](./decks/3-cybersecurity.html) · [PDF](./decks/3-cybersecurity.pdf) · [source](./decks/3-cybersecurity.md) |
| 4 | [Excel](#4-excel) | [HTML](./decks/4-excel.html) · [PDF](./decks/4-excel.pdf) · [source](./decks/4-excel.md) |

Some slides build up one step at a time. Use the arrow keys to go forward or back. **Gold** is what's new.

## Can you do these?

Go down the list. If you aren't sure about one, follow the link.

| You should be able to | Go back to |
| --- | --- |
| Say why culture is essential, according to the author | [Week 9, the article](../W09/README.md#reading-guide), page 4 |
| Say who digital natives are, and name their questionable characteristics | [Week 9, digital natives](../W09/decks/3-digital-natives.pdf), and pages 11 and 12 of the article |
| Take a position on something in the article, and defend it | [Week 9, how to defend a position](../W09/README.md#how-to-defend-a-position) |
| Name the four Vs, and give an example of each | [Week 11, what is big data?](../W11/README.md#1-what-is-big-data) |
| Explain how big data is used | [Week 11, how it's used](../W11/README.md#2-how-big-data-is-used) |
| Name the parts of the CIA triad, and say which one was lost | [Week 10, what are we protecting?](../W10/Cybersecurity/README.md#1-what-are-we-protecting) |
| Use the eight security words, and the three aspects | [Week 10, threats and defenses](../W10/Cybersecurity/README.md#2-threats-attacks-and-defenses) |
| Name the parts of a spreadsheet, and show its formulas | [Week 11, cells and formulas](../W11/Excel/README.md#1-cells-and-formulas) |
| Say what happens to a reference when you copy it | [Week 11, copying formulas](../W11/Excel/README.md#2-copying-formulas) |
| Use SUM, MIN, MAX, AVERAGE, RANDBETWEEN, and IF | [Week 11, functions](../W11/Excel/README.md#3-functions-and-charts) |

---

## 1. Cultures and technology

**Why is culture essential?** The author says it gives every person a sense of **belonging** and **identity**.

**Who is a digital native?** Someone born after 1980, who grew up with digital technology.

**Their questionable characteristics**, according to the author:

| Her words | In plain words |
| --- | --- |
| Identity problems | Not sure who they are |
| Narcissism and self-promotion | "Look at me" |
| Difficult local/global relation | Know about the world, but not in depth |
| Growing individualism | Me before us |
| Reluctance to accept responsibility and risk | Playing it safe |
| Distorted perception of time | Everything is right now |

You don't have to agree with her. You do have to know what she says.

**To defend your own position:** say it in one sentence, say what the author thinks, give a real example, and answer someone on the other side.

---

## 2. Big data

| V | The question | A music app |
| --- | --- | --- |
| **Volume** | How much? | Years of every song that everyone played |
| **Velocity** | How fast? | Thousands of new plays every second |
| **Variety** | How many kinds? | Sound files, lyrics, pictures, and clicks |
| **Veracity** | How true? | Was that a person, or a program playing a song all night? |

When you're asked **how big data is used**, name the data **and** the decision. "Banks look at every card sale to spot the strange one" is a good answer. "Companies use it to help customers" isn't.

---

## 3. Cybersecurity

### The CIA triad

| Goal | Part | It means | Ask |
| --- | --- | --- | --- |
| **Confidentiality** | Data | Private information stays private | Who saw it? |
| | Privacy | You have a say in what's collected about you | Did I agree to that? |
| **Integrity** | Data | Information changes only when it's supposed to | Is it still right? |
| | System | The system does its job, and nobody has tampered with it | Is it doing what it should? |
| **Availability** | | You can get to it when you need it | Is it there? |

### Eight words, one food truck

![System resource: the cash box. Vulnerability: a window that won't lock. Adversary: a thief. Threat: someone could take it. Risk: likely at night, 300 dollars. Attack: a thief climbs in. Countermeasure: a new window lock. Security policy: no cash left overnight.](./images/truck-2.svg)

A **threat** could happen. An **attack** is happening. **Risk** is how likely it is, and how bad.

### Three aspects

![Specification and policy, what is it supposed to do? Implementation and mechanism, how does it do it? Correctness and assurance, does it really work?](./images/aspects.svg)

---

## 4. Excel

![Cell B4 is selected, with the fill handle in its corner. The range C4 to C6 is highlighted.](./images/parts.svg)

| Word | What it means |
| --- | --- |
| **Row** | A line of cells going across. It has a number |
| **Column** | A line of cells going up and down. It has a letter |
| **Cell** | Where a row and a column cross, such as B4 |
| **Range** | A group of cells that touch, such as C4:C6 |
| **Fill handle** | The small square in the corner of the cell. Drag it to copy a formula |
| **Relative reference** | Changes when you copy it. `B1` becomes `B2` |
| **Absolute reference** | Doesn't change. `$B$1` stays `$B$1` |
| **Show Formulas** | Ctrl and the ~ key. You see formulas in place of answers |

Every row needs the tax rate in B1, so it's absolute. Each row has its own sales, so those are relative:

![Every row uses B1. The answers are $24.00, $19.20, and $9.60.](./images/absolute.svg)

| Function | It gives you |
| --- | --- |
| `=SUM(D4:D6)` | The total |
| `=MIN(D4:D6)`, `=MAX(D4:D6)` | The smallest, and the biggest |
| `=AVERAGE(D4:D6)` | The average. Zeros count, and empty cells don't |
| `=RANDBETWEEN(1,10)` | A random whole number from 1 to 10 |
| `=IF(D4>200,"Good","Slow")` | One answer if it's true, and the other if it isn't |

---

## Practice test

Do it on paper first. Then check your answers.

### The article

1. Fill in the blanks. According to the author, culture gives people a sense of ________ and ________.
2. Which of these are questionable characteristics of digital natives, according to the author?
   - a. Growing individualism
   - b. Being bad at math
   - c. A distorted perception of time
   - d. Identity problems
   - e. Not liking technology
3. Someone writes, "I disagree with the author because she's wrong about young people." Which steps of a good answer are missing?
4. She says new technology changes space, time, relationships, and communication. Which one do you think has changed the most? Defend your answer.

### Big data

5. Which V is it?
   - a. A hospital's records are full of misspelled names.
   - b. A camera sends 60 pictures every second.
   - c. An insurance company has photos, phone calls, forms, and maps.
   - d. A library has scanned 40 million pages.
6. Describe two ways that big data is used. For each one, say what data, and what someone decides.

### Cybersecurity

7. What was lost: confidentiality, integrity, or availability? If it has parts, which part?
   - a. A nurse looks up a famous patient out of curiosity.
   - b. A power cut shuts down the 911 center's computers.
   - c. Someone changes the total on a receipt.
   - d. A TV records what you watch, and never tells you.
   - e. A hidden program makes a computer send spam.
8. A library lends laptops. Match each one with one of the **eight security words**.
   - a. The laptops
   - b. The cabinet has no lock.
   - c. Someone could walk off with one.
   - d. Someone puts one in a backpack and leaves.
   - e. "Laptops must stay on the second floor."
   - f. An alarm tag on each laptop
9. Which two of the eight words are missing from question 8? Give an example of each one for the library.
10. Which aspect of security is it?
    - a. A bank hires someone to try to break in.
    - b. A bank decides that only managers can open the vault.
    - c. A bank puts a two-key lock on the vault.

### Excel

11. How many cells are in the range `B2:E5`?
12. G3 has the formula `=F3*$A$1`. You fill it down to G6. What's in G6?
13. H2 has the formula `=F2-G2`. You copy it to H10. What's in H10?
14. A1 to A5 hold 3, 9, 6, 0, and 12. What do you get from SUM, MIN, MAX, and AVERAGE? What would AVERAGE be if A4 were empty?
15. What does `=IF(C2>50,"Big","Small")` show when C2 is 50?
16. Write a formula that rolls a 20-sided die.
17. A shop's discount is in B1, and the prices are in A4 to A40. Write the formula for C4 that finds how much to take off, so that you can fill it down.
18. You see a wrong answer, and want to see every formula at once. What do you press?

<details>
<summary>Answers: the article and big data</summary>

1. Belonging and identity.
2. a, c, and d.
3. It doesn't say what the author said, give an example, or answer the other side. It also needs a real reason. "She's wrong" only repeats "I disagree."
4. Yours will be different. Check that you have all four steps. For example: "I think it's time. The author says so too, when she writes about a distorted perception of time. When I text someone, I expect an answer in minutes, and my parents used to wait days for a letter. Some people would say relationships changed more, but I think those changed **because** we stopped waiting."
5. a. Veracity. b. Velocity. c. Variety. d. Volume.
6. Yours may be different. For example: a weather service looks at satellite pictures to decide when to warn people about a storm. A store looks at what people buy together to decide what to put on the same shelf.

</details>

<details>
<summary>Answers: cybersecurity</summary>

7. - a. Confidentiality, data.
   - b. Availability.
   - c. Integrity, data.
   - d. Confidentiality, privacy.
   - e. Integrity, system.
8. - a. System resource.
   - b. Vulnerability.
   - c. Threat.
   - d. Attack.
   - e. Security policy.
   - f. Countermeasure.
9. Adversary and risk. For example, the adversary is someone who wants a free laptop. The risk is high, because it's easy to do, and each one costs hundreds of dollars.
10. - a. Correctness and assurance: does it really work?
    - b. Specification and policy: what is it supposed to do?
    - c. Implementation and mechanism: how does it do it?

</details>

<details>
<summary>Answers: Excel</summary>

11. 16\. That's four columns by four rows.
12. `=F6*$A$1`
13. `=F10-G10`
14. 30, 0, 12, and 6. If A4 were empty, the average would be 7.5, because there would be only four numbers.
15. Small. 50 isn't **more** than 50.
16. `=RANDBETWEEN(1,20)`
17. `=A4*$B$1`
18. Ctrl and the ~ key.

</details>

---

## Practice on a computer

| File | What it does |
| --- | --- |
| [word_quiz.py](./examples/word_quiz.py) | Asks ten vocabulary questions, with different ones every time. Paste it into an [online editor](https://www.programiz.com/python-programming/online-compiler/), and select Run |
| [food_truck.xlsx](./examples/food_truck.xlsx) | Fill in the yellow cells, and the Check column tells you if you're right. The formulas are on the Answers sheet |

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all four decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
