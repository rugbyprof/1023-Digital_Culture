---
marp: true
theme: msu
size: 16:9
paginate: true
title: Doing the math
description: Operators, order of operations, shortcuts, and planning a whole program.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / INTRO TO PYTHON 3 OF 3

## Doing the math

Seven operators, and then a program that uses them.

<!-- Last of three. It ends with a complete program, planned before it is written, and gets everyone ready to start Program 1. -->

---

<!-- _class: compact -->

## Seven operators

| Operator | Does | Example | Result |
| :---: | --- | --- | --- |
| `+` `-` | Add, subtract | `17 - 5` | 12 |
| `*` | Multiply | `17 * 5` | 85 |
| `/` | Divide | `17 / 5` | 3.4 |
| `//` | Divide, keep the whole part | `17 // 5` | 3 |
| `%` | Divide, keep the **remainder** | `17 % 5` | 2 |
| `**` | Raise to a power | `17 ** 2` | 289 |

The numbers on each side are called **operands**.

<!-- // is called integer division, and % is called modulus or mod. The % sign has nothing to do with percent. For 20 percent, write 0.20. -->

---

<!-- _class: walk -->

## Two kinds of answer

![Three full bags of five cookies, and two cookies left over.](../images/divide.svg)

You have 17 cookies and put 5 in each bag.

- `17 // 5` tells you **how many full bags**.
- `17 % 5` tells you **how many are left over**.

This is division the way you first learned it: 3, remainder 2.

<!-- Check it backwards: 3 bags of 5 is 15, plus 2 is 17. Ask what both would be for 20 cookies (4 and 0) and for 3 cookies (0 and 3). The remainder is always smaller than the number you divide by. -->

---

## Minutes into hours

```python
minutes = 135
print(minutes // 60, "hours and", minutes % 60, "minutes")
```

```text
2 hours and 15 minutes
```

Where else does this come up?

- Coins, boxes, and teams: how many whole ones, and what's left?
- Even or odd: `number % 2` is 0 when the number is **even**.
- Week 1: the remainders you wrote down to get to **binary**.

<!-- To convert 13 to binary, you divide by 2 over and over and keep the remainders. That's // 2 and % 2. -->

---

## A slash always gives a float

```python
print(20 / 4)
print(20 // 4)
```

```text
5.0
5
```

Even when it comes out even, `/` gives a number with a decimal point.

> Nobody rides in 5.0 cars. For counting whole things, use `//`.

<!-- Both answers are right, but they're different types: 5.0 is a float and 5 is an int. -->

---

## What goes first?

| Order | Operators | How |
| :---: | --- | --- |
| 1 | `( )` | Inside first |
| 2 | `**` | Before the rest |
| 3 | `*`  `/`  `//`  `%` | Left to right |
| 4 | `+`  `-` | Left to right |

It's the order you learned in math class (PEMDAS), with `//` and `%` in the same group as multiply and divide.

What's `2 + 3 * 4 ** 2 // 5 - 1`?

<!-- Give everyone a minute with a pencil, then step through it on the next slides. -->

---

<!-- _class: walk -->

## One step at a time

![4 to the power of 2 is highlighted.](../images/order-0.svg)

Powers go first. `4 ** 2` is 16.

<!-- Gold is what gets worked out next. -->

---

<!-- _class: walk -->

## One step at a time

![3 times 16 is highlighted.](../images/order-1.svg)

`*` and `//` are in the same group, so go **left to right**. `3 * 16` is 48.

<!-- Multiplication isn't stronger than division. Whichever comes first on the left goes first. -->

---

<!-- _class: walk -->

## One step at a time

![48 integer-divided by 5 is highlighted.](../images/order-2.svg)

`48 // 5` is 9. The 3 left over is thrown away.

<!-- 5 times 9 is 45. -->

---

<!-- _class: walk -->

## One step at a time

![2 plus 9 is highlighted.](../images/order-3.svg)

Only `+` and `-` are left. Left to right again: 11.

<!-- Writing out the whole line at every step, like this, is the safest way to do these on a test. -->

---

<!-- _class: walk -->

## One step at a time

![11 minus 1 is highlighted.](../images/order-4.svg)

And `11 - 1` is **10**.

<!-- Paste the original into Python to check it. -->

---

## Find the average of 80 and 90

```python
print(80 + 90 / 2)
print((80 + 90) / 2)
```

```text
125.0
85.0
```

Python did what we **said** both times. Only the second one is what we **meant**.

When you're not sure, add parentheses. They're free.

<!-- An average of 125 for 80 and 90 can't be right. Checking whether an answer makes sense catches a lot of bugs. -->

---

<!-- _class: compact -->

