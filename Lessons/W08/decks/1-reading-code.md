---
marp: true
theme: msu
size: 16:9
paginate: true
title: Reading code
description: Test 2 review of assignment, math, comparisons, and if statements.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-test-2-dark.png)

<!-- _class: title -->

### TEST 2 REVIEW 1 OF 3

## Reading code

Be the computer: one line at a time, on paper.

<!-- First of three review decks. They follow the Test 2 topic list. The examples and questions are new, so students can try them cold. None of them come from the test. -->

---

## What's on Test 2

| Topic | You should know | Review |
| --- | --- | --- |
| **The basics** | `=`, math, comparisons, `and` `or` `not`, `if` | This deck |
| **Loops** | `range`, `for`, `while`, nested loops | Deck 2 |
| **Functions** | arguments, parameters, fruitful or not, calls | Deck 3 |

You'll need to **read** code and say what it does, and **write** code of your own.

<!-- This is the whole topic list in one table. The list says: be prepared to read and write code segments using the above constructs. Add anything students need to know about the format of the test here: how long, on paper or in D2L, notes or no notes. -->

---

## How to read code

1. Make a **column** for each variable, and one for the screen.
2. Start at the **top**. Do **one line** at a time.
3. When a variable changes, write the new value.
4. When something prints, write it in the screen column.

> Do what the code **says**, not what you think it's supposed to do.

<!-- This is called tracing. Most wrong answers come from skipping a line or guessing what the program is for. We'll do one together next. -->

---

<!-- _class: walk -->

## Trace it

![The table has a as 7 and b as 3.](../images/decide-0.svg)

Two variables, so two columns, plus one for the screen. Fill in the starting values.

<!-- One equals sign stores a value. The name goes on the left. -->

---

<!-- _class: walk -->

## Trace it

![a is now 10. b is still 3.](../images/decide-1.svg)

Right side first: 7 + 3 is 10. Then store it in `a`. The 7 is **gone**.

<!-- a = a + b would make no sense in math class. In Python it means work out a + b, then put the answer in a. -->

---

<!-- _class: walk -->

## Trace it

![b is now 2.](../images/decide-2.svg)

Use the **new** `a`. 10 divided by 4 is 2, remainder **2**.

<!-- The common mistake is to use the old a, 7, which would give 3. -->

---

<!-- _class: walk -->

## Trace it

![The screen shows no.](../images/decide-3.svg)

`10 > 2` is `True`, but `2 != 2` is `False`. `and` needs both.

<!-- So the if is False, and the else runs. Ask what would print if it said or in place of and: yes. -->

---

## Math operators

| Operator | What it does | Example | Answer |
| :---: | --- | --- | --- |
| `+` `-` `*` | add, subtract, multiply | `17 * 2` | 34 |
| `/` | divide, always a **float** | `10 / 5` | 2.0 |
| `//` | divide, and **round down** | `17 // 5` | 3 |
| `%` | the **remainder** | `17 % 5` | 2 |
| `**` | power | `5 ** 2` | 25 |

Powers first. Then `*` `/` `//` `%`, left to right. Then `+` and `-`. Parentheses go before everything.

<!-- 17 // 5 and 17 % 5 go together: 5 goes into 17 three times, with 2 left over. If the first number is smaller, as in 3 % 5, the answer is just 3. -->

---

## Work these out

1. `20 - 3 ** 2`
2. `19 // 4 * 2`
3. `19 % 4 + 19 / 2`
4. `6 % 10`
5. `(2 + 4) * 3 - 1`

<!-- 1: 11. 2: 8, because 19 // 4 is 4, then times 2. 3: 12.5, which is 3 + 9.5. 4: 6, because 10 goes into 6 zero times with 6 left over. 5: 17. -->

---

## True or false?

`x = 8` and `y = 3`

| Expression | Answer | Why |
| --- | --- | --- |
| `x >= 8` | `True` | 8 is equal to 8, and that counts |
| `x != 8` | `False` | they **are** the same |
| `x > 5 and y > 5` | `False` | `and` needs **both** |
| `x > 5 or y > 5` | `True` | `or` needs **at least one** |
| `not y == 3` | `False` | `not` flips it |

`=` **stores** a value. `==` **asks** whether two values are equal.

<!-- Boolean expression just means it comes out True or False. If all three words are in one line, not goes first, then and, then or. -->

---

<!-- _class: compact -->

## One chain, or separate questions?

```python
score = 95

if score >= 90:
    print("Great")
if score >= 80:
    print("Good")
```

```text
Great
Good
```

These are **two separate** questions, and both are `True`.

Change the second `if` to `elif`, and only `Great` prints. In a chain, Python stops at the **first** one that's `True`.

<!-- Say it as a rule: in an if, elif, else chain, exactly one block runs. If there is no else, it can be none. -->

---

<!-- _class: compact dark -->

## Quick quiz

What prints when `n` is 12? When it's 7? When it's 4?

```python
if n % 2 == 0 and n > 10:
    print("A")
elif n > 5:
    print("B")
else:
    print("C")
print("D")
```

<!-- 12: A, D. 7: B, D. 4: C, D. The 4 is even, but it isn't more than 10. The last print isn't indented, so it isn't part of the if, and D always prints. -->

---

<!-- _class: compact -->

## Your turn

1. Trace this. What prints?

```python
x = 15
y = x // 4
x = x - y
if x == 12 or y > 3:
    print(x + y)
else:
    print(x * y)
```

2. Write code that asks for an age. Print `minor` if it's under 18, `senior` if it's 65 or more, and `adult` for anything else.

<!-- 1: y is 3, x is 12, the first question is True, so it prints 15. 2: age = int(input("Age: ")), then if age < 18, elif age >= 65, else. Check that they have int(), the colons, and nothing after else but a colon. Test 17, 18, 64, and 65. -->

---

<!-- _class: dark -->

## What to Remember

- Trace on **paper**, one line at a time.
- `=` stores. `==` asks.
- `//` rounds down. `%` is what's left over.
- `and` needs both. `or` needs one.
- In an `if` / `elif` / `else` chain, **one** block runs.

Next: **loops**.

<!-- If time is short, do the trace and the quick quiz, and leave the rest for them to read. For more help: week 3 has variables and math, and week 4 has if statements. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
