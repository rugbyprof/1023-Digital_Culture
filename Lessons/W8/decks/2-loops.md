---
marp: true
theme: msu
size: 16:9
paginate: true
title: Loops
description: Test 2 review of range, for, while, and nested loops.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-test-2-dark.png)

<!-- _class: title -->

### TEST 2 REVIEW 2 OF 3

## Loops

How many times, and with what numbers?

<!-- Second of three. Loops take the most practice, so let students do the tracing here. This assumes they have seen the week 6 decks. -->

---

<!-- _class: compact -->

## What range gives you

| Write | Get | How many |
| --- | --- | :---: |
| `range(4)` | 0, 1, 2, 3 | 4 |
| `range(3, 7)` | 3, 4, 5, 6 | 4 |
| `range(2, 11, 3)` | 2, 5, 8 | 3 |
| `range(9, 0, -4)` | 9, 5, 1 | 3 |

- One number: where to **stop**. It starts at 0.
- Two numbers: **start**, and stop.
- Three numbers: start, stop, and the **step**.

It always stops **before** the stop number.

<!-- For range(2, 11, 3), the next number would be 11, but 11 is the stop number, so it isn't included. -->

---

## Fill in the range

Which `range` gives you each of these?

1. 0, 1, 2, 3, 4, 5, 6
2. 5, 6, 7, 8
3. 10, 20, 30, 40
4. 6, 4, 2

<!-- 1: range(7). 2: range(5, 9). 3: range(10, 41, 10), or any stop from 41 to 50. 4: range(6, 0, -2), or a stop of 1. -->

---

## The same loop, two ways

```python
for i in range(2, 9, 2):
    print(i, end=" ")
```

```python
i = 2                   # start
while i < 9:            # stop
    print(i, end=" ")
    i += 2              # step
```

Both of them print `2 4 6 8`.

- **`for`**: you know how many times. It does the counting for you.
- **`while`**: keep going until something changes. **You** do the counting.

<!-- Point at the 2, 9, and 2 in each one. Being able to turn one into the other is good practice for the test. end=" " puts a space after each number, and stays on the same line. -->

---

<!-- _class: walk -->

## Trace a while loop

![total is 0 and n is 1.](../images/while-0.svg)

One column for each variable, and one for the **question**.

<!-- Each time around the loop will be one row. -->

---

<!-- _class: walk -->

## Trace a while loop

![1 is less than 10. total is 1 and n is 5.](../images/while-1.svg)

Is 1 < 10? Yes. Add `n` to `total`, **then** change `n`.

<!-- The order matters. total gets the old n, 1. Then n becomes 5. -->

---

<!-- _class: walk -->

## Trace a while loop

![5 is less than 10. total is 6 and n is 9.](../images/while-2.svg)

Is 5 < 10? Yes. `total` is 1 + 5.

<!-- Have the class do the next row before you go on. -->

---

<!-- _class: walk -->

## Trace a while loop

![9 is less than 10. total is 15 and n is 13.](../images/while-3.svg)

Is 9 < 10? Yes. `n` is now 13, but the loop doesn't stop **until it asks again**.

<!-- The question is only asked at the top. If there were more lines in the loop, they would still run with n at 13. -->

---

<!-- _class: walk -->

## Trace a while loop

![13 is not less than 10. total is still 15.](../images/while-4.svg)

Is 13 < 10? No. Skip the block, and print **15**.

<!-- It prints once, because the print isn't indented. If it were indented, it would print 1, 6, 15. -->

---

## Mistakes to watch for

| If you see | Then |
| --- | --- |
| Nothing in the loop changes the variable | It **never stops** |
| The question is `False` the first time | It **never starts** |
| `<` where you need `<=` | It's **one short** |
| `total = 0` inside the loop | It **starts over** every time |
| `print` indented under the loop | It prints **every** time |

<!-- Ask for an example of each. Never starts: x = 10, then while x < 5. One short: counting from 1 with while i < 5 gives four numbers. -->

---

<!-- _class: walk -->

## Trace a nested loop

![i is 0. j is 0 and then 1. count is 0 both times.](../images/nested-0.svg)

`i` is 0. The inside loop goes **all the way through**: `j` is 0, then 1.

<!-- Adding i, which is 0, doesn't change count. j isn't used in the math. It only makes the line run twice. -->

---

<!-- _class: walk -->

## Trace a nested loop

![i is 1. j is 0 and then 1. count is 1 and then 2.](../images/nested-1.svg)

Now `i` is 1, and `j` **starts over**.

<!-- The range(2) is used again from the beginning. -->

---

<!-- _class: walk -->

## Trace a nested loop

![i is 2. j is 0 and then 1. count is 4 and then 6.](../images/nested-2.svg)

3 × 2 = **6** times around the inside. It prints **6**.

<!-- The two sixes are a coincidence: six trips, and 0 + 0 + 1 + 1 + 2 + 2 is also 6. Point that out, or change i to 5 and ask again: count would be 30. -->

---

<!-- _class: compact dark -->

## Quick quiz

What prints?

```python
for i in range(1, 4):
    for j in range(2):
        print(i + j, end=" ")
    print("!")
```

<!-- Three lines: 1 2 !, then 2 3 !, then 3 4 !. The print("!") is in the outside loop but not the inside one, so it runs once for each i. -->

---

<!-- _class: compact -->

## Write one: count and add

> Ask for 5 numbers. Print how many are negative, and the total of all of them.

```python
negatives = 0
total = 0
for i in range(5):
    n = int(input("Number: "))
    total += n
    if n < 0:
        negatives += 1
print("Negative:", negatives)
print("Total:", total)
```

Set it up **before** the loop. Change it **inside**. Print it **after**.

<!-- "5 numbers" tells you how many times, so use for. Have them write it before you show the code. Try 4, -1, 0, -6, 10: 2 negative, total 7. -->

---

<!-- _class: compact -->

## Your turn

1. What prints?

```python
n = 40
steps = 0
while n > 5:
    n = n // 2
    steps += 1
print(n, steps)
```

2. Write a `for` loop that prints 3, 6, 9, and so on, up to 30.
3. Write a `while` loop that keeps asking for a password until the user types `mustang`.

<!-- 1: n goes 20, 10, 5, so it prints 5 3. 2: for i in range(3, 31, 3): print(i). 3: word = input("Password: "), then while word != "mustang": word = input("Try again: "). They have to ask once before the loop, and again inside it. -->

---

<!-- _class: dark -->

## What to Remember

- `range` stops **before** the stop number.
- `for` when you know how many. `while` when you're waiting for something.
- A `while` loop needs a **start**, a **question**, and a **change**.
- The inside loop runs **all the way through** each time.
- Look at the **indenting** to see what's in the loop.

Next: **functions**.

<!-- If time is short, do the while trace, the quick quiz, and question 1. The week 6 lesson has more practice. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
