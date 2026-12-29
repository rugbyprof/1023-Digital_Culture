# Test 2 Review

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 8**

This is a study guide for Test 2, on Python, loops, and functions. It follows the [Test 2 topic list](./CMPS_1023_Test_2_Topic_List.pdf). You'll need to **read** code and say what it does, and **write** code of your own.

The practice questions here were written for this page. They aren't the questions on the test.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [Reading code](#1-reading-code) | [HTML](./decks/1-reading-code.html) · [PDF](./decks/1-reading-code.pdf) · [source](./decks/1-reading-code.md) |
| 2 | [Loops](#2-loops) | [HTML](./decks/2-loops.html) · [PDF](./decks/2-loops.pdf) · [source](./decks/2-loops.md) |
| 3 | [Functions](#3-functions) | [HTML](./decks/3-functions.html) · [PDF](./decks/3-functions.pdf) · [source](./decks/3-functions.md) |

Some slides fill in a table one step at a time. Use the arrow keys to go forward or back. **Gold** is what's happening now.

## Can you do these?

Go down the list. If you aren't sure about one, follow the link.

| You should be able to | Go back to |
| --- | --- |
| Store a value with `=`, and change it | [Week 3, variables](../W03/README.md#2-variables-and-input) |
| Use `+` `-` `*` `/` `//` `%` `**` | [Week 3, math](../W03/README.md#3-doing-the-math) |
| Use `==` `!=` `<` `<=` `>` `>=`, and `and`, `or`, `not` | [Week 4, true or false](../W04/README.md#1-true-or-false) |
| Write `if`, `if` / `else`, and `if` / `elif` / `else` | [Week 4, decisions](../W04/README.md#2-making-decisions) |
| Use `range` with one, two, or three numbers | [Week 6, for and range](../W06/README.md#2-for-loops-and-range) |
| Write a `for` loop, and a `while` loop | [Week 6, while](../W06/README.md#1-while-loops) and [for](../W06/README.md#2-for-loops-and-range) |
| Say what a nested loop prints | [Week 6, nested loops](../W06/README.md#4-nested-loops) |
| Tell an argument from a parameter | [Week 7, parameters](../W07/README.md#2-parameters-and-arguments) |
| Tell a fruitful function from one that isn't, and call both | [Week 7, return](../W07/README.md#3-getting-an-answer-back) |

---

## 1. Reading code

Be the computer. Make a column for each variable and one for the screen, start at the top, and do **one line at a time**.

![A trace table. a goes from 7 to 10, b goes from 3 to 2, and the screen shows no.](./images/decide-3.svg)

Do what the code **says**, not what you think it's supposed to do.

| Operator | What it does | Example | Answer |
| :---: | --- | --- | --- |
| `/` | Divide, always a float | `10 / 5` | 2.0 |
| `//` | Divide, and round down | `17 // 5` | 3 |
| `%` | The remainder | `17 % 5` | 2 |
| `**` | Power | `5 ** 2` | 25 |

- Powers go first. Then `*` `/` `//` `%`, from left to right. Then `+` and `-`.
- `=` **stores** a value. `==` **asks** whether two values are equal.
- `and` needs both to be true. `or` needs at least one. `not` flips it.
- In an `if` / `elif` / `else` chain, only the **first** true one runs. Separate `if` statements are separate questions.

---

## 2. Loops

| Write | Get |
| --- | --- |
| `range(4)` | 0, 1, 2, 3 |
| `range(3, 7)` | 3, 4, 5, 6 |
| `range(2, 11, 3)` | 2, 5, 8 |
| `range(9, 0, -4)` | 9, 5, 1 |

`range` always stops **before** the stop number.

Use `for` when you know how many times. Use `while` when you're waiting for something to change. These two do the same thing:

```python
for i in range(2, 9, 2):
    print(i)
```

```python
i = 2
while i < 9:
    print(i)
    i += 2
```

To trace a loop, use one row for each time around, and write down the answer to the question:

![A trace table for a while loop. n goes 1, 5, 9, 13, and total goes 0, 1, 6, 15.](./images/while-4.svg)

In a nested loop, the inside loop goes **all the way through** each time the outside one goes around once:

![A trace table for a nested loop. i goes 0, 0, 1, 1, 2, 2. j goes 0, 1 each time.](./images/nested-2.svg)

---

## 3. Functions

![In def area(width, height), width and height are parameters. In size = area(4, 6), 4 and 6 are arguments. The 24 comes back and goes in size.](./images/words.svg)

| Word | What it means |
| --- | --- |
| **Argument** | A value or variable you pass to a function |
| **Parameter** | A variable that receives the value |
| **Fruitful function** | Returns a value with `return`. Call it as part of a line: `size = area(4, 6)` |
| **Non-fruitful function** | Doesn't return a value. Call it on a line by itself: `greet("Sam")` |

- Arguments and parameters are matched up in order. Their names don't have to match.
- `return` ends the function right away.
- Changing a parameter doesn't change the variable you passed in.
- If a function doesn't return anything, its value is `None`.

### When you write code

Look for the words that tell you what to write:

| The question says | So you write |
| --- | --- |
| "takes a price and a number" | Two parameters |
| "returns the total" | `return`, not `print` |
| "asks the user for" | `input()`, with `int()` or `float()` if it's a number |
| "5 times", or "from 1 to 20" | `for` and `range` |
| "until the user types" | `while` |

Then check your colons, your indenting, and that totals start **before** the loop.

---

## Practice test

Do it on paper first, without running anything. Then check your answers by typing the code in.

### Read it

1. What's in each one? `20 - 3 ** 2`, `19 // 4 * 2`, `6 % 10`, `8 / 4`
2. `p = 6` and `q = 10`. True or false? `p < q and q < 10`, `p == 6 or q == 6`, `not p > q`, `p % 2 == 0 and q % 4 != 0`
3. What does this print?

   ```python
   x = 9
   y = 2
   x = x % 5
   y = x ** y
   if y > 20:
       print("high")
   elif y > 10:
       print("middle")
   if x == 4:
       print("four")
   else:
       print("not four")
   ```

4. What does this print?

   ```python
   total = 0
   for i in range(4, 13, 4):
       total += i
       print(i, total)
   ```

5. How many times does this print `hi`? What's `k` at the end?

   ```python
   k = 1
   while k < 20:
       print("hi")
       k = k * 3
   ```

6. What does this print?

   ```python
   for a in range(2):
       for b in range(3, 0, -1):
           print(a * b, end=" ")
       print()
   ```

7. What does this print? Which function is fruitful? Name the parameters and arguments.

   ```python
   def cut(size, pieces):
       return size // pieces

   def label(n):
       print("Each one gets", n)

   friends = 4
   share = cut(30, friends)
   label(share)
   ```

8. What does this print?

   ```python
   def bump(n):
       n += 1
       return n

   n = 5
   bump(n)
   print(n)
   n = bump(n)
   print(n)
   ```

### Write it

9. Ask for a whole number. Print `even` or `odd`.
10. Use a `for` loop to print 50, 45, 40, and so on, down to 5.
11. Use a `while` loop to ask for numbers until the user types 0. Then print the total.
12. Use nested loops to print this:

    ```text
    1 2 3 4
    1 2 3 4
    1 2 3 4
    ```

13. Write a function, `shipping(weight)`, that returns 4 if the weight is under 5, 9 if it's from 5 to 20, and 15 if it's more than 20. Then write a line that calls it and prints the answer for a weight of 12.
14. Write a function, `repeat(word, times)`, that prints a word that many times, each on its own line. It doesn't return anything. Then call it.

<details>
<summary>Answers: read it</summary>

1. 11, 8, 6, and 2.0. The last one is a float because of the `/`.
2. `False`, `True`, `True`, `True`. In the first one, 10 isn't less than 10.
3. `x` is 4, and `y` is 16. It prints `middle` and `four`. The second `if` is a separate question.
4. `4 4`, then `8 12`, then `12 24`. 12 is included because the stop number is 13.
5. Three times. `k` goes 1, 3, 9, 27, so it's 27 at the end.
6. `0 0 0` on the first line, and `3 2 1` on the second.
7. `Each one gets 7`. `cut` is fruitful, and `label` isn't. The parameters are `size`, `pieces`, and `n`. The arguments are `30` and `friends`, and then `share`.
8. 5 and then 6. The first call returns 6, but nothing is done with it. The second call stores it.

</details>

<details>
<summary>Answers: write it</summary>

Yours can look different and still be right.

9. ```python
   n = int(input("Number: "))
   if n % 2 == 0:
       print("even")
   else:
       print("odd")
   ```

10. The stop number can be anything from 0 to 4.

    ```python
    for i in range(50, 0, -5):
        print(i)
    ```

11. Ask once before the loop, and again at the end of the block.

    ```python
    total = 0
    n = int(input("Number, or 0 to stop: "))
    while n != 0:
        total += n
        n = int(input("Number, or 0 to stop: "))
    print("Total:", total)
    ```

12. The last `print()` ends each row.

    ```python
    for row in range(3):
        for n in range(1, 5):
            print(n, end=" ")
        print()
    ```

13. It returns 9 for a weight of 12.

    ```python
    def shipping(weight):
        if weight < 5:
            return 4
        elif weight <= 20:
            return 9
        else:
            return 15

    print(shipping(12))
    ```

14. The call goes on a line by itself, because there's no answer to store.

    ```python
    def repeat(word, times):
        for i in range(times):
            print(word)

    repeat("Go", 3)
    ```

</details>

---

## Practice on a computer

[practice.py](./examples/practice.py) has five functions for you to finish. When you run it, it shows what each answer should be next to what you got. The answers are in [practice_answers.py](./examples/practice_answers.py).

There's also a `fix_me.py` with five mistakes to find in [week 3](../W03/examples/fix_me.py), [week 4](../W04/examples/fix_me.py), [week 6](../W06/examples/fix_me.py), and [week 7](../W07/examples/fix_me.py).

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all three decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
