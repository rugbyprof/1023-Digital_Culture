---
marp: true
theme: msu
size: 16:9
paginate: true
title: Making decisions
description: The if statement, else, elif, and why the order matters.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / LOGIC AND CONDITIONALS 2 OF 3

## Making decisions

We can ask a question. Now do something with the answer.

<!-- Second of three. The walkthroughs show which lines Python runs and which it skips. That is the main idea. -->

---

## If it's true, do this

```python
temp = 95

if temp > 90:
    print("Drink some water")
```

```text
Drink some water
```

- Start with `if` and a true-or-false question.
- End the line with a **colon** `:`
- **Indent** what should happen, by four spaces.

If the answer is `False`, Python skips the indented part.

<!-- Read it out loud: if temp is more than 90, print drink some water. The line with if is called the condition, and the indented part is the block. Tab usually works in place of four spaces, but don't mix them. -->

---

<!-- _class: walk -->

## No rain today

![raining is False.](../images/rain-no-0.svg)

`raining` is already `True` or `False`, so it can be the whole question.

<!-- if raining == True works too, but it's like asking "is it true that it's raining?" -->

---

<!-- _class: walk -->

## No rain today

![if raining is False.](../images/rain-no-1.svg)

The answer is `False`. Which line runs next?

<!-- Get a prediction before moving on. -->

---

<!-- _class: walk -->

## No rain today

![The umbrella line is skipped. The screen shows Bye.](../images/rain-no-2.svg)

Python **skips** the indented line, and goes on with the rest.

`print("Bye!")` isn't indented, so it isn't part of the `if`. It always runs.

<!-- Gray lines are the ones Python passed over. -->

---

<!-- _class: walk -->

## Now it's raining

![if raining is True. The screen shows Umbrella.](../images/rain-yes-0.svg)

This time the answer is `True`, so the indented line runs.

<!-- Same program with one word changed on the first line. -->

---

<!-- _class: walk -->

## Now it's raining

![The screen shows Umbrella, then Bye.](../images/rain-yes-1.svg)

Then it goes on with the rest, same as before.

<!-- Ask what would happen if the last line were indented too. It would run only when it rains. -->

---

<!-- _class: dark -->

## The spaces mean something

What does each one print when `score` is 40?

```python
if score > 50:
    print("You passed")
    print("Nice work")
```

```python
if score > 50:
    print("You passed")
print("Nice work")
```

<!-- The first prints nothing. The second prints Nice work, which is a strange thing to say to somebody who didn't pass. In many languages indentation is only for looks. In Python it decides what belongs to what. -->

---

<!-- _class: walk -->

## One or the other

![If x % 2 == 0 is True, print even. If it is False, print odd. Then the paths join.](../images/fork.svg)

`else` is a fork in the road. **Exactly one** of the two sides runs.

`else` doesn't have a question. It means "in every other case."

<!-- With a plain if, sometimes nothing happens. With if and else, something always does. -->

---

## Even or odd?

```python
x = 7

if x % 2 == 0:
    print("even")
else:
    print("odd")
```

```text
odd
```

`else:` lines up with its `if`, and it needs a colon too.

What about 0? What about -4?

<!-- Both are even, and the program gets them right. This is examples/even_or_odd.py, which asks the user for the number. 7 % 2 is 1, and 1 == 0 is False. -->

---

## More than two choices

```python
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
else:
    print("Keep going!")
```

- `elif` is short for **else if**. Use as many as you need.
- Python starts at the top, and stops at the **first** one that's true.
- `else` catches whatever is left. You can leave it out.

<!-- Ask why the second line doesn't have to say score < 90. If we got that far, we already know it isn't 90 or more. -->

---

<!-- _class: walk -->

## A score of 85

![score >= 90 is False.](../images/grade-0.svg)

Is 85 at least 90? No. Skip to the next question.

<!-- Step through with the arrow keys. -->

---

<!-- _class: walk -->

## A score of 85

![score >= 80 is True.](../images/grade-1.svg)

Is 85 at least 80? Yes.

<!-- Ask how many more questions Python will look at. None. -->

---

<!-- _class: walk -->

## A score of 85

![The screen shows B.](../images/grade-2.svg)

So it runs this block.

<!-- 85 is at least 70 too. Will it also print C? -->

---

<!-- _class: walk -->

## A score of 85

![Everything after the B is skipped.](../images/grade-3.svg)

And then it's **finished**. 85 is also at least 70, but Python never asks.

<!-- That's the difference between a chain with elif and a row of separate ifs, which comes up in two slides. -->

---

<!-- _class: compact -->

## Order matters

```python
score = 95

if score >= 70:
    print("C")
elif score >= 80:
    print("B")
elif score >= 90:
    print("A")
```

```text
C
```

No error message, but 95 isn't a C. What went wrong?

Put the **hardest one to pass** first.

<!-- 95 is at least 70, so the first question is true and Python stops there. Nobody can ever get an A or a B. -->

---

<!-- _class: compact -->

## elif, or another if?

```python
score = 95

if score >= 90:
    print("A")
if score >= 80:
    print("B")
```

```text
A
B
```

Two separate `if`s are two separate questions, and Python asks **both** of them.

Use `elif` when you want **one** answer.

<!-- Separate ifs are right when more than one can apply, such as pizza toppings. -->

---

<!-- _class: compact -->

## When it doesn't run

| The last line says | Look for |
| --- | --- |
| `SyntaxError: expected ':'` | A missing colon, or a question after `else` |
| `Maybe you meant '=='` | One equals sign in a question |
| `IndentationError: expected an indented block` | Nothing indented under the `if` |
| `IndentationError: unindent does not match` | Lines that don't line up |
| `TypeError: '>=' not supported` | A missing `int()` around `input()` |

<!-- These are shortened to fit. The full messages are a bit longer, and the wording can differ between editors. The last one is last week's lesson again: input gives back text. -->

---

## Your turn

What does this print when `n` is 5? 10? 20?

```python
if n > 10:
    print("big")
elif n > 5:
    print("medium")
else:
    print("small")
print("done")
```

Then write a program that asks for a **temperature**, and prints "hot" above 85, "cold" below 50, and "nice" for everything else.

<!-- 5: small, done. 10: medium, done. 20: big, done. The new program: temp = int(input("Temperature: ")), then if temp > 85, elif temp < 50, else. Test it with 85 and 50, which are both nice. -->

---

<!-- _class: dark -->

## What to Remember

- `if` asks a question, and ends with a **colon**.
- **Indent** what belongs to it.
- With `if`, `elif`, `else`, only **one** block runs: the first match.
- Put the **hardest one to pass** first.
- `else` never has a question.

Next: two questions at once.

<!-- If time is short, skip the raining = True slides. Keep the order slide. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
