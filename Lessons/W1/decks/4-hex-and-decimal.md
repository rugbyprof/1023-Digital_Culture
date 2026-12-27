---
marp: true
theme: msu
size: 16:9
paginate: true
title: Hex and decimal
description: Going between hexadecimal and decimal, and a map of all six conversions.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-numbers-dark.png)

<!-- _class: title -->

### CMPS 1023 / NUMBER CONVERSIONS 4 OF 4

## Hex and decimal

The same two ideas as binary, with 16 in place of 2.

<!-- Last of four. It goes with the Hexadecimal and Decimal handout. The arithmetic is bigger, so go slowly. At the end there is a map of all six conversions, and where hex shows up. -->

---

## Places, times 16

| | 4th | 3rd | 2nd | 1st |
| --- | :---: | :---: | :---: | :---: |
| **Decimal** | 1,000 | 100 | 10 | 1 |
| **Binary** | 8 | 4 | 2 | 1 |
| **Hex** | 4,096 | **256** | **16** | **1** |

It's the same rule every time. Start with **1** on the right, and multiply by the **base**.

For most problems you'll need only **256**, **16**, and **1**.

<!-- 16 times 16 is 256, and 256 times 16 is 4,096. The handout goes up to three hex digits. -->

---

<!-- _class: walk -->

## Hex to decimal

What's 2B<sub>16</sub>?

![2 times 16 is 32, and 11 times 1 is 11. The total is 43.](../images/hex-2b.svg)

**Multiply** each digit by its place, and **add**.

<!-- 43 again. First change the letters to numbers: B is 11. In binary there was nothing to multiply, because the digits are only 0 and 1. -->

---

<!-- _class: walk -->

## A longer one

![15 times 256 is 3,840, 7 times 16 is 112, and 11 times 1 is 11. The total is 3,963.](../images/hex-f7b.svg)

It's the example in your **handout**.

<!-- To do 15 times 256 by hand: 10 times 256 is 2,560, 5 times 256 is half of that, 1,280, and together it's 3,840. -->

---

## Decimal to hex: divide by 16

What's 43<sub>10</sub> in hex?

1. How many 16s are in 43? **2**. That's 32.
2. What's left? 43 − 32 = **11**. In hex, that's **B**.
3. Now divide the 2. It's **0**, and **2** is left.

Read **up**: 2B<sub>16</sub>

It's way 2 from binary, with 16 in place of 2.

<!-- The remainder can be anything from 0 to 15, so it always fits in one hex digit. If your remainder is 16 or more, there's another 16 in there. -->

---

<!-- _class: walk -->

## A big one: 3,963

![3963 divided by 16 is 247, remainder 11, which is B.](../images/div16-0.svg)

How to get the remainder without a calculator:

1. Do the long division: 16 goes into 3963 **247** times.
2. Multiply back: 247 × 16 = **3,952**.
3. Subtract: 3,963 − 3,952 = **11**.

<!-- A calculator would show 247.6875, which isn't the remainder. .6875 times 16 is 11. Long division on paper gives the remainder directly. -->

---

<!-- _class: walk -->

## A big one: read up

![The remainders are 11, 7, and 15, which are B, 7, and F. Read up: F7B.](../images/div16-1.svg)

Stop when the whole part is **0**. 3963<sub>10</sub> = F7B<sub>16</sub>

<!-- 247 divided by 16 is 15, with 7 left. 15 divided by 16 is 0, with 15 left. -->

---

## One place, one digit

Someone changed 43 to hex, and wrote **211**.

They had a 2 and an 11. But 11 has to be **one** digit: **B**.

| Wrote | Which is |
| --- | :---: |
| 211<sub>16</sub> | **529** |
| 2B<sub>16</sub> | **43** |

Is your remainder 10 or more? Write a **letter**.

<!-- The most common mistake in this deck. 211 in hex is 2 times 256, plus 16, plus 1. -->

---

## Or stop in binary on the way

Don't like dividing by 16? Take two easy steps.

43<sub>10</sub> = 101011<sub>2</sub> = 0010 1011<sub>2</sub> = 2B<sub>16</sub>

1. Decimal to **binary**, the way you like.
2. **Group** in fours, from the right.

It works in the other direction too. It's also a good **check**.

<!-- For small numbers this is often faster. For 3,963 it's 12 bits, so dividing by 16 is shorter. -->

---

<!-- _class: walk -->

## All six, on one map

![Between decimal and binary, subtract or add place values. Between binary and hex, use groups of four. From decimal to hex, divide by 16 and read up. From hex to decimal, multiply by 256, 16, and 1, and add.](../images/map.svg)

**Into** decimal, you add. **Out of** decimal, you subtract or divide.

<!-- Decimal to binary can also be done by dividing by 2. Ask the class for the longest way around: hex to binary to decimal. -->

---

<!-- _class: walk -->

## Where you'll see hex

The maroon in these slides is `#79032B`.

![79 is red, 121 out of 255. 03 is green, 3 out of 255. 2B is blue, 43 out of 255.](../images/maroon.svg)

Every color on a web page can be written like this, with **two** digits each for red, green, and blue.

What color is `#000000`? What about `#FF0000`?

<!-- Black, and pure red. FFFFFF is white. FF is 255, the biggest byte. You'll also see hex in the hardware address of a phone or laptop, and in error codes. Search the web for color picker to try some. -->

---

<!-- _class: dark -->

## Try these

1. 1F<sub>16</sub> in decimal
2. A0<sub>16</sub> in decimal
3. 100<sub>16</sub> in decimal
4. 200<sub>10</sub> in hex
5. Which is the biggest? 11<sub>2</sub>, 11<sub>10</sub>, or 11<sub>16</sub>

<!-- 1: 16 + 15 is 31. 2: 160. 3: 256, not 100. 4: 12 sixteens is 192, with 8 left, so C8. 5: 11 in base 16 is 17. The others are 3 and 11. -->

---

## Your turn

In the **Hexadecimal and Decimal** handout, page 3, do all **four**.

Check two of them by going through **binary**.

**Getting ready for the test:** practice on paper with no calculator. Before you start, write these on your scratch paper:

- 128, 64, 32, 16, 8, 4, 2, 1
- A 10, B 11, C 12, D 13, E 14, F 15

<!-- The answers are on the page. The Test 1 topic list says without a calculator, and includes all six directions. Change the scratch paper line if you do it differently. -->

---

<!-- _class: dark -->

## What to Remember

- Hex places are **256**, **16**, and **1**.
- **To** decimal: multiply, and add.
- **To** hex: divide by 16, and read **up**.
- 10 to 15 is one **letter**.
- Stuck? Go through **binary**.

Next: where computers **came from**.

<!-- If time is short, skip the big one and work with 43 only. Keep the map. Week 2 is the history of computing. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
