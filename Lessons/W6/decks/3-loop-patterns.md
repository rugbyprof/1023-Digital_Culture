---
marp: true
theme: msu
size: 16:9
paginate: true
title: Loops that remember
description: Counting, adding up, finding the biggest, and stopping on a signal.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / LOOPS 3 OF 4

## Loops that remember

Four small patterns do most of the work in real programs.

<!-- Third of four. These patterns are the parts that Program 3 is made from. The complete example here uses numbers, so the word version is left for the students. -->

---

## Four patterns

| Pattern | Answers | Before the loop | In the loop |
| --- | --- | --- | --- |
| **Counter** | How many? | `count = 0` | `count += 1` |
| **Running total** | How much? | `total = 0` | `total += n` |
| **Best so far** | Which is biggest? | a value to beat | `if` it's better, keep it |
| **Sentinel** | When do I stop? | read the first one | read the next one |

They all have the same shape: set something up **before** the loop, and change it **inside**.

<!-- The running total variable is also called an accumulator. We take these one at a time and then put them together. -->

---

## Count things

```python
count = 0

for n in [4, 7, 10, 3, 8]:
    if n % 2 == 0:
        count += 1

print("Even numbers:", count)
```

```text
Even numbers: 3
```

Start at 0, because we haven't found any yet. Add 1 each time we do.

What if `count = 0` were **inside** the loop?

<!-- It would go back to 0 every time around, and the answer would be 1, because the last number, 8, is even. To count everything, leave out the if. -->

---

<!-- _class: walk -->

## Add things up

![total is 0.](../images/total-0.svg)

Start with nothing.

<!-- Ask for the new total before each slide. -->

---

<!-- _class: walk -->

## Add things up

![total is 5, n is 5.](../images/total-1.svg)

Look up 0, add 5, and store 5.

<!-- This is the combined assignment from week 3. -->

---

<!-- _class: walk -->

## Add things up

![total is 13, n is 8.](../images/total-2.svg)

Look up 5, add 8, and store 13.

<!-- n gets replaced each time. total keeps growing. -->

---

<!-- _class: walk -->

## Add things up

![total is 15, n is 2.](../images/total-3.svg)

Look up 13, add 2, and store 15.

<!-- That was the last item. -->

---

<!-- _class: walk -->

## Add things up

![The screen shows 15.](../images/total-4.svg)

Print it **after** the loop. If you indent that line, you see every step.

<!-- Indenting it is a good way to debug. Avoid calling the variable sum, because Python already has a function with that name. The older slides used it. -->

---

<!-- _class: walk -->

## Find the biggest

![biggest is 0.](../images/biggest-0.svg)

Remember the **best one so far**. Every score will beat 0.

<!-- How would you find the tallest person in a line, if you could only look at one at a time? You would remember the tallest so far. -->

---

<!-- _class: walk -->

## Find the biggest

![s is 72. s > biggest is True. biggest is 72.](../images/biggest-1.svg)

72 beats 0, so keep it.

<!-- The if decides whether to keep the new one. -->

---

<!-- _class: walk -->

## Find the biggest

![s is 95. s > biggest is True. biggest is 95.](../images/biggest-2.svg)

95 beats 72. The 72 is gone.

<!-- We only ever remember one. -->

---

<!-- _class: walk -->

## Find the biggest

![s is 88. s > biggest is False. biggest is still 95.](../images/biggest-3.svg)

88 doesn't beat 95, so **nothing changes**.

<!-- This is the step people get wrong if they leave out the if. -->

---

<!-- _class: walk -->

## Find the biggest

![The screen shows 95.](../images/biggest-4.svg)

What would you change to find the **smallest**?

<!-- Two things: use < in the question, and start with something large. Starting at 0 would never work, because no score is below 0. Another way is to start with the first item. Leave this open, since Program 3 asks for both. -->

---

## Stop on a signal

Sometimes nobody knows how many values are coming. So agree on a value that means **"I'm done."**

```text
Score, or -1 to stop: 72
Score, or -1 to stop: 95
Score, or -1 to stop: -1
```

That value is called a **sentinel**.

Pick something that could **never be real data**. Why not use 0 for test scores?

<!-- Because somebody could really get a 0. -1 is safe, since scores are never negative. For names, an empty line or the word quit works. -->

---

<!-- _class: compact -->

## Read, then check

```python
total = 0

score = int(input("Score, or -1 to stop: "))

while score != -1:
    total += score
    score = int(input("Score, or -1 to stop: "))

print("Total:", total)
```

There are **two** `input` lines: one before the loop, and one at the **bottom**.

The sentinel gets checked before it's added, so -1 never ends up in the total.

<!-- Run it with 72, 95, -1: the total is 167. If you only read at the top of the loop, the -1 gets added and you get 166. Ask what happens if you type -1 right away: total is 0, and the loop never runs. -->

---

<!-- _class: compact -->

## Put them together

```python
count = 0
total = 0
highest = 0
score = int(input("Score, or -1 to stop: "))
while score != -1:
    count += 1
    total += score
    if score > highest:
        highest = score
    score = int(input("Score, or -1 to stop: "))
print("Average:", round(total / count, 1))
print("Highest:", highest)
```

Can you find all four patterns? What goes wrong if they type -1 **first**?

<!-- count is 0, so total / count is a ZeroDivisionError. examples/scores.py checks for that with an if. With 72, 95, 88 the average is 85.0 and the highest is 95. -->

---

<!-- _class: dark -->

## Getting started on Program 3

Don't write it all at once. Get each step **working** before the next.

1. Read a sentence, and print each word on its own line.
2. **Count** the words.
3. Find the **longest** word. Then the **shortest**.
4. Put it all in a loop that **asks to go again**.

You've seen a pattern for every step. Which one goes with each?

<!-- 1 is for with split, in deck 2. 2 is the counter. 3 is best so far, comparing len. 4 is the go-again loop from deck 1. Don't show the code for step 3. A good hint: you need to remember the word, and compare lengths. Also ask what has to be reset to its starting value for each new sentence. -->

---

## Test it with sentences that are hard

| Try | Why |
| --- | --- |
| `Sally sells seashells` | An ordinary one |
| `Hello` | One word is the longest **and** the shortest |
| `I am here now` | The shortest one is **first** |
| `we go up` | They're all the same length |
| A second sentence | Does the count start over? |

Work out each answer **before** you run it.

<!-- For ties, the assignment accepts any of them. The last row catches the most common bug: the counter and the longest word are left over from the first sentence because they were set before the outside loop. -->

---

## Your turn

What does this print?

```python
count = 0
total = 0
for n in range(1, 6):
    if n > 2:
        count += 1
        total += n
print(count, total)
```

Then write a program that asks for **five** prices, and prints the total and the **lowest** price.

<!-- 3 12, from 3, 4, and 5. The program: for i in range(5), read a float, add it to the total, and keep the lowest so far. Starting the lowest at 0 is the trap. Start with a very large number, or with the first price. -->

---

<!-- _class: dark -->

## What to Remember

- Set it up **before** the loop. Change it **inside**. Print it **after**.
- **Counter:** start at 0, add 1.
- **Running total:** start at 0, add the value.
- **Best so far:** keep the new one only if it's better.
- **Sentinel:** a value that means stop, and can't be real data.

Next: a loop **inside** a loop.

<!-- If time is short, skip the counting slide. Keep best so far, and the Program 3 steps. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
