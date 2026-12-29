---
marp: true
theme: msu
size: 16:9
paginate: true
title: Making decisions
description: Test 1 review of comparisons, and, or, not, and if statements.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-test-1-dark.png)

<!-- _class: title -->

### TEST 1 REVIEW 4 OF 4

## Making decisions

True or false, and what to do about it.

<!-- Last of four. Boolean expressions, logical operators, and the if family. The topic list says to read and write code, so this deck ends with writing. -->

---

## Six ways to compare

A **Boolean expression** comes out `True` or `False`. Here, `a = 10`.

| Operator | Asks | Example | Answer |
| :---: | --- | --- | --- |
| `==` | the same? | `a == 9` | `False` |
| `!=` | different? | `a != 9` | `True` |
| `<` | less? | `a < 10` | `False` |
| `<=` | less, or the same? | `a <= 10` | `True` |
| `>` | more? | `a > 10` | `False` |
| `>=` | more, or the same? | `a >= 10` | `True` |

<!-- One equals sign stores, and two ask. The rows with 10 show why the edge matters: less than 10 doesn't include 10. -->

---

## and, or, not

`a = 10`, `b = 4`

| Expression | Becomes | Answer |
| --- | --- | --- |
| `a > 5 and b > 5` | `True and False` | `False` |
| `a > 5 or b > 5` | `True or False` | `True` |
| `not a > 5` | `not True` | `False` |
| `a % b == 2 and b != 0` | `True and True` | `True` |

- `and` needs **both**. `or` needs **at least one**.
- Order: math, comparisons, `not`, `and`, `or`.

<!-- Have them write the middle column every time. It turns a hard question into an easy one. -->

---

<!-- _class: compact -->

## Three kinds of if

```python
if temp < 32:
    print("Ice")
```

One question. If it's `False`, **nothing** happens.

```python
if temp < 32:
    print("Ice")
else:
    print("No ice")
```

**One or the other** always runs.

With `if` / `elif` / `else`, there can be many choices. Python runs the **first** one that's `True`, and skips the rest.

<!-- if and elif need a question. else never has one. All three need a colon, and an indented block under them. -->

---

<!-- _class: walk -->

## Trace a decision

![age is 35 and member is "yes".](../images/price-0.svg)

The user types **35** and **yes**. `age` is a number, and `member` is a string.

<!-- There's no int() around the second input, because yes is supposed to be text. -->

---

<!-- _class: walk -->

## Trace a decision

![price is 12. The program asks whether age is less than 13.](../images/price-1.svg)

Is 35 < 13? **No.** Skip `price = 6`, and go to the `elif`.

<!-- The price is still 12. -->

---

<!-- _class: walk -->

## Trace a decision

![The elif is True, so price is 8.](../images/price-2.svg)

`False or True` is `True`, so take off 4. `price` is **8**.

<!-- 35 >= 60 is False. member == "yes" is True. With or, one is enough. -->

---

<!-- _class: walk -->

## Trace a decision

![The screen shows Pay 8.](../images/price-3.svg)

The last line isn't indented, so it **always** runs.

<!-- Now ask what a 10-year-old member pays: 6. The first question is True, so Python never gets to the elif. And someone who types Yes with a capital Y pays 12, because "Yes" and "yes" are different strings. The program is examples/price.py. -->

---

<!-- _class: compact dark -->

## Quick quiz

What prints when `x` is 30? 15? 8?

```python
if x > 20:
    print("red")
elif x > 10 and x % 2 == 0:
    print("blue")
elif x > 5:
    print("green")
else:
    print("gray")
```

What's a number that prints `blue`? What prints `gray`?

<!-- 30: red, and only red, even though the other questions would be True too. 15: green, because it's odd. 8: green, because it isn't more than 10. Blue: 12, 14, 16, 18, or 20. Gray: 5 or less. -->

---

## Write one

> Ask for a number of credit hours. Print `full time` for 12 or more, `part time` for 1 to 11, and `not enrolled` for anything else.

1. What do I **ask** for? A whole number, so `int(input(...))`.
2. How many **choices**? Three, so `if`, `elif`, `else`.
3. Which number is on the **edge**? 12 counts, so `>=`.

Try writing it before you go on.

<!-- Give them three or four minutes. Look for a missing int(), and for hours > 12. -->

---

<!-- _class: compact -->

## One way to write it

```python
hours = int(input("Hours: "))
if hours >= 12:
    print("full time")
elif hours >= 1:
    print("part time")
else:
    print("not enrolled")
```

- `elif hours >= 1` is enough. If Python got that far, it's **already** less than 12.
- Test the edges: **12**, **11**, **1**, and **0**.

<!-- 12 gives full time, 11 and 1 give part time, and 0 gives not enrolled. Writing elif hours >= 1 and hours <= 11 is right too. -->

---

## Your turn

1. `p = 3`, `q = 8`. True or false? `p < q or q < p`, `not p == q`, `p + q > 11 and q > 5`
2. Write a question that's `True` only when `n` is from 50 to 100, counting both ends.
3. Write code that asks for a password. Print `Welcome` if it's `mesquite`, and `Try again` if it isn't.

<!-- 1: True, True, False. 3 + 8 is 11, and 11 > 11 is False. 2: n >= 50 and n <= 100. 3: word = input("Password: "), if word == "mesquite": print("Welcome"), else: print("Try again"). No int(), quotes around mesquite, and two equals signs. -->

---

<!-- _class: dark -->

## What to Remember

- `=` stores. `==` asks.
- `and` needs both. `or` needs one. `not` flips it.
- In a chain, only the **first** `True` one runs.
- Don't forget the **colon** and the **indenting**.
- Test the numbers on the **edge**.

Next: **Test 1**. Good luck!

<!-- If time is short, do the trace, the quick quiz, and the writing question. The study guide on the lesson page has a full practice test with answers. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
