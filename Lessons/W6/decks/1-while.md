---
marp: true
theme: msu
size: 16:9
paginate: true
title: While loops
description: Repeating something for as long as a question stays true.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / LOOPS 1 OF 4

## While loops

Computers don't get bored. Let's use that.

<!-- First of four short decks. Decks 1 to 3 are for week 6 and cover what Program 3 needs. Deck 4, nested loops, fits with Loops, extended in week 7. -->

---

## Do it again

```python
print("I will not text in class.")
print("I will not text in class.")
print("I will not text in class.")
```

Now do it 500 times.

A **loop** is a part of a program that can run more than once. Each time around is called an **iteration**.

Python has two kinds: `while` and `for`.

<!-- Copying the line 500 times would work, and then somebody asks you to change the message. Ask where they've seen repetition in software: a feed that keeps loading, an alarm that keeps ringing until you stop it. -->

---

## You already know most of it

```python
if x <= 3:
    print(x)
```

```python
while x <= 3:
    print(x)
    x += 1
```

- `if` asks **once**.
- `while` asks, does the block, and then **asks again**.

It stops when the answer is `False`. The colon and the indenting work the same way as before.

<!-- Everything from last week still works in the condition: comparisons, and, or, not. x += 1 is short for x = x + 1. -->

---

<!-- _class: walk -->

## Around and around

![Ask whether x <= 3. If True, do the block and change x, then ask again. If False, go on.](../images/loop.svg)

If the answer is `False` the very first time, the block **never runs**.

<!-- Trace it with a finger. The question gets asked one more time than the block runs, because the last answer is False. -->

---

<!-- _class: walk -->

## Count to three

![x is 1.](../images/while-0.svg)

**Start:** give `x` its first value, before the loop.

<!-- Step through with the arrow keys. Ask for the next line each time. -->

---

<!-- _class: walk -->

## Count to three

![x is 1. x <= 3 is True.](../images/while-1.svg)

**Ask:** is 1 at most 3? Yes, so go in.

<!-- The question comes before the block, every time. -->

---

<!-- _class: walk -->

## Count to three

![The screen shows 1.](../images/while-2.svg)

Do the block. Print `x`.

<!-- One more line in the block. -->

---

<!-- _class: walk -->

## Count to three

![x is 2.](../images/while-3.svg)

**Change:** `x` goes up by 1. Where does Python go next?

<!-- Back up to the while line, not down to print Done. Done is not indented, so it has to wait. -->

---

<!-- _class: walk -->

## Count to three

![x is 2. x <= 3 is True.](../images/while-4.svg)

Back to the top, to ask **again**. Is 2 at most 3? Yes.

<!-- That was one full iteration. -->

---

<!-- _class: walk -->

## Count to three

![x is 3. The screen shows 1 and 2.](../images/while-5.svg)

Print 2, and change `x` to 3.

<!-- This slide and the next each jump ahead by a whole trip. -->

---

<!-- _class: walk -->

## Count to three

![x is 4. The screen shows 1, 2, 3.](../images/while-6.svg)

Is 3 at most 3? Yes. Print 3, and change `x` to 4.

<!-- 3 is right on the line, so check it. With < in place of <=, we would have stopped at 2. -->

---

<!-- _class: walk -->

## Count to three

![x is 4. x <= 3 is False.](../images/while-7.svg)

Is 4 at most 3? **No.** The loop is over.

<!-- x is 4 now, and not 3. That surprises people, and it shows up on tests. -->

---

<!-- _class: walk -->

## Count to three

![The screen shows 1, 2, 3, Done.](../images/while-8.svg)

Go on with the rest of the program.

<!-- Three iterations, and four questions. -->

---

## Every while loop needs three things

```python
n = 3                # 1. start
while n > 0:         # 2. ask
    print(n)
    n -= 1           # 3. change
print("Liftoff!")
```

```text
3
2
1
Liftoff!
```

The variable in the question is the **loop control variable**. Here it's `n`.

<!-- If a loop misbehaves, check these three in order. This one counts down, so the change is minus. examples/countdown.py asks the user where to start. -->

---

<!-- _class: compact -->

## The loop that never ends

```python
x = 1
while x <= 5:
    print(x)
```

What does this print?

It's an **infinite loop**. Nothing changes `x`, so the answer is always `True`.

- Look for a **Stop** button, or press **Ctrl + C** in IDLE.
- GLIDE has no Stop button. The page can freeze, and you'd have to close it.

> Save your code before you run a new loop.

<!-- It prints 1 forever. Everyone writes one of these sooner or later. Ask for the fix: x += 1, indented inside the loop. Putting x += 1 after the loop, not indented, doesn't help. Don't run this one live in GLIDE. -->

---

<!-- _class: dark -->

## How many times?

Each loop prints `x`, and then changes it.

| | Start | Question | Change |
| :---: | --- | --- | --- |
| 1 | `x = 1` | `while x < 5:` | `x += 1` |
| 2 | `x = 0` | `while x <= 5:` | `x += 1` |
| 3 | `x = 10` | `while x < 5:` | `x += 1` |
| 4 | `x = 10` | `while x > 5:` | `x += 1` |

<!-- 1. Four times: 1 2 3 4. 2. Six times: 0 through 5. 3. Never, because 10 is not less than 5. 4. Forever, because x only gets bigger. Being off by one is the most common loop mistake there is. Check the first and last trips by hand. -->

---

<!-- _class: compact -->

## Ask until the answer makes sense

```python
x = int(input("Number from 1 to 100: "))

while x < 1 or x > 100:
    print("That's not from 1 to 100.")
    x = int(input("Try again: "))

print("Thanks! You picked", x)
```

This is called **input validation**. A good answer skips the loop. A bad one gets in, and can't get out until it's fixed.

Why `or`, and not `and`?

<!-- No number is below 1 and above 100 at the same time, so with and the loop would never run. The input inside the loop is the change step. This is examples/valid_number.py. It still stops with a ValueError if somebody types a word. -->

---

## Ask to go again

```python
again = "yes"

while again == "yes":
    print("Knock knock.")
    again = input("Another one? yes or no: ").lower()

print("Bye!")
```

- **Start** with `"yes"`, so the loop runs the first time.
- **Ask** whether to go on.
- **Change** `again` at the **bottom** of the loop.

Whatever you want repeated goes in the middle.

<!-- Program 3 needs a loop like this around everything else. A common mistake is putting the question outside the loop, which makes it infinite. lower is from last week, so Yes works too. Any answer other than yes ends it. -->

---

## Your turn

1. What does this print?

```python
n = 10
while n > 0:
    print(n)
    n -= 3
print("n is", n)
```

2. What if the loop said `n += 3`, not `n -= 3`?
3. Write a loop that prints 2, 4, 6, 8, 10.

<!-- 1. 10, 7, 4, 1, n is -2. 2. It never ends, since n only gets bigger. 3. n = 2, while n <= 10, print n, n += 2. -->

---

<!-- _class: dark -->

## What to Remember

- `while` repeats as long as the answer is **True**.
- Every loop needs a **start**, a **question**, and a **change**.
- No change means an **infinite loop**.
- Check the **first** and **last** trips by hand.
- To get good input, **keep asking** until it's right.

Next: when you know **how many times**.

<!-- If time is short, skip a few of the counting slides. Keep the infinite loop. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
