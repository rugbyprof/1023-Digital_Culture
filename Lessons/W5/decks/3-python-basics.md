---
marp: true
theme: msu
size: 16:9
paginate: true
title: Python basics
description: Test 1 review of comments, variables, types, input, and math.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-test-1-dark.png)

<!-- _class: title -->

### TEST 1 REVIEW 3 OF 4

## Python basics

Names, types, input, and math.

<!-- Third of four. This covers the Python part of the list, up to the math operators. Decisions are in the next deck. -->

---

<!-- _class: compact -->

## A little of everything

```python
# Finds the cost of some snacks.
name = input("Name: ")               # a string
count = int(input("How many? "))     # an int
price = float(input("Price: "))      # a float
total = count * price
print(name, "owes", total)
```

If you type `Sam`, `3`, and `1.5`:

```text
Sam owes 4.5
```

- A **comment** starts with `#`. Python skips it.
- `input` always gives you a **string**. Convert it before you do math.

<!-- Point out each item from the topic list: comment, variable, input, conversion, assignment, print. The prompts are left out of the output here. A comma in print puts a space between things. -->

---

## Allowed, or not?

A variable name can use **letters**, **numbers**, and **underscores**. It can't start with a number, and it can't be a reserved word.

| Allowed | Not allowed | Why not |
| --- | --- | --- |
| `place2` | `2place` | starts with a number |
| `first_name` | `first name` | has a space |
| `_temp` | `tax-rate` | has a hyphen |
| `Total` | `total$` | has a symbol |
| `my_class` | `class` | reserved word |

<!-- Total and total are two different variables, because capitals count. Allowed isn't the same as good: x1 is allowed, but it doesn't say what it holds. -->

---

## What type is it?

| Type | Holds | Examples |
| --- | --- | --- |
| `int` | whole numbers | `12`, `-4` |
| `float` | numbers with a decimal point | `3.5`, `12.0` |
| `str` | text, called a **string** | `"12"`, `"hello"` |

The **quotes** make the difference: `12` is a number, and `"12"` is text.

- `"12" + "3"` is `"123"`. With strings, `+` **joins**.
- `12 + 3` is `15`.
- `"12" + 3` is an **error**.

<!-- int("12") gives 12, and float("12") gives 12.0. int("3.5") is an error, so use float when there may be a decimal point. -->

---

## Order of operations

Parentheses, then `**`, then `*` `/` `//` `%`, then `+` `-`. Ties go **left to right**.

| Step | `7 + 18 // 4 * 2 ** 2` |
| --- | --- |
| Power first | `7 + 18 // 4 * 4` |
| Then `//`, because it's on the left | `7 + 4 * 4` |
| Then `*` | `7 + 16` |
| Then `+` | `23` |

Remember: `/` always gives a **float**. `//` drops the leftover part, and `%` **is** the leftover part.

<!-- Rewrite the whole line each time, and change only one thing. If you did 4 * 4 first, you'd get 7 + 18 // 16, which is 8. Dropping the leftover part is right for positive numbers, which is all we use. -->

---

<!-- _class: walk -->

## Trace the shortcuts

![n is 6, an int.](../images/update-0.svg)

The user types **6**. Make a row each time something changes.

<!-- The topic list calls these combined assignment statements. Without int(), n would be the string "6". -->

---

<!-- _class: walk -->

## Trace the shortcuts

![n is 10, and then 30.](../images/update-1.svg)

`n += 4` means `n = n + 4`. Then multiply the **new** `n` by 3.

<!-- Use the latest value every time. -->

---

<!-- _class: walk -->

## Trace the shortcuts

![n is 28, and then 8.](../images/update-2.svg)

`n %= 10` keeps the **remainder** of 28 divided by 10.

<!-- 10 goes into 28 twice, with 8 left over. -->

---

<!-- _class: walk -->

## Trace the shortcuts

![n is 4.0, a float. The screen shows 4.0.](../images/update-3.svg)

`/` always gives a float, so it prints **4.0**, not 4.

<!-- Writing 4 is an easy point to lose. -->

---

<!-- _class: dark -->

## Quick quiz

1. `25 % 7`
2. `25 // 7`
3. `9 / 3`
4. `2 + 3 * 2 ** 3`
5. `(10 - 4) % 4 + 1`
6. `"5" + "5"`

<!-- 1: 4. 2: 3. 3: 3.0, a float. 4: 26, from 2 + 3 * 8. 5: 3, from 6 % 4 + 1. 6: "55", because they're strings. -->

---

<!-- _class: compact -->

## Your turn

1. This has **three** mistakes. Find them.

```python
Ask for a length in feet
feet = input("Feet: )
inches = feet * 12
print("Inches:", inches)
```

2. Write a program that asks for a number of eggs, and prints how many full dozens there are, and how many eggs are left over.

<!-- 1: The first line needs a # to be a comment. The prompt has no closing quote. The input isn't converted, so feet * 12 would repeat the text 12 times: "5" would give 555555555555. Use int() or float(). 2: eggs = int(input("Eggs: ")), then print(eggs // 12, "dozen, and", eggs % 12, "left over"). Test 30: 2 dozen, and 6 left over. -->

---

<!-- _class: dark -->

## What to Remember

- `input` gives you a **string**. Use `int()` or `float()` for math.
- Names: letters, numbers, `_`. **No number first.**
- `x += 5` means `x = x + 5`.
- `/` gives a float. `//` and `%` split it into whole part and remainder.
- Work out math **one step at a time**.

Next: **decisions**.

<!-- If time is short, do the order of operations slide, the trace, and the quick quiz. The week 3 lesson has more practice. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
