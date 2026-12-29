# Functions

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 7**

You've been using functions such as `print` and `len` for weeks. Now you'll write your own. Functions let you name a set of steps, use it as often as you like, and build a program out of small pieces.

You should already know [loops](../W06/README.md), [conditionals](../W04/README.md), and [variables](../W03/README.md). If you're finishing nested loops this week, they're in [part 4 of the loops lesson](../W06/README.md#4-nested-loops).

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [Writing functions](#1-writing-functions) | [HTML](./decks/1-writing-functions.html) · [PDF](./decks/1-writing-functions.pdf) · [source](./decks/1-writing-functions.md) |
| 2 | [Parameters and arguments](#2-parameters-and-arguments) | [HTML](./decks/2-parameters.html) · [PDF](./decks/2-parameters.pdf) · [source](./decks/2-parameters.md) |
| 3 | [Getting an answer back](#3-getting-an-answer-back) | [HTML](./decks/3-return.html) · [PDF](./decks/3-return.pdf) · [source](./decks/3-return.md) |

Some slides step through a program one line at a time. Use the arrow keys to go forward or back. **Gold** is the line running now, and the **dashed box** is a function's own memory.

After this lesson you should be able to:

- define a function, and call it
- say which line runs next when a function is called, and when it ends
- tell a parameter from an argument
- write functions that return a value, and functions that don't
- explain the difference between `print` and `return`
- split a program into functions that each do one job

---

## 1. Writing functions

```python
def print_lyrics():
    print("Twinkle, twinkle, little star,")
    print("How I wonder what you are.")

print_lyrics()
```

```text
Twinkle, twinkle, little star,
How I wonder what you are.
```

The `def` part **defines** the function. Python remembers it, but doesn't run it. The last line **calls** it, and that's when the steps happen.

When Python reaches a call, it jumps to the function, does the steps, and comes **back** to where it was.

![The screen shows Start, Hello, Welcome, End.](./images/call-5.svg)

- The name in the call has to match exactly, and it needs the `()`.
- Define a function **above** the place where you call it.
- A call can go in a loop, in an `if`, or inside another function.

### Tools that come with Python

`len`, `int`, `round`, `max`, and `min` are always there. For others, use `import`:

```python
import math

print(math.sqrt(49))
print(math.pi)
```

```text
7.0
3.141592653589793
```

---

## 2. Parameters and arguments

```python
def greet(name):
    print("Hi,", name)

greet("Ana")
greet("Ben")
```

```text
Hi, Ana
Hi, Ben
```

| Word | Where it is | Here |
| --- | --- | --- |
| **Parameter** | In the `def` line. The blank | `name` |
| **Argument** | In the call. What you fill in | `"Ana"` |

If there's more than one, they're matched up **in order**. An argument can be a value, a variable, or some math. Python works it out first, and hands over the value.

### Local variables

A function has its own memory while it runs:

![Inside greet, name is "Ben". The screen shows Hi, Ben.](./images/param-3.svg)

Parameters, and any variables you make in the function, are **local**. They're gone when the function ends, and the rest of the program can't see them. Changing a number inside a function doesn't change the variable you passed in.

---

## 3. Getting an answer back

![5 goes into double, and 10 comes out.](./images/machine.svg)

`return` hands a value back to whoever called, and ends the function.

![Inside double, n is 5 and answer is 10.](./images/return-2.svg)

![x is 5, y is 10. The box for double is gone.](./images/return-4.svg)

| | **Fruitful** | **Not fruitful** (void) |
| --- | --- | --- |
| Has a `return` with a value | Yes | No |
| It | gives you an answer | does something |
| Call it | as part of a line: `y = double(5)` | on a line by itself: `greet("Ana")` |

Always do something with the answer from a fruitful function: store it, print it, use it in some math, or ask about it in an `if`.

### Print is not return

```python
def add(a, b):
    print(a + b)

answer = add(2, 3)
print("The answer is", answer)
```

```text
5
The answer is None
```

`add` showed 5 on the screen, but it didn't give anything back. `None` means "nothing here." If you see it, look for a missing `return`.

### Build a program from functions

[receipt.py](./examples/receipt.py) has three functions with one job each. The main part reads like a plan:

```python
price = get_price()
tax = calc_tax(price)
print_receipt(price, tax)
```

### Extra: recursion

A function can call itself. It needs an `if` that makes it stop.

![countdown(3) calls countdown(2), which calls countdown(1), which calls countdown(0), which stops.](./images/recursion.svg)

---

## Error messages

| The last line says | Look for |
| --- | --- |
| `name 'Greet' is not defined` | A misspelled name, or a call above the `def` |
| `missing 1 required positional argument` | Not enough arguments in the call |
| `takes 1 positional argument but 2 were given` | Too many |
| `SyntaxError: expected ':'` | A missing colon after the parentheses |

If nothing happens at all, you probably didn't call the function, or left off the `()`.

---

## The example programs

| File | What it shows |
| --- | --- |
| [lyrics.py](./examples/lyrics.py) | A function that calls another one in a loop |
| [tip.py](./examples/tip.py) | Two parameters, and no return value |
| [convert.py](./examples/convert.py) | A function that returns a value |
| [receipt.py](./examples/receipt.py) | A program built from three functions |
| [countdown.py](./examples/countdown.py) | Recursion |
| [fix_me.py](./examples/fix_me.py) | **Five mistakes for you to find** |

---

## Practice

1. What does this print?

   ```python
   def b():
       print("two")

   def a():
       print("one")
       b()
       print("three")

   a()
   b()
   ```

2. Name the parameters and the arguments. What does it print?

   ```python
   def show(a, b):
       print(a - b)

   x = 10
   y = 4
   show(y, x)
   show(x, 1)
   ```

3. What are the two numbers?

   ```python
   def double(n):
       n = n * 2
       print(n)

   x = 5
   double(x)
   print(x)
   ```

4. What does this print? Which function is fruitful?

   ```python
   def f(n):
       return n + 1

   def g(n):
       print(n * 2)

   a = f(3)
   g(a)
   b = g(5)
   print(a, b)
   ```

5. Write `cheer(team, times)`, which prints "Go," and the team name that many times.
6. Write `is_even(n)`, which returns `True` or `False`.
7. Write `biggest(numbers)`, which takes a list and returns the biggest number in it. Use a loop, and not `max`.
8. Find the five mistakes in [fix_me.py](./examples/fix_me.py).

<details>
<summary>Answers</summary>

1. one, two, three, two.
2. The parameters are `a` and `b`. The arguments are `y` and `x`, and then `x` and `1`. It prints -6 and 9.
3. 10 and then 5. Changing `n` doesn't change `x`.
4. 8, then 10, then `4 None`. `f` is fruitful. `g` prints, but doesn't return anything.
5. One way:

   ```python
   def cheer(team, times):
       for i in range(times):
           print("Go,", team)
   ```

6. The comparison is already `True` or `False`:

   ```python
   def is_even(n):
       return n % 2 == 0
   ```

7. Start with the first number in the list, `numbers[0]`, so it works for negative numbers too:

   ```python
   def biggest(numbers):
       best = numbers[0]
       for n in numbers:
           if n > best:
               best = n
       return best
   ```

8. The `def` line has no colon. The function never returns `total`. The inputs aren't converted to numbers. `Area` should be `area`. And the last line prints `area`, which is the function, when it should print `answer`.

</details>

---

## What's next

**Next week:** Exam 2. Use the [topic list](../W08/CMPS_1023_Test_2_Topic_List.pdf) to study. Be ready to read code and to write it.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all three decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).

These slides are based on the older *Python Functions* slides for this course, which credit *Think Python*, version 2.0.17, by Allen Downey.
