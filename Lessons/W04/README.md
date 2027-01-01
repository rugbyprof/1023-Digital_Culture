# Logic and conditionals

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 4**

Last week's programs did the same thing every time. This week they make decisions. By the end, you'll be able to write a program that asks two questions and picks an answer based on both, which is what Program 2 needs.

You should already know [last week's lesson](../W03/README.md): printing, variables, `input()`, and `int()`.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [True or false?](#1-true-or-false) | [HTML](./decks/1-true-or-false.html) · [PDF](./decks/1-true-or-false.pdf) · [source](./decks/1-true-or-false.md) |
| 2 | [Making decisions](#2-making-decisions) | [HTML](./decks/2-if-statements.html) · [PDF](./decks/2-if-statements.pdf) · [source](./decks/2-if-statements.md) |
| 3 | [Two questions at once](#3-two-questions-at-once) | [HTML](./decks/3-two-questions.html) · [PDF](./decks/3-two-questions.pdf) · [source](./decks/3-two-questions.md) |

Some slides step through a program one line at a time. Use the arrow keys to go forward or back. **Gold** is the line running now, and **slanted blue** lines are the ones Python skips.

After this lesson you should be able to:

- compare two values, and say whether the result is `True` or `False`
- combine questions with `and`, `or`, and `not`
- use `if`, `elif`, and `else`, in the right order
- put one `if` inside another
- plan a program so that no case is missed, and test every one

---

## 1. True or false?

Something that comes out `True` or `False` is a **Boolean expression**.

| Operator | Asks | Example | Answer |
| :---: | --- | --- | --- |
| `==` | Are they equal? | `5 == 3` | False |
| `!=` | Are they different? | `5 != 3` | True |
| `<` | Is the left one smaller? | `5 < 3` | False |
| `>` | Is the left one bigger? | `5 > 3` | True |
| `<=` | Smaller, or equal? | `5 <= 5` | True |
| `>=` | Bigger, or equal? | `5 >= 5` | True |

One equals sign **stores**. Two equals signs **ask**. Some editors draw `!=` as one symbol, but you still type both characters.

Text has to match exactly, so `"Beach" == "beach"` is `False`. And `"5" == 5` is `False`, because one is text and the other is a number.

### and, or, not

| `a` | `b` | `a and b` | `a or b` |
| :---: | :---: | :---: | :---: |
| True | True | **True** | **True** |
| True | False | False | **True** |
| False | True | False | **True** |
| False | False | False | False |

`not` flips the answer: `not True` is `False`.

To check for a number in a range, use `and`:

![A number line with 13 through 19 marked, including both ends.](./images/range.svg)

`age >= 13 and age <= 19`

### Write the whole question both times

```python
day = "Monday"
print(day == "Saturday" or "Sunday")
```

```text
Sunday
```

This should have been `False`. Python read `"Sunday"` as a question by itself, and any text that isn't empty counts as true. Write `day == "Saturday" or day == "Sunday"`.

### What goes first

Math, then comparisons, then `not`, then `and`, then `or`. When you mix `and` with `or`, use parentheses.

### Stopping early

If the left side settles the answer, Python doesn't look at the right side. This is called **short-circuiting**. It lets you put a safety check first:

```python
people = 0
print(people != 0 and 60 / people > 20)
```

```text
False
```

`60 / 0` would be an error, but Python never gets to it.

---

## 2. Making decisions

```python
temp = 95

if temp > 90:
    print("Drink some water")
```

```text
Drink some water
```

End the `if` line with a **colon**, and **indent** what belongs to it by four spaces. If the answer is `False`, Python skips the indented part.

![The umbrella line is skipped. The screen shows Bye.](./images/rain-no-2.svg)

### else

`else` covers every other case. Exactly one of the two sides runs.

![If x % 2 == 0 is True, print even. If it is False, print odd. Then the paths join.](./images/fork.svg)

### elif

For more than two choices, add `elif`. Python starts at the top, runs the **first** match, and skips the rest.

![Everything after the B is skipped.](./images/grade-3.svg)

Put the hardest one to pass first. If this started with `score >= 70`, everyone from 70 to 100 would get a C.

If you use several separate `if`s, Python asks every one of them, and more than one can run.

### Error messages

| The last line says | Look for |
| --- | --- |
| `SyntaxError: expected ':'` | A missing colon, or a question after `else` |
| `SyntaxError: invalid syntax. Maybe you meant '=='` | One equals sign in a question |
| `IndentationError: expected an indented block` | Nothing indented under the `if` |
| `IndentationError: unindent does not match` | Lines that don't line up |
| `TypeError: '>=' not supported` | A missing `int()` around `input()` |

---

## 3. Two questions at once

Some questions only matter after another one:

![If you're hungry, ask about money. If you aren't, take a nap.](./images/tree.svg)

You can put one `if` inside another. That's called **nesting**. Each `else` belongs to the `if` it lines up with.

![The screen shows Eat at home.](./images/nested-2.svg)

Often `and` does the same job: `if hungry and money:`.

### Plan with a table

This table is a plan for a program that recommends a drink:

| | Caffeine | No caffeine |
| --- | --- | --- |
| **Hot** | coffee | hot chocolate |
| **Cold** | iced tea | lemonade |

Each box becomes one branch of the program, and one test. The code is written two ways: with `and` in [drinks.py](./examples/drinks.py), and nested in [drinks_nested.py](./examples/drinks_nested.py).

People type `Hot` and `HOT` as well as `hot`. Put `.lower()` after `input()` to get small letters: `input("Hot or cold? ").lower()`. Use a last `else` for answers you didn't plan for.

---

## The example programs

| File | What it shows |
| --- | --- |
| [true_or_false.py](./examples/true_or_false.py) | Comparisons, `and`, and `or` |
| [even_or_odd.py](./examples/even_or_odd.py) | `if` and `else` |
| [grades.py](./examples/grades.py) | `elif`, in the right order |
| [drinks.py](./examples/drinks.py) | Two questions, using `and` |
| [drinks_nested.py](./examples/drinks_nested.py) | The same thing, nested |
| [fix_me.py](./examples/fix_me.py) | **Five mistakes for you to find** |

---

## Practice

1. `temp = 75` and `sunny = False`. What's each one? `temp > 75`, `temp >= 75`, `temp > 70 and sunny`, `temp > 70 or sunny`, `not sunny`
2. Write each one in Python: `n` is even and more than 100. `age` is under 12 or at least 65.
3. What's `not 2 > 1 or 3 == 3 and 5 != 5`?
4. What does this print when `n` is 5? 10? 20?

   ```python
   if n > 10:
       print("big")
   elif n > 5:
       print("medium")
   else:
       print("small")
   print("done")
   ```

5. This always says "Weekend!" Why?

   ```python
   day = input("Day: ")
   if day == "Saturday" or "Sunday":
       print("Weekend!")
   ```

6. In [drinks_nested.py](./examples/drinks_nested.py), what does someone get for `warm` and `no`? What about in [drinks.py](./examples/drinks.py)?
7. Write a program that asks for a temperature, and prints "hot" above 85, "cold" below 50, and "nice" for everything else. Which numbers should you test?
8. Find the five mistakes in [fix_me.py](./examples/fix_me.py).

<details>
<summary>Answers</summary>

1. `False`, `True`, `False`, `True`, `True`.
2. `n % 2 == 0 and n > 100`. `age < 12 or age >= 65`.
3. `False`. The comparisons give `not True or True and False`, then `False or False`.
4. 5: small, done. 10: medium, done. 20: big, done.
5. `"Sunday"` by itself counts as true. Write `day == "Saturday" or day == "Sunday"`.
6. Nested: lemonade, because everything that isn't hot is treated as cold. The other one says water, because its last `else` catches answers it doesn't know.
7. One way is below. Test 85 and 50, which are both nice, and also 86 and 49.

   ```python
   temp = int(input("Temperature: "))
   if temp > 85:
       print("hot")
   elif temp < 50:
       print("cold")
   else:
       print("nice")
   ```

8. The input isn't converted with `int()`. The `if` line has no colon. The line under `elif` isn't indented. `age <= 12` should be `age < 12`, because a 12-year-old isn't under 12. And `age > 65` should be `age >= 65`.

</details>

---

## Program 2

The assignment is in [1023_Program_2_Spring_27.pdf](./1023_Program_2_Spring_27.pdf). Pick a topic you like, and draw a table with three choices across and three down. Fill in all nine boxes before you write any code. When it's done, test all nine.

**Next week:** Exam 1. Use the [topic list](../W05/CMPS_1023_Test_1_Topic_List.pdf) to study.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all three decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).

These slides are based on Mika Morgan's *Python Logic & Conditionals* slides from Fall 2026.
