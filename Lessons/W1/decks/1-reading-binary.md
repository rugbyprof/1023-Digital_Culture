---
marp: true
theme: msu
size: 16:9
paginate: true
title: Reading binary
description: What binary is, and how to turn it into decimal.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-numbers-dark.png)

<!-- _class: title -->

### CMPS 1023 / NUMBER CONVERSIONS 1 OF 4

## Reading binary

Everything in a computer is made of 1s and 0s. Let's read some.

<!-- First of four short decks for week 1. It goes with page 1 of the Binary and Decimal handout. No math past adding and doubling. Tell the class that nobody needs to be a math person for this. -->

---

<!-- _class: walk -->

## You already know how this works

What does **325** mean?

![The digits 3, 2, and 5 sit under the place values 100, 10, and 1. 300 plus 20 plus 5 is 325.](../images/ten.svg)

Each place is worth **ten times** the one to its right.

<!-- Everyone learned this in grade school, and then stopped noticing. Binary uses exactly the same idea with a different number. -->

---

## Why ten?

Probably because we have ten **fingers**. We use ten digits, 0 to 9. That's **decimal**, or **base 10**.

A computer is built out of tiny switches. A switch is **off** or **on**.

So it uses two digits, **0** and **1**. That's **binary**, or **base 2**.

One binary digit is called a **bit**.

<!-- Bit is short for binary digit. The switches are transistors, and a phone has billions of them. It's easier to build a switch that can tell two levels apart than one that can tell ten apart. -->

---

<!-- _class: walk -->

## Each place is worth double

![Five cards worth 16, 8, 4, 2, and 1. The 8, 4, and 1 cards are face up, showing 13 dots.](../images/cards.svg)

**1** means count the card. **0** means don't. How many dots can you see?

<!-- 8 plus 4 plus 1 is 13. Works well with real cards and five volunteers. Ask the class to make 6 (4 and 2), 21 (16, 4, and 1), and the biggest number they can (31). Each number can be made in only one way. -->

---

## Count to eight

| Decimal | Binary | | Decimal | Binary |
| :---: | :---: | --- | :---: | :---: |
| **0** | 0 | | **5** | 101 |
| **1** | 1 | | **6** | 110 |
| **2** | 10 | | **7** | 111 |
| **3** | 11 | | **8** | 1000 |
| **4** | 100 | | **9** | ? |

When you run out of digits, start a new **place**. It's what happens after 9 and 99.

<!-- 9 is 1001. In decimal we run out at 9 and write 10. In binary we run out at 1 and write 10. Same rule. -->

---

## Which 101 is it?

| Written | Means |
| --- | --- |
| 101<sub>10</sub> | One hundred one |
| 101<sub>2</sub> | Five |

The small number is the **base**. It tells you how to read the rest.

Read binary one digit at a time: "**one zero one**," not "one hundred one."

<!-- The subscript itself is always in decimal. If there's no subscript and nothing else to go by, it's decimal. -->

---

<!-- _class: walk -->

## Read 1101: write the places

![The digits 1, 1, 0, 1 with place values 8, 4, 2, 1 above them.](../images/read-0.svg)

Start at the **right**, with **1**. Then double: **2**, **4**, **8**.

<!-- Always start from the right. Starting from the left is the most common mistake, because that's how we read. -->

---

<!-- _class: walk -->

## Read 1101: what's each one worth?

![The digits are worth 8, 4, 0, and 1.](../images/read-1.svg)

- Under a **1**, keep the place value.
- Under a **0**, it's worth nothing.

<!-- A bit is multiplied by its place value, but since a bit is only 0 or 1, that's just keep it or don't. -->

---

<!-- _class: walk -->

## Read 1101: add

![8 plus 4 plus 0 plus 1 is 13.](../images/read-2.svg)

1101<sub>2</sub> = 13<sub>10</sub>

<!-- It's the same 13 as the cards. -->

---

<!-- _class: walk -->

## A longer one

![The digits 1, 0, 1, 0, 1, 1 are worth 32, 0, 8, 0, 2, and 1, which add up to 43.](../images/read-43.svg)

It's the example in your **handout**. More digits, but the same three steps.

<!-- 101011 is 43. Cover the bottom row and have the class call out each one. This number comes back in all four decks. -->

---

## Quick ways to check

- It ends in **1**, so it's **odd**. It ends in **0**, so it's **even**.
- Zeros on the **left** change nothing. 0101<sub>2</sub> is still 5.
- A zero on the **right** doubles it. 101<sub>2</sub> is 5, and 1010<sub>2</sub> is 10.
- All ones is **one less** than the next place. 1111<sub>2</sub> is 15, since the next place is 16.

<!-- The odd and even check works because every place except the last is an even number. In decimal, a zero on the right multiplies by ten. Here it multiplies by two. -->

---

## How high can it go?

| Bits | Different numbers | Largest |
| :---: | :---: | :---: |
| 1 | 2 | 1 |
| 2 | 4 | 3 |
| 4 | 16 | 15 |
| **8** | **256** | **255** |

Eight bits is a **byte**. Each extra bit **doubles** how many numbers you can write.

Why is the largest 255, and not 256?

<!-- Because 0 is one of the 256. The four-bit row matters in deck 3, since 16 is the number of hex digits. A byte can hold one letter of English text. -->

---

<!-- _class: dark -->

## Try these

1. 110<sub>2</sub> = ?
2. 10010<sub>2</sub> = ?
3. 11111<sub>2</sub> = ?
4. What's wrong with 1012<sub>2</sub>?
5. Is 1000110<sub>2</sub> odd or even? Don't convert it.

<!-- 1: 6. 2: 18. 3: 31, or 32 minus 1. 4: there's no digit 2 in base 2. 5: even, since it ends in 0. It's 70. -->

---

## Your turn

In the **Binary and Decimal** handout, page 3, do numbers **1** and **2**.

1. Write the place values **above** the digits, from the right.
2. Cross out the ones over a **0**.
3. **Add** what's left.

Done? Write a binary number for the person next to you.

<!-- The answers are on the same page. Page 3 numbers 3 and 4 go the other way, and they're for the next deck. Online section: post a binary number on the discussion board and answer someone else's. -->

---

<!-- _class: dark -->

## What to Remember

- Binary has two digits, **0** and **1**.
- Places **double**, starting from **1** on the right.
- To read it, **add** the places that have a 1.
- Ends in 1, it's **odd**.
- Eight bits is a **byte**.

Next: going from decimal **to** binary.

<!-- If time is short, skip how high can it go, but come back to it before deck 3. Keep the cards. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
