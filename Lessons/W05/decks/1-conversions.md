---
marp: true
theme: msu
size: 16:9
paginate: true
title: Number conversions
description: Test 1 review of binary, decimal, and hexadecimal.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-test-1-dark.png)

<!-- _class: title -->

### TEST 1 REVIEW 1 OF 4

## Number conversions

One number, written three ways.

<!-- First of four review decks. They follow the Test 1 topic list. The examples and questions are new, and none of them come from the test. -->

---

## What's on Test 1

| Topic | You should know | Review |
| --- | --- | --- |
| **Conversions** | binary, decimal, and hex, with **no calculator** | This deck |
| **History** | six people, ideas, and machines from the videos | Deck 2 |
| **Python basics** | comments, variables, types, `input`, math | Deck 3 |
| **Decisions** | `True` or `False`, `and` `or` `not`, `if` | Deck 4 |

For Python, you'll need to **read** code and **write** it.

<!-- This is the whole topic list in one table. Add anything students need to know about the format here: how long, on paper or in D2L, notes or no notes. -->

---

## One number, six ways to go

![109 in decimal, 1101101 in binary, and 6D in hex, with arrows in both directions between each pair.](../images/six-ways.svg)

Three pairs, and you can go **either way** on each one. We'll do all six with 109.

<!-- The topic list says convert among all three. There are only two tools: place values, and groups of four bits. -->

---

<!-- _class: walk -->

## Decimal to binary

![64 fits in 109. Write 1, with 45 left over.](../images/to-binary-0.svg)

Start with the biggest place that fits. 64 fits, so write **1**. 109 - 64 = 45.

<!-- 128 is too big. If you don't remember the places, start at 1 on the right and keep doubling. -->

---

<!-- _class: walk -->

## Decimal to binary

![32 fits, with 13 left. 16 doesn't fit, so its digit is 0.](../images/to-binary-1.svg)

32 fits. 16 **doesn't** fit in 13, so write **0** and keep the 13.

<!-- Leaving out the 0 is the most common mistake. Every place gets a digit. -->

---

<!-- _class: walk -->

## Decimal to binary

![The digits are 1, 1, 0, 1, 1, 0, 1, with 0 left over.](../images/to-binary-2.svg)

Nothing is left, so you're done: 109<sub>10</sub> = **1101101**<sub>2</sub>

To go **back**, add the places that have a 1: 64 + 32 + 8 + 4 + 1 = 109.

<!-- That's two of the six directions. Going back is also how you check your answer. Students who like dividing by 2 and reading the remainders up can do that. It gives the same answer. -->

---

<!-- _class: walk -->

## Binary to hex

![0110 is 6. 1101 is 13, which is D.](../images/to-hex.svg)

Make groups of **four**, starting from the **right**. Add a 0 on the left if you need it.

1101101<sub>2</sub> = **6D**<sub>16</sub>

To go **back**, change each hex digit to four bits: 6 is 0110, and D is 1101.

<!-- Two more directions. A is 10, B 11, C 12, D 13, E 14, F 15. Write that list at the top of your paper before you start the test. -->

---

## Hex and decimal

**Hex to decimal:** the places are worth 16 and 1.

6D<sub>16</sub> = 6 × 16 + 13 × 1 = 96 + 13 = **109**

**Decimal to hex:** divide by 16. Read the remainders **up**.

| Divide | Whole part | Remainder |
| --- | :---: | :---: |
| 109 ÷ 16 | 6 | 13, which is **D** |
| 6 ÷ 16 | 0 | **6** |

<!-- That's all six. If dividing by 16 is hard, go through binary: decimal to binary, then group by fours. With three hex digits, the next place is 256. -->

---

<!-- _class: dark -->

## Quick quiz

1. 100110<sub>2</sub> to decimal
2. 51<sub>10</sub> to binary
3. 111010<sub>2</sub> to hex
4. 7D<sub>16</sub> to binary
5. E5<sub>16</sub> to decimal
6. 97<sub>10</sub> to hex

<!-- 1: 32 + 4 + 2 = 38. 2: 110011. 3: 0011 1010 is 3A. 4: 0111 1101, or 1111101. 5: 14 x 16 + 5 = 229. 6: 97 is 6 x 16 + 1, so 61. Point out that 61 in hex has no letter, but it still isn't sixty-one. -->

---

## Your turn

1. Which is biggest? 1100<sub>2</sub>, 14<sub>16</sub>, or 15<sub>10</sub>
2. Someone says that 70<sub>10</sub> is 100011<sub>2</sub>. How can you tell it's wrong, just by looking at the last digit?
3. Run **conversion_quiz.py**. It asks one of each kind, with new numbers every time.

<!-- 1: 14 in hex is 20, the biggest. 1100 is 12. 2: 70 is even, but 100011 ends in 1, so it's odd. They read the remainders down. The right answer is 1000110. 3: it's in the examples folder. -->

---

<!-- _class: dark -->

## What to Remember

- Binary places **double**: 1, 2, 4, 8, 16, 32, 64, 128.
- Hex places: 1, **16**, 256. A to F are 10 to 15.
- One hex digit is **four bits**. Group from the **right**.
- Every place gets a digit, even when it's **0**.
- **Check** your answer by going back the other way.

Next: **computer history**.

<!-- If time is short, do the first conversion together and give them the quick quiz. The week 1 lesson and its three handouts have more. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
