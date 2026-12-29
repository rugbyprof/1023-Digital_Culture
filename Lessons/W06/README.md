# Loops

**CMPS 1023 · The Digital Culture · Midwestern State University · Weeks 6 and 7**

A loop lets a program do something many times without you writing it many times. By the end, you'll be able to go through a sentence word by word, keep track of what you find, and let the user go again, which is what Program 3 needs.

You should already know [`if`, `elif`, and `else`](../W04/README.md), and [variables and `input()`](../W03/README.md).

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [While loops](#1-while-loops) | [HTML](./decks/1-while.html) · [PDF](./decks/1-while.pdf) · [source](./decks/1-while.md) |
| 2 | [For loops and range](#2-for-loops-and-range) | [HTML](./decks/2-for-and-range.html) · [PDF](./decks/2-for-and-range.pdf) · [source](./decks/2-for-and-range.md) |
| 3 | [Loops that remember](#3-loops-that-remember) | [HTML](./decks/3-loop-patterns.html) · [PDF](./decks/3-loop-patterns.pdf) · [source](./decks/3-loop-patterns.md) |
| 4 | [Nested loops](#4-nested-loops) | [HTML](./decks/4-nested-loops.html) · [PDF](./decks/4-nested-loops.pdf) · [source](./decks/4-nested-loops.md) |

Some slides step through a program one line at a time. Use the arrow keys to go forward or back. **Gold** is the line running now, and the value that just changed.

After this lesson you should be able to:

- write a `while` loop that starts, stops, and changes at the right time
- use `range` with one, two, or three numbers
- go through a list, or the words in a sentence
- count, add up, and find the biggest or smallest
- keep asking until the user gives a good answer, or wants to stop
- work out what one loop inside another will print

---

## 1. While loops

`if` asks a question once. `while` asks, does the block, and **asks again**, until the answer is `False`.

![Ask whether x <= 3. If True, do the block and change x, then ask again. If False, go on.](./images/loop.svg)

Every `while` loop needs three things:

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

If nothing changes, the loop never ends. That's an **infinite loop**. Save your code before you run a new loop, because in some online editors, including GLIDE, the page can freeze and you'd have to close it.

### Ask until it's right

```python
x = int(input("Number from 1 to 100: "))

while x < 1 or x > 100:
    print("That's not from 1 to 100.")
    x = int(input("Try again: "))
```

This is **input validation**. A good answer skips the loop.

### Ask to go again

```python
again = "yes"

while again == "yes":
    print("Knock knock.")
    again = input("Another one? yes or no: ").lower()
```

---

## 2. For loops and range

When you know how many times, use `for`. It takes care of the counting.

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

![range(5) gives 0 to 4. range(2, 6) gives 2 to 5. range(1, 10, 3) gives 1, 4, 7.](./images/range.svg)

`range` always stops **before** the end number.

| Write | Get |
| --- | --- |
| `range(5)` | 0, 1, 2, 3, 4 |
| `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(0, 10, 2)` | 0, 2, 4, 6, 8 |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1 |

### Lists and sentences

`for` can also go through a list, such as `["cat", "dog", "fish"]`. `.split()` turns a sentence into a list of words, and `len()` tells you how long something is:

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

### Which loop?

Use `for` when you know how many times, or you're going through a list. Use `while` when you're waiting for something to happen, such as a good answer.

### Error messages

| The last line says | Look for |
| --- | --- |
| `SyntaxError: expected ':'` | A missing colon |
| `'int' object is not iterable` | `for i in 5`, without `range` |
| `'str' object cannot be interpreted as an integer` | A missing `int()` around `input()` |

---

## 3. Loops that remember

| Pattern | Answers | Before the loop | In the loop |
| --- | --- | --- | --- |
| **Counter** | How many? | `count = 0` | `count += 1` |
| **Running total** | How much? | `total = 0` | `total += n` |
| **Best so far** | Which is biggest? | a value to beat | `if` it's better, keep it |
| **Sentinel** | When do I stop? | read the first one | read the next one |

Set it up **before** the loop, change it **inside**, and print it **after**.

Here's best so far. 88 doesn't beat 95, so nothing changes:

![s is 88. s > biggest is False. biggest is still 95.](./images/biggest-3.svg)

A **sentinel** is a value that means "I'm done," such as -1 for test scores. Pick something that could never be real data. Read the first value before the loop, and the next one at the bottom of the loop:

```python
total = 0
score = int(input("Score, or -1 to stop: "))

while score != -1:
    total += score
    score = int(input("Score, or -1 to stop: "))

print("Total:", total)
```

[scores.py](./examples/scores.py) uses all four patterns.

---

## 4. Nested loops

A loop can go inside another loop. The inside one runs **all the way through** for each trip of the outside one.

```python
for i in range(1, 3):            # each row
    for j in range(1, 4):        # each column in that row
        print(i * j, end=" ")
    print()                      # end the row
```

![i is 2, j is 3. The second row shows 2 4 6.](./images/nested-6.svg)

`end=" "` stays on the same line. `print()` by itself ends it. The inside block runs 2 × 3 = 6 times.

---

## The example programs

| File | What it shows |
| --- | --- |
| [countdown.py](./examples/countdown.py) | A `while` loop that counts down |
| [valid_number.py](./examples/valid_number.py) | Asking until the answer is good |
| [squares.py](./examples/squares.py) | `for` and `range`, as high as the user wants |
| [words.py](./examples/words.py) | Going through a sentence |
| [scores.py](./examples/scores.py) | Counter, total, highest, and a sentinel |
| [times_table.py](./examples/times_table.py) | One loop inside another |
| [fix_me.py](./examples/fix_me.py) | **Five mistakes for you to find** |

---

## Practice

1. What does this print?

   ```python
   n = 10
   while n > 0:
       print(n)
       n -= 3
   print("n is", n)
   ```

2. What numbers do you get? `range(4)`, `range(3, 15, 4)`, `range(10, 0, -2)`, `range(6, 2)`
3. Write a `range` for each: 1 through 10. 0, 5, 10, 15, 20. 10 down to 1.
4. What does this print?

   ```python
   count = 0
   total = 0
   for n in range(1, 6):
       if n > 2:
           count += 1
           total += n
   print(count, total)
   ```

5. Why does this never end?

   ```python
   x = 1
   while x <= 5:
       print(x)
   x += 1
   ```

6. How many stars does this print, and in what shape?

   ```python
   for row in range(1, 5):
       for star in range(row):
           print("*", end="")
       print()
   ```

7. Write a program that asks for five prices, and prints the total and the lowest price.
8. Find the five mistakes in [fix_me.py](./examples/fix_me.py).

<details>
<summary>Answers</summary>

1. 10, 7, 4, 1, and then `n is -2`.
2. 0, 1, 2, 3. Then 3, 7, 11. Then 10, 8, 6, 4, 2. The last one is empty, because it starts past the end.
3. `range(1, 11)`, `range(0, 21, 5)`, `range(10, 0, -1)`.
4. `3 12`. It counts and adds 3, 4, and 5.
5. `x += 1` isn't indented, so it isn't in the loop, and `x` stays 1.
6. 10 stars, in rows of 1, 2, 3, and 4.
7. One way is below. Starting `lowest` at 0 wouldn't work, because no price is below 0.

   ```python
   total = 0
   lowest = 1000000
   for i in range(5):
       price = float(input("Price: "))
       total += price
       if price < lowest:
           lowest = price
   print("Total:", round(total, 2))
   print("Lowest:", lowest)
   ```

8. The `for` line has no colon. `range(1, 5)` is only four scores, so use `range(5)` or `range(1, 6)`. The input needs `int()`. `total = score` should be `total += score`. And the last `print` shouldn't be indented, because it should run once, after the loop.

</details>

---

## Program 3

The assignment is in [CMPS_1023_Program_3,_Fall_23.pdf](<./CMPS_1023_Program_3,_Fall_23.pdf>). Build it one step at a time, and get each step working before the next:

1. Read a sentence, and print each word on its own line.
2. Count the words.
3. Find the longest word, and then the shortest.
4. Put it all in a loop that asks to go again.

Test it with a one-word sentence, with a sentence whose shortest word is first, and with two sentences in a row.

**Next:** functions. The [Test 2 topic list](../W08/CMPS_1023_Test_2_Topic_List.pdf) covers loops and functions together.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all four decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).

These slides are based on the older *Python Loops* slides for this course.
