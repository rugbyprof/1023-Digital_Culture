---
marp: true
theme: msu
size: 16:9
paginate: true
title: For loops and range
description: Repeating a set number of times, and going through a list or some text.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / LOOPS 2 OF 4

## For loops and range

When you know how many times, there's an easier way.

<!-- Second of four. range with one, two, and three numbers is on the Test 2 topic list. Going through a list of words is what Program 3 needs. -->

---

## Python can do the counting

```python
for i in range(3):
    print("Lap", i)
print("Finished")
```

```text
Lap 0
Lap 1
Lap 2
Finished
```

Read it as "for each number in this range, do the block."

There's no start line and no change line. `for` takes care of `i`.

<!-- i is a normal variable, and you can name it anything. i is short for index, and people use it out of habit. It can't run forever, which is a good reason to prefer it. -->

---

<!-- _class: walk -->

## Three laps

![i is 0. The screen shows Lap 0.](../images/for-0.svg)

The first time, `i` is **0**. Python starts counting at zero.

<!-- One slide for each time around. Many programming languages count from zero. -->

---

<!-- _class: walk -->

## Three laps

![i is 1.](../images/for-1.svg)

Back to the top. `i` gets the next number.

<!-- Nobody wrote i += 1. The for line does it. -->

---

<!-- _class: walk -->

## Three laps

![i is 2.](../images/for-2.svg)

And the next. That makes three times.

<!-- 0, 1, 2 is three numbers. -->

---

<!-- _class: walk -->

## Three laps

![The screen shows Finished.](../images/for-3.svg)

No numbers left, so go on. `i` **never got to 3**.

<!-- If you print i after the loop, it is still 2. With the while loop in deck 1, x ended at 4. -->

---

<!-- _class: walk -->

## Three ways to use range

![range(5) gives 0 to 4. range(2, 6) gives 2 to 5. range(1, 10, 3) gives 1, 4, 7.](../images/range.svg)

- `range(end)` starts at 0.
- `range(start, end)` starts where you say.
- `range(start, end, step)` counts by the step.

It always **stops before the end**. That's the dashed box.

<!-- Ask why 10 is not in the last one: it would be the next number, 7 + 3, but it's the end. range(5) gives five numbers, which is why stopping early is handy. -->

---

## Counting down, and other tricks

| Write | Get |
| --- | --- |
| `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(0, 10, 2)` | 0, 2, 4, 6, 8 |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1 |
| `range(5, 0)` | nothing at all |

To go down, the step has to be **negative**.

Want to see them all? Try `print(list(range(1, 6)))`.

<!-- Cover the right column and have them predict. The last one starts past the end, so there's nothing to do, and there's no error message. To include 10 in the second one, write range(0, 11, 2). -->

---

<!-- _class: dark -->

## Fill in the range

1. Print 1 through 10.
2. Print 0, 5, 10, 15, 20.
3. Print 10 down to 1.
4. Say "hello" 7 times.

<!-- 1. range(1, 11). 2. range(0, 21, 5), and any end from 21 to 25 works. 3. range(10, 0, -1). 4. range(7). -->

---

<!-- _class: compact -->

## Let the user decide how many

```python
limit = int(input("How high? "))

for num in range(1, limit + 1):
    print(num, "squared is", num * num)
```

```text
How high? 4
1 squared is 1
2 squared is 4
3 squared is 9
4 squared is 16
```

Why `limit + 1`?

<!-- Because range stops before the end. With just limit, the 4 would be missing. This is examples/squares.py. -->

---

## It works on lists, too

```python
for pet in ["cat", "dog", "fish"]:
    print("I have a", pet)
```

```text
I have a cat
I have a dog
I have a fish
```

A **list** is several values in order, inside square brackets `[ ]`.

Each time around, `pet` is the **next one**. You don't need any numbers.

<!-- Pick a name that says what one item is. for pet in, for word in, for score in. Lists can do a lot more, but this is all we need here. -->

---

## And on a sentence

```python
sentence = "I like big pancakes"

for word in sentence.split():
    print(word, len(word))
```

```text
I 1
like 4
big 3
pancakes 8
```

- `.split()` breaks text into a **list of words**, wherever there's a space.
- `len()` tells you **how long** something is.

<!-- Program 3 uses both of these. Take out .split() and run it: the loop goes one letter at a time, which is what for does with plain text. Punctuation stays with its word, so "pancakes!" is 9 long. This is examples/words.py. -->

---

## Which loop?

| Use `for` when | Use `while` when |
| --- | --- |
| You know how many times | You **don't** know how many times |
| You're going through a list | You're waiting for something to happen |
| 10 laps, every word, each day | Until it's valid, until they quit |

Either one can usually do the job. If `for` fits, it's **shorter** and it can't get stuck.

<!-- Ask which one for: guess the password (while), print a calendar month (for), read a menu choice until they pick quit (while), add up a list of prices (for). -->

---

<!-- _class: compact -->

## When it doesn't run

| The last line says | Look for |
| --- | --- |
| `SyntaxError: expected ':'` | A missing colon |
| `'int' object is not iterable` | `for i in 5`, without `range` |
| `'str' object cannot be interpreted as an integer` | A missing `int()` around `input()` |

And two with **no** error message:

- It stops one too soon. Remember that `range` leaves out the end.
- It prints too many times. Check whether that `print` should be indented.

<!-- Iterable means something you can go through one item at a time. A list is, a range is, and a single number isn't. -->

---

## Your turn

What does each one print?

```python
for i in range(3, 15, 4):
    print(i)
```

```python
for i in range(4):
    print("hi")
print("bye")
```

Then write a program that asks for a word, and prints it as many times as it has **letters**.

<!-- 3, 7, 11. Then hi four times and bye once. The program: word = input("Word: "), for i in range(len(word)):, print(word). for letter in word: works too. -->

---

<!-- _class: dark -->

## What to Remember

- `for` goes through a range, a list, or text, **one at a time**.
- `range(5)` is **0 to 4**. It stops **before** the end.
- `range(start, end, step)` can count by twos, or down.
- `.split()` makes a **list of words**. `len()` tells how long.
- Know how many? `for`. Don't know? `while`.

Next: loops that **remember** things.

<!-- If time is short, skip Let the user decide. Keep the sentence slide, because Program 3 depends on it. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
