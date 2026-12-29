---
marp: true
theme: msu
size: 16:9
paginate: true
title: Functions
description: Test 2 review of parameters, arguments, fruitful functions, and writing code.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-test-2-dark.png)

<!-- _class: title -->

### TEST 2 REVIEW 3 OF 3

## Functions

What goes in, and what comes back?

<!-- Last of three. The words on this part of the topic list have exact meanings, so spend time on them. Then practice writing. -->

---

## Know these words

![In def area(width, height), width and height are parameters. In size = area(4, 6), 4 and 6 are arguments. The 24 comes back and goes in size.](../images/words.svg)

- **Arguments** are the values or variables you **pass** in a call.
- **Parameters** are the variables that **receive** them.

They're matched up **in order**: first to first, second to second.

<!-- These are the definitions from the topic list. A way to remember: argument and actual value both start with a. -->

---

## Fruitful, or not?

| | Fruitful | Not fruitful |
| --- | --- | --- |
| **Has** | a `return` with a value | no value to return |
| **Call it** | as part of a line | on a line by itself |
| **Example** | `size = area(4, 6)` | `greet("Sam")` |
| **From Python** | `len`, `int`, `max` | `print` |

`return` gives a value to the **program**. `print` shows it to a **person**.

<!-- To tell which kind it is, look for return inside the function, not print. A fruitful function can also print. -->

---

<!-- _class: compact -->

## Which kind is each one?

```python
def a(n):
    print(n * 3)

def b(n):
    return n * 3

def c(word):
    print(word, word)

def d(x, y):
    return x > y
```

Write a good call for each one.

<!-- a and c are not fruitful. b and d are. Good calls: a(5) on its own line; answer = b(5); c("hi") on its own line; if d(3, 8):, because d returns True or False. Watch for b(5) alone, where the answer is lost, and for x = a(5), which makes x None. -->

---

<!-- _class: walk -->

## Trace a function in a loop

![x is 21.](../images/shrink-0.svg)

Skip over the `def`. Nothing in it runs until it's **called**. Start at `x = 21`.

<!-- One column for the parameter, one for what comes back, one for x, and one for the screen. -->

---

<!-- _class: walk -->

## Trace a function in a loop

![n is 21. The function returns 10. x is 10. The screen shows 10.](../images/shrink-1.svg)

`n` gets 21. It's more than 10, so return 21 // 2, and **stop there**.

<!-- return ends the function. The last line, return n - 1, doesn't run this time. -->

---

<!-- _class: walk -->

## Trace a function in a loop

![n is 10. The function returns 9. x is 9. The screen shows 9.](../images/shrink-2.svg)

10 > 10 is `False`, so go on to `return n - 1`.

<!-- Ask first: is 10 more than 10? Checks right at the edge are easy to get wrong. -->

---

<!-- _class: walk -->

## Trace a function in a loop

![n is 9. The function returns 8. x is 8. The screen shows 8.](../images/shrink-3.svg)

8 > 8 is `False`, so the loop is over. It printed **10, 9, 8**.

<!-- The loop asks its question again with x at 8, and stops. -->

---

<!-- _class: compact -->

## Two things that fool people

```python
def add_five(n):
    n = n + 5
    print(n)

n = 1
result = add_five(n)
print(n, result)
```

```text
6
1 None
```

- The `n` **inside** isn't the `n` **outside**. The outside one is still 1.
- `add_five` prints, but doesn't return, so `result` is `None`.

<!-- Have them predict both lines first. Then ask how to make n outside become 6: return n in the function, and n = add_five(n) in the call. -->

---

<!-- _class: compact -->

## From a question to code

> Write a **function** that **takes** a price and a number of tickets, and **returns** the total. If there are 10 or more tickets, take $20 off.

| The question says | So you write |
| --- | --- |
| takes a price and a number | two **parameters** |
| if there are 10 or more | `if tickets >= 10:` |
| returns the total | `return`, not `print` |

Try writing it before you go on.

<!-- Underline the words that tell you what to write. Give them two or three minutes. -->

---

## One way to write it

```python
def total_cost(price, tickets):
    total = price * tickets
    if tickets >= 10:
        total -= 20
    return total

print(total_cost(8, 9))
print(total_cost(8, 10))
```

```text
72
60
```

Test it on **both sides** of the 10.

<!-- 10 tickets cost less than 9. That's what the question asked for. total_cost(8, 10) is 60. total_cost(8, 9) is 72. Don't use input() in a function that takes parameters: the values are already there. -->

---

## Before you turn it in

- A **colon** after `if`, `elif`, `else`, `for`, `while`, and `def`
- The block under it is **indented**
- `==` to ask, `=` to store
- `int()` around `input()` if you need a number
- Counters and totals start **before** the loop
- `return` if it says return, `print` if it says print
- The function is **called**, if the question asks you to use it

> Try your code on paper with one easy value.

<!-- A checklist for the writing questions. Thirty seconds of tracing your own code finds most of these. -->

---

<!-- _class: compact dark -->

## Quick quiz

What prints? Name the parameters and the arguments.

```python
def mix(a, b):
    return a * 10 + b

x = 2
y = 5
print(mix(y, x))
print(mix(x, mix(1, 1)))
```

<!-- 52, then 31. In the first call, a gets y, which is 5, and b gets x, which is 2. The names don't have to match. In the second, the inside call goes first: mix(1, 1) is 11, so mix(2, 11) is 20 + 11. Parameters: a and b. Arguments: y and x; 1 and 1; x and the 11 that comes back. -->

---

## Your turn

1. Write `is_passing(score)`, which returns `True` for 60 or more, and `False` for anything less.
2. Write `count_down(start)`, which prints from `start` down to 1. It doesn't return anything.
3. Write a call for each one.

More practice: finish the five functions in **practice.py**. It shows you what each answer should be.

<!-- 1: return score >= 60, or an if and else with two returns. 2: for i in range(start, 0, -1): print(i), or a while loop. 3: if is_passing(72): print("Passed"), and count_down(5) on its own line. The answers to practice.py are in practice_answers.py. -->

---

<!-- _class: dark -->

## What to Remember

- **Arguments** go in. **Parameters** receive them, in order.
- **Fruitful** functions return a value, so **use** it.
- `return` ends the function right away.
- What happens inside a function **stays inside**.
- Look for the words that tell you what to write.

Next: **Test 2**. Good luck!

<!-- If time is short, do the first two slides, the trace, and the question to code slide. The study guide on the lesson page has a full practice test with answers. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