## Change a variable in place

| Short way | Means the same as |
| --- | --- |
| `total += 5` | `total = total + 5` |
| `total -= 5` | `total = total - 5` |
| `total *= 5` | `total = total * 5` |
| `total /= 5` | `total = total / 5` |
| `total %= 5` | `total = total % 5` |

In algebra, `total = total + 5` is impossible. In Python it's fine: work out the **right side**, then store it.

<!-- These are called combined assignment statements, and they're on the Test 1 topic list. They come back in week 6 with loops. The variable has to exist already. -->

---

<!-- _class: walk -->

## Follow the total

![total is 10.](../images/total-0.svg)

Start with 10.

<!-- Ask for the next value each time before moving on. -->

---

<!-- _class: walk -->

## Follow the total

![total is 15.](../images/total-1.svg)

Look up 10, add 5, and store 15.

<!-- What's in the box after the next line? -->

---

<!-- _class: walk -->

## Follow the total

![total is 30.](../images/total-2.svg)

Look up 15, double it, and store 30.

<!-- And if we swapped these two lines? 10 doubled is 20, plus 5 is 25. Order matters. -->

---

<!-- _class: walk -->

## Follow the total

![total is 30. The screen shows 30.](../images/total-3.svg)

Nothing showed on the screen until we **asked** for it with `print`.

<!-- Doing math doesn't show the answer. Forgetting to print is a common reason for "my program does nothing." -->

---

## A small surprise

```python
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
```

```text
0.30000000000000004
0.3
```

Computers store numbers in **binary**, and 0.1 doesn't come out even in binary, just like 1/3 doesn't in decimal.

`round(number, 2)` keeps two decimal places. That's handy for money.

<!-- This connects to week 1. It isn't a Python bug, and most languages do the same. round doesn't add zeros: 12.50 prints as 12.5. -->

---

## Plan before you type

Friends want to split a restaurant bill, with a 20% tip.

- **Input:** the bill, and how many people
- **Process:** work out the tip, the total, and each share
- **Output:** the tip, and what each person pays

Try it by hand first: a $60 bill and 3 people.

> Tip is 12, the total is 72, and each person pays **24**.

<!-- Now we know the right answer before writing any code, so we can tell whether the program works. Ask which inputs should be int and which float. -->

---

<!-- _class: compact -->

## Then turn the plan into code

```python
# Input
bill = float(input("Bill: "))
people = int(input("People: "))

# Process
tip = bill * 0.20
total = bill + tip
each = total / people

# Output
print("Tip:", round(tip, 2))
print("Each person pays:", round(each, 2))
```

The plan became the comments. Each step has its own line and a name you can read.

<!-- This is examples/split_bill.py, which has the heading comment too. Money can have cents, so the bill is a float. People are counted, so that's an int. -->

---

## Test it

```text
Bill: 60
People: 3
Tip: 12.0
Each person pays: 24.0
```

That matches what we did by hand. Now try some others:

- An easy one: 1 person should pay the whole total.
- An uneven one: 47.50 for 4 people.
- A strange one: 0 people. What happens?

<!-- One person with a 60 dollar bill pays 72. 47.50 for 4 is a 9.5 tip and 14.25 each. Zero people gives a ZeroDivisionError. Next week we learn how a program can check for that. -->

---

<!-- _class: dark -->

## Getting started on Program 1

Do these on paper before you open an editor.

1. What does the program need to **ask** for? What type is it?
2. What two things does it need to **work out**?
3. What are the right answers for **0**, **4**, **5**, and **14** passengers?

Then write the comments, and then the code.

<!-- The assignment sheet gives the example for 14. Don't show the code for this one. The cookie slide has the idea they need. Remind them about the heading comment and two more comments, and to turn in the .py file on D2L. -->

---

## Your turn

What does Python say?

1. `10 - 2 * 3`
2. `(10 - 2) * 3`
3. `23 // 4` and `23 % 4`
4. `2 ** 3 + 9 / 3`

Then write a program that asks for a number of **days** and prints how many **weeks and days** that is.

<!-- 1. 4. 2. 24. 3. 5 and 3. 4. 11.0, a float because of the slash. For the program: days = int(input("Days: ")), then days // 7 and days % 7. Try 7, 10, and 3. -->

---

<!-- _class: dark -->

## What to Remember

- `//` counts the **whole** ones. `%` is what's **left over**.
- `/` always gives a **float**.
- Use **parentheses** when the order matters.
- `total += 5` changes `total` **in place**.
- **Plan** it, do one by hand, write it, then **test** it.

Next: programs that make **decisions**.

<!-- If time is short, skip the 0.1 + 0.2 slide. Keep the plan, code, and test slides together. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
