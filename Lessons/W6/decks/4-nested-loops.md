---
marp: true
theme: msu
size: 16:9
paginate: true
title: Nested loops
description: A loop inside a loop: rows, columns, and counting the trips.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / LOOPS 4 OF 4

## Nested loops

What happens when the thing you repeat is a loop?

<!-- Last of four. Nested loops are on the Test 2 topic list. The schedule has Loops, extended in week 7, so this deck can wait until then. -->

---

## Think of a clock

For **every hour**, the minute hand goes **all the way around**.

```python
for hour in range(24):
    for minute in range(60):
        print(hour, minute)
```

The inside loop finishes **completely** before the outside loop moves once.

How many lines does this print?

<!-- 24 times 60 is 1,440. Don't run it live unless you want to scroll. Other examples: every row and every seat, every week and every day. -->

---

<!-- _class: walk -->

## Row one

![i is 1, j is 1. The screen shows 1.](../images/nested-0.svg)

`i` is 1. Start the inside loop: `j` is 1.

<!-- The part that says end=" " puts a space after the number and stays on the same line. -->

---

<!-- _class: walk -->

## Row one

![i is 1, j is 2. The screen shows 1 2.](../images/nested-1.svg)

`j` moves. `i` **stays put**.

<!-- Ask which variable changes next. -->

---

<!-- _class: walk -->

## Row one

![i is 1, j is 3. The screen shows 1 2 3.](../images/nested-2.svg)

`j` moves again. That was its last number.

<!-- range(1, 4) is 1, 2, 3. -->

---

<!-- _class: walk -->

## End the row

![The screen has moved to a new line.](../images/nested-3.svg)

The inside loop is done. `print()` by itself **ends the line**.

<!-- It lines up with the inside for, so it runs once per row and not once per number. -->

---

<!-- _class: walk -->

## Row two

![i is 2, j is 1. The second row shows 2.](../images/nested-4.svg)

Now `i` moves to 2, and `j` **starts over** at 1.

<!-- The inside loop starts from the beginning every time. -->

---

<!-- _class: walk -->

## Row two

![i is 2, j is 3. The second row shows 2 4 6.](../images/nested-6.svg)

`j` goes all the way through again: 2, 4, 6.

<!-- This jumps ahead two trips. -->

---

## Rows and columns

```python
for i in range(1, 3):            # each row
    for j in range(1, 4):        # each column in that row
        print(i * j, end=" ")
    print()                      # end the row
```

- The **outside** loop goes down the rows.
- The **inside** loop goes across.
- `end=" "` stays on the same line, with a space.

Two rows of three: the inside block runs 2 × 3 = **6** times.

<!-- To get the number of trips, multiply. That only works when the inside loop is the same length every time. Change both ranges to range(1, 11) and you have the times table from grade school. examples/times_table.py lines up the columns with tabs. -->

---

<!-- _class: dark -->

## Where does the print go?

What changes if you move the last line?

```python
for i in range(2):
    for j in range(3):
        print("*", end="")
    print()
```

```python
for i in range(2):
    for j in range(3):
        print("*", end="")
        print()
```

What if you don't indent it at all?

<!-- First: two rows of three stars. Second: six rows with one star each. Third: one row of six stars. Indentation decides which loop a line belongs to. -->

---

## Rows that grow

```python
for row in range(1, 5):
    for star in range(row):
        print("*", end="")
    print()
```

```text
*
**
***
****
```

The inside loop can **use** the outside variable. In row 3, it runs 3 times.

How many stars in all? How would you turn it upside down?

<!-- 1 + 2 + 3 + 4 is 10. Upside down: range(4, 0, -1). Try to get them to draw the first two rows by hand. -->

---

## Mix and match

```python
again = "yes"
while again == "yes":
    for n in range(3, 0, -1):
        print(n)
    print("Liftoff!")
    again = input("Again? ")
```

A `for` can go inside a `while`, and an `if` can go inside either one.

Each time around the outside loop, the countdown **starts fresh**.

<!-- Program 3 has this shape: a for loop over the words, inside a while loop that asks to go again. Anything that has to start over for each sentence gets set inside the while and before the for. -->

---

## Your turn

1. What does this print?

```python
for a in range(1, 4):
    for b in range(2):
        print(a, b)
```

2. How many times does the inside block run if the ranges are `range(5)` and `range(10)`?
3. Write a program that prints a box of `#`, 3 rows tall and 8 wide.

<!-- 1. 1 0, 1 1, 2 0, 2 1, 3 0, 3 1, each on its own line. 2. 50. 3. for row in range(3), for col in range(8), print("#", end=""), and then print() lined up with the inside for. -->

---

<!-- _class: dark -->

## What to Remember

- The inside loop runs **all the way** for each trip of the outside one.
- **Multiply** to get the number of trips.
- Outside is **rows**. Inside is **columns**.
- `end=""` stays on the line. `print()` ends it.
- **Indentation** decides which loop a line belongs to.

Next: **functions**, so you can write it once and use it anywhere.

<!-- If time is short, skip Rows that grow. For the test, have them practice drawing the i and j boxes on paper. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
