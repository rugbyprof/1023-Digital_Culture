---
marp: true
theme: msu
size: 16:9
paginate: true
title: Writing binary
description: Two ways to turn a decimal number into binary.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-numbers-dark.png)

<!-- _class: title -->

### CMPS 1023 / NUMBER CONVERSIONS 2 OF 4

## Writing binary

Two ways to do it. You only need one, and the other can check it.

<!-- Second of four. It goes with page 2 of the Binary and Decimal handout, and uses the same number, 43. -->

---

## Make 43

You have **one** of each card:

| 32 | 16 | 8 | 4 | 2 | 1 |
| :---: | :---: | :---: | :---: | :---: | :---: |

Which ones add up to **43**?

There's only one way to do it.

<!-- Give them a minute. 32, 8, 2, and 1. Most people start with the biggest without being told, and that's method 1. The next card would be 64, which is too big. -->

---

<!-- _class: walk -->

## Way 1: Does 32 fit?

![32 fits in 43, so its bit is 1. 43 minus 32 leaves 11.](../images/write-0.svg)

Start with the **biggest** place that fits. If it fits, write **1** and **subtract** it.

<!-- 64 is too big, so 32 is the first place. -->

---

<!-- _class: walk -->

## Way 1: Does 16 fit?

![16 does not fit in 11, so its bit is 0. Still 11 left.](../images/write-1.svg)

If it doesn't fit, write **0**, and go on.

<!-- Don't skip the 0. It holds the place. -->

---

<!-- _class: walk -->

## Way 1: Does 8 fit?

![8 fits in 11, so its bit is 1. 11 minus 8 leaves 3.](../images/write-2.svg)

What are the last three bits?

<!-- 3 left. 4 doesn't fit, 2 does, 1 does: 0 1 1. Let them finish before you go to the next slide. -->

---

<!-- _class: walk -->

## Way 1: Finish it

![The bits are 1, 0, 1, 0, 1, 1, and there is nothing left.](../images/write-5.svg)

You're done when there's **0** left. 43<sub>10</sub> = 101011<sub>2</sub>

<!-- If you've used every place and there's something left over, a subtraction went wrong. -->

---

## Don't leave out the zeros

Someone used 32, 8, 2, and 1, and wrote **1111**.

| Wrote | Which is |
| --- | :---: |
| 1111<sub>2</sub> | **15** |
| 101011<sub>2</sub> | **43** |

Every place gets a digit, from the first 1 all the way to the right.

<!-- It's like writing 3 hundred and 5 as 35 instead of 305. -->

---

<!-- _class: walk -->

## Way 2: Divide by 2

![43 divided by 2 is 21, remainder 1.](../images/halve-0.svg)

Divide by 2. Write the whole part, **and** the remainder.

The remainder is always **0** or **1**. Then divide the **whole part** by 2, and do it again.

<!-- 2 times 21 is 42, and 1 is left over. An even number leaves 0, and an odd number leaves 1, so you don't have to work it out. -->

---

<!-- _class: walk -->

## Way 2: Read it from the bottom up

![43, 21, 10, 5, 2, and 1 divided by 2 leave remainders 1, 1, 0, 1, 0, 1. Read up: 101011.](../images/halve-1.svg)

Stop when the whole part is **0**.

<!-- Why up? The first remainder says whether 43 is odd or even, and that's what the last bit says. So the first remainder is the last bit. In week 3 you'll see these as // and % in Python. -->

---

## Which way should I use?

| | Subtract | Divide by 2 |
| --- | --- | --- |
| You need to know | The place values | How to cut in **half** |
| You write it | Left to right | From the **bottom up** |
| Easy mistake | Skipping a **0** | Reading it **down** |
| Good for | Small numbers | Any size |

Pick the one you like. Use the **other** one to check.

<!-- Either is fine on the test unless the question names one. -->

---

## Always check it

Turn your answer **back** into decimal.

> 101011 is 32 + 8 + 2 + 1, which is 43. **Good!**

It takes ten seconds, and it catches nearly every mistake.

<!-- This is the most useful habit in the lesson, since there's no calculator on the test. It only works if you convert back from scratch, instead of looking at your steps. -->

---

<!-- _class: dark -->

## Try these

1. 9<sub>10</sub> = ?
2. 20<sub>10</sub> = ?
3. 64<sub>10</sub> = ?
4. 31<sub>10</sub> = ?
5. Someone divided 13 by 2 and wrote **1011**. What happened?

<!-- 1: 1001. 2: 10100. 3: 1000000, a 1 and six zeros. 4: 11111, one less than 32. 5: they read the remainders down. 13 is 1101, and 1011 is 11. Reading down gives the right answer only when the bits are the same both ways, like 9. -->

---

## Your turn

In the **Binary and Decimal** handout, page 3, do numbers **3** and **4**.

1. Do each one **one** way.
2. Check it with the **other** way.

Then write today's **month** and **day** in binary.

<!-- The answers are on the page. For example, January 19 is 1 and 10011. -->

---

<!-- _class: dark -->

## What to Remember

- **Subtract:** biggest place first. It fits, 1. It doesn't, 0.
- **Divide by 2:** keep the remainders, and read **up**.
- Every place gets a digit, even if it's a **0**.
- **Check** by turning it back.

Next: a shorter way to write binary, called **hex**.

<!-- If time is short, teach one way in class and leave the other for the handout. Keep always check it. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
