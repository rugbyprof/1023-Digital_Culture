---
marp: true
theme: msu
size: 16:9
paginate: true
title: Hex and binary
description: What hexadecimal is, and how to go between it and binary.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-numbers-dark.png)

<!-- _class: title -->

### CMPS 1023 / NUMBER CONVERSIONS 3 OF 4

## Hex and binary

Binary is long. Hex is the short way to write it.

<!-- Third of four. It goes with the Hexadecimal and Binary handout. This is the easiest of the conversions, because there is no real math. It comes before hex and decimal so they get an easy win first. -->

---

## Read this to a friend

> 111101111011

Now read them this one:

> F7B

They're the **same number**. The second is in **hexadecimal**, or **hex**, or **base 16**.

People use hex because it's **shorter**, and harder to get wrong.

<!-- Have someone read the long one out loud while another person writes it down. It usually goes wrong. The computer still uses binary. Hex is for people. -->

---

## Sixteen digits

Base 2 has 2 digits. Base 10 has 10. So base 16 needs **16**.

We run out after 9, so we borrow **letters**:

| Hex | A | B | C | D | E | F |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Decimal** | 10 | 11 | 12 | 13 | 14 | 15 |

After F comes **10**<sub>16</sub>, which is **sixteen**.

<!-- Capital or lowercase doesn't matter. To find D, count up on your fingers from A is 10. There's no G. -->

---

## One hex digit is four bits

| Hex | Bits | Hex | Bits | Hex | Bits | Hex | Bits |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0** | 0000 | **4** | 0100 | **8** | 1000 | **C** | 1100 |
| **1** | 0001 | **5** | 0101 | **9** | 1001 | **D** | 1101 |
| **2** | 0010 | **6** | 0110 | **A** | 1010 | **E** | 1110 |
| **3** | 0011 | **7** | 0111 | **B** | 1011 | **F** | 1111 |

It works out **exactly**, because four bits can make 16 different numbers.

<!-- From how high can it go, in deck 1. This is the reason computers use 16, and not some other number. -->

---

## You don't have to memorize it

You only need four place values: **8 4 2 1**.

- What's **D**? It's 13. That's 8 + 4 + 1, so **1101**.
- What's **0110**? It's 4 + 2. That's 6, so **6**.
- What's **1011**? It's 8 + 2 + 1. That's 11, so **B**.

You did all of this in the first two decks.

<!-- Ask for E (14, 8 + 4 + 2, 1110) and 1010 (10, A). On the test, some people write out the whole table first. That's fine, and it takes about two minutes. -->

---

<!-- _class: walk -->

## Hex to binary

Change each digit to **four bits**, and keep them in order.

![F is 1111, 7 is 0111, and B is 1011.](../images/f7b.svg)

F7B<sub>16</sub> = 111101111011<sub>2</sub>

<!-- The example in the handout. No adding across the groups. Each hex digit is done by itself. -->

---

## Always four

What's A3<sub>16</sub> in binary? A is 1010, and 3 is 11.

| Wrote | Which is |
| --- | :---: |
| 1010 11 | 43 |
| 1010 **00**11 | **163** |

Each digit gets **four** bits, even when it starts with zeros.

You can leave off zeros only at the **far left** of the whole number.

<!-- A3 is 163. Inside the number, zeros hold places. For example, 3E is 0011 1110, and you may write it as 111110. The handout says so in its answers. -->

---

<!-- _class: walk -->

## Binary to hex: group from the right

What's 1101011010<sub>2</sub> in hex?

![The groups are 11, 0101, and 1010.](../images/group-0.svg)

Start at the **right**, and count off fours. The left group may come up **short**.

<!-- The second example in the handout. -->

---

<!-- _class: walk -->

## Binary to hex: fill in zeros

![Two zeros are added on the far left. The groups are 0011, 0101, and 1010.](../images/group-1.svg)

Add zeros on the **left** until it has four.

It doesn't change the number, the same way that 007 is still 7.

<!-- Never add them on the right. That would multiply the number. -->

---

<!-- _class: walk -->

## Binary to hex: change each group

![0011 is 3, 0101 is 5, and 1010 is A.](../images/group-2.svg)

1101011010<sub>2</sub> = 35A<sub>16</sub>

<!-- Check by going back: 3 is 0011, 5 is 0101, and A is 1010. -->

---

## Why start on the right?

Here's the same number, grouped from the **left**:

> 1101 0110 10

That looks like D, 6, and 2. But D62<sub>16</sub> is **3,426**, and the real answer is **858**.

The ones place is on the **right**. So the right is where the groups have to line up.

<!-- It's how commas work in big numbers: 1,234,567 is grouped from the right. Nobody writes 123,456,7. -->

---

<!-- _class: dark -->

## Try these

1. 5C<sub>16</sub> in binary
2. 10010110<sub>2</sub> in hex
3. 111111<sub>2</sub> in hex
4. Which of these can't be hex? **BEEF**, **10**, **FOG**, **7E**
5. How many bits is a **two-digit** hex number?

<!-- 1: 0101 1100, or 1011100. 2: 96. 3: 0011 1111 is 3F. 4: FOG, because there's no O or G. 5: eight, which is a byte. So a byte is always two hex digits. -->

---

## Your turn

In the **Hexadecimal and Binary** handout, page 3, do all **four**.

1. Write **8 4 2 1** at the top of your page.
2. Draw lines between the **groups of four**.
3. Check it by going **back**.

Extra: what's the longest **word** you can spell with only A to F?

<!-- The answers are on the page. Some words: FACE, CAFE, DECADE, FACADE, EFFACED. Any of them is a real number. FACE is 1111 1010 1100 1110. -->

---

<!-- _class: dark -->

## What to Remember

- Hex has 16 digits: 0 to 9, then **A** to **F**.
- **A** is 10, and **F** is 15.
- One hex digit is always **four bits**.
- Group from the **right**, and add zeros on the **left**.

Next: hex and **decimal**.

<!-- If time is short, skip why start on the right. Keep always four. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
