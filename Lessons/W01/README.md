# Number conversions

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 1**

Computers work with 1s and 0s. People like ten digits. This week you'll learn to go back and forth, by hand.

It takes adding, doubling, and a little dividing. If you can do that, you can do this.

## The slides

| Part | Topic | Goes with | Slides |
| :---: | --- | --- | --- |
| 1 | [Reading binary](#1-reading-binary) | [Binary and Decimal](./Binary_to_Decimal_Conversion_Spring_27.pdf), page 1 | [HTML](./decks/1-reading-binary.html) · [PDF](./decks/1-reading-binary.pdf) · [source](./decks/1-reading-binary.md) |
| 2 | [Writing binary](#2-writing-binary) | [Binary and Decimal](./Binary_to_Decimal_Conversion_Spring_27.pdf), page 2 | [HTML](./decks/2-writing-binary.html) · [PDF](./decks/2-writing-binary.pdf) · [source](./decks/2-writing-binary.md) |
| 3 | [Hex and binary](#3-hex-and-binary) | [Hexadecimal and Binary](./Hex_to_Binary_Conversion_Spring_27.pdf) | [HTML](./decks/3-hex-and-binary.html) · [PDF](./decks/3-hex-and-binary.pdf) · [source](./decks/3-hex-and-binary.md) |
| 4 | [Hex and decimal](#4-hex-and-decimal) | [Hexadecimal and Decimal](./Hex_to_Decimal_Conversion_Spring_27.pdf) | [HTML](./decks/4-hex-and-decimal.html) · [PDF](./decks/4-hex-and-decimal.pdf) · [source](./decks/4-hex-and-decimal.md) |

The last page of each handout has four problems, with answers.

After this lesson you should be able to:

- explain what a base is, and what each place is worth
- change a number between binary, decimal, and hex, in any direction
- check your own answer without a calculator
- say why people use hex, and where you'll see it

---

## 1. Reading binary

**Decimal** is base 10. It has ten digits, and each place is worth ten times the one to its right. **Binary** is base 2. It has two digits, and each place is worth **double**. One binary digit is a **bit**, and eight bits is a **byte**.

![Five cards worth 16, 8, 4, 2, and 1. The 8, 4, and 1 cards are face up, showing 13 dots.](./images/cards.svg)

The small number after it is the base: 101<sub>10</sub> is one hundred one, and 101<sub>2</sub> is five.

**To read binary:** write the place values from the right, and add the ones that have a 1.

![The digits 1, 0, 1, 0, 1, 1 are worth 32, 0, 8, 0, 2, and 1, which add up to 43.](./images/read-43.svg)

101011<sub>2</sub> = 43<sub>10</sub>

Quick checks: a number that ends in 1 is **odd**. All ones is **one less** than the next place, so 1111<sub>2</sub> is 15.

---

## 2. Writing binary

**Way 1: subtract.** Start with the biggest place that fits. If it fits, write 1 and subtract it. If not, write 0. Keep going until every place has a digit.

![The bits are 1, 0, 1, 0, 1, 1, and there is nothing left.](./images/write-5.svg)

**Way 2: divide by 2.** Keep each remainder. Stop when the whole part is 0, and read **up**.

![43, 21, 10, 5, 2, and 1 divided by 2 leave remainders 1, 1, 0, 1, 0, 1. Read up: 101011.](./images/halve-1.svg)

Use one to check the other. Or turn your answer back into decimal.

---

## 3. Hex and binary

**Hexadecimal**, or **hex**, is base 16. It's a short way for people to write binary. It needs sixteen digits, so after 9 come A to F, for 10 to 15.

One hex digit is always **four bits**:

| Hex | Bits | Hex | Bits | Hex | Bits | Hex | Bits |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0** | 0000 | **4** | 0100 | **8** | 1000 | **C** | 1100 |
| **1** | 0001 | **5** | 0101 | **9** | 1001 | **D** | 1101 |
| **2** | 0010 | **6** | 0110 | **A** | 1010 | **E** | 1110 |
| **3** | 0011 | **7** | 0111 | **B** | 1011 | **F** | 1111 |

You don't have to memorize it. D is 13, and that's 8 + 4 + 1, so it's 1101.

**Hex to binary:** change each digit to four bits. Keep the zeros in the middle.

![F is 1111, 7 is 0111, and B is 1011.](./images/f7b.svg)

F7B<sub>16</sub> = 111101111011<sub>2</sub>

**Binary to hex:** make groups of four from the **right**, add zeros on the **left**, and change each group.

![0011 is 3, 0101 is 5, and 1010 is A.](./images/group-2.svg)

1101011010<sub>2</sub> = 35A<sub>16</sub>

---

## 4. Hex and decimal

From the right, the places are worth **1**, **16**, and **256**.

**Hex to decimal:** multiply each digit by its place, and add.

![2 times 16 is 32, and 11 times 1 is 11. The total is 43.](./images/hex-2b.svg)

**Decimal to hex:** divide by 16, keep the remainders, and read up. A remainder from 10 to 15 is one **letter**.

![The remainders are 11, 7, and 15, which are B, 7, and F. Read up: F7B.](./images/div16-1.svg)

You can also go through binary: 43<sub>10</sub> = 101011<sub>2</sub> = 2B<sub>16</sub>

### All six on one map

![Between decimal and binary, subtract or add place values. Between binary and hex, use groups of four. From decimal to hex, divide by 16 and read up. From hex to decimal, multiply by 256, 16, and 1, and add.](./images/map.svg)

### Where you'll see hex

In colors, for one. The maroon in the slides is `#79032B`: two hex digits each for red, green, and blue.

![79 is red, 121 out of 255. 03 is green, 3 out of 255. 2B is blue, 43 out of 255.](./images/maroon.svg)

---

## Common mistakes

| Mistake | Instead |
| --- | --- |
| Starting the places on the left | Start with 1 on the **right** |
| Leaving out a 0 | Every place gets a digit |
| Reading remainders down | Read **up** |
| Writing 3 as 11 inside a hex number | Use four bits: 0011 |
| Grouping from the left | Group from the **right** |
| Writing 11 for a remainder in hex | Write **B** |

---

## Practice

Do these on paper with no calculator. They're different from the ones in the handouts.

1. 10110<sub>2</sub> to decimal
2. 1100100<sub>2</sub> to decimal
3. 37<sub>10</sub> to binary
4. 90<sub>10</sub> to binary
5. 5C<sub>16</sub> to binary
6. 11101001<sub>2</sub> to hex
7. 3F<sub>16</sub> to decimal
8. 300<sub>10</sub> to hex
9. Put these in order, smallest first: 1000<sub>2</sub>, 10<sub>16</sub>, 12<sub>10</sub>
10. A friend says 19<sub>10</sub> is 11001<sub>2</sub>. Are they right? If not, what went wrong?

<details>
<summary>Answers</summary>

1. 10110<sub>2</sub> = 22<sub>10</sub>. That's 16 + 4 + 2.
2. 1100100<sub>2</sub> = 100<sub>10</sub>. That's 64 + 32 + 4.
3. 37<sub>10</sub> = 100101<sub>2</sub>
4. 90<sub>10</sub> = 1011010<sub>2</sub>
5. 5C<sub>16</sub> = 01011100<sub>2</sub>. You can leave off the first 0.
6. 11101001<sub>2</sub> = E9<sub>16</sub>
7. 3F<sub>16</sub> = 63<sub>10</sub>. That's 48 + 15.
8. 300<sub>10</sub> = 12C<sub>16</sub>
9. 1000<sub>2</sub> is 8, then 12<sub>10</sub>, then 10<sub>16</sub>, which is 16.
10. No. 19<sub>10</sub> = 10011<sub>2</sub>. They read the remainders down instead of up. What they wrote is 25.

</details>

**Want to check more of your own?** [check.py](./examples/check.py) shows a number in all three bases. You don't need to know Python yet. Paste it into an [online editor](https://www.programiz.com/python-programming/online-compiler/), change the two lines near the top, and select Run.

**Getting ready for Test 1:** the [topic list](../W05/CMPS_1023_Test_1_Topic_List.pdf) asks for all six directions, without a calculator.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all four decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
