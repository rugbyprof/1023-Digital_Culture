---
marp: true
theme: msu
size: 16:9
paginate: true
title: Two questions at once
description: Nested conditionals, logical operators, and planning a program with every case covered.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / LOGIC AND CONDITIONALS 3 OF 3

## Two questions at once

What if the answer depends on more than one thing?

<!-- Last of three. It ends with a small recommender with two choices for each question, and gets everyone ready to start Program 2, which has three. -->

---

## A question inside a question

![If you're hungry, ask about money. If you aren't, take a nap.](../images/tree.svg)

Some questions only matter **after** another one.

If you're not hungry, nobody asks about money.

<!-- Three endings from two questions. Have the class trace each path with a finger. -->

---

<!-- _class: walk -->

## Hungry, but broke

![if hungry is True.](../images/nested-0.svg)

`hungry` is `True`, so go inside.

<!-- Putting one if inside another is called nesting. The inside if is indented once, and its print is indented twice. -->

---

<!-- _class: walk -->

## Hungry, but broke

![if hungry is True, and if money is False.](../images/nested-1.svg)

Now the second question. `money` is `False`.

<!-- Which else goes with this if? The one that lines up with it. -->

---

<!-- _class: walk -->

## Hungry, but broke

![The screen shows Eat at home.](../images/nested-2.svg)

There are two `else` lines. This one **lines up** with `if money:`, so it's the one that runs.

<!-- Python only uses the indentation to match them. -->

---

<!-- _class: walk -->

## Hungry, but broke

![The outside else is skipped.](../images/nested-3.svg)

The last `else` lines up with `if hungry:`. That was `True`, so skip it.

What would you change to get "Take a nap"?

<!-- Only hungry = False. The value of money wouldn't matter at all. -->

---

<!-- _class: compact -->

## Two ways to write it

**Nested:**

```python
if hungry:
    if money:
        print("Eat out")
```

**With `and`:**

```python
if hungry and money:
    print("Eat out")
```

These do the same thing. Nesting is good when the first question has several follow-ups. `and` is good when you can list every pair.

<!-- Program 2 takes either one. Tell people to pick the one that they can read back to you. -->

---

<!-- _class: dark -->

## Plan a drink recommender

Ask two questions: hot or cold? Caffeine or not?

| | Caffeine | No caffeine |
| --- | --- | --- |
| **Hot** | coffee | hot chocolate |
| **Cold** | iced tea | lemonade |

Two choices, times two choices, is **four** answers.

A table makes sure you don't miss one.

<!-- Every box in the table becomes one branch. If a box is empty, you've found a bug before writing any code. Ask how many boxes there would be with three choices for each question. -->

---

## People don't type what you expect

```python
answer = "Hot"
print(answer == "hot")
print(answer.lower() == "hot")
```

```text
False
True
```

`.lower()` gives you the text in small letters, so `Hot`, `HOT`, and `hot` all match.

- **Show the choices** in the prompt.
- Use a last `else` for answers you didn't plan for.

<!-- lower isn't on the test list, but it saves people a lot of trouble on Program 2. It goes right after the input: input("Hot or cold? ").lower(). It doesn't fix extra spaces or misspellings. -->

---

<!-- _class: compact -->

## Turn the table into code

```python
if temp == "hot" and caffeine == "yes":
    drink = "coffee"
elif temp == "hot" and caffeine == "no":
    drink = "hot chocolate"
elif temp == "cold" and caffeine == "yes":
    drink = "iced tea"
elif temp == "cold" and caffeine == "no":
    drink = "lemonade"
else:
    drink = "water, because I didn't understand an answer"

print("Try", drink)
```

One branch for each box. One `print` at the end.

<!-- This is the middle of examples/drinks.py. Storing the answer in a variable and printing once means the message is only written in one place. The else catches typing mistakes. -->

---

<!-- _class: compact -->

## The same thing, nested

```python
if temp == "hot":
    if caffeine == "yes":
        drink = "coffee"
    else:
        drink = "hot chocolate"
else:
    if caffeine == "yes":
        drink = "iced tea"
    else:
        drink = "lemonade"

print("Try", drink)
```

Shorter, and it asks about `temp` only once. What does it say to someone who types **warm** and **no**?

<!-- Lemonade. Everything that isn't hot is treated as cold. The first version noticed the problem and this one doesn't. Checking for "cold" with elif, and adding an else, would fix it. This is examples/drinks_nested.py. -->

---

## Test every box

| Type | Should say |
| --- | --- |
| hot, yes | coffee |
| hot, no | hot chocolate |
| cold, yes | iced tea |
| cold, no | lemonade |
| warm, no | water, because... |

Running it **once** checks one branch. A mistake in any other one is still there.

<!-- Four boxes plus one bad answer is five tests. Make the table of tests from the plan and not from the code, or you'll test what you wrote and not what you meant. -->

---

<!-- _class: dark -->

## Getting started on Program 2

Pick a topic you like: food, movies, music, vacations.

| | Choice 1 | Choice 2 | Choice 3 |
| --- | --- | --- | --- |
| **Choice A** | | | |
| **Choice B** | | | |
| **Choice C** | | | |

Fill in all **nine** boxes on paper first. Then write the code, and test all nine.

<!-- Three choices for each of two questions. The assignment sheet has the vacation example. Remind them about the heading comment and at least two more comments, which are worth 20 points this time. The .py file goes to D2L. -->

---

## Your turn

```python
if member:
    if total > 50:
        print("Free shipping")
    else:
        print("Shipping is $3")
else:
    print("Shipping is $8")
```

1. What does a member pay to ship a $50 order?
2. What does someone who isn't a member pay to ship a $500 order?
3. Write the "Free shipping" test as **one** question, with `and`.

<!-- 1. 3 dollars, because 50 isn't more than 50. 2. 8 dollars. The total is never checked. 3. if member and total > 50: -->

---

<!-- _class: dark -->

## What to Remember

- An `if` can go **inside** another `if`. Indent once more.
- An `else` belongs to the `if` it **lines up** with.
- `and` can often do the same job as nesting.
- Make a **table** of every case before you write code.
- **Test every box**, and one wrong answer too.

Next: **Exam 1**. Then programs that repeat themselves.

<!-- If time is short, skip the nested version of the drinks program. Keep the two tables. The Test 1 topic list is in the week 5 folder. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
