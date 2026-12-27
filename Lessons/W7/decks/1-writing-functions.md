---
marp: true
theme: msu
size: 16:9
paginate: true
title: Writing functions
description: Using functions Python gives you, writing your own, and calling them.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / FUNCTIONS 1 OF 3

## Writing functions

You've been using functions since week 3. Now you get to make them.

<!-- First of three short decks for week 7. If you are finishing nested loops this week, that is deck 4 in the week 6 folder. -->

---

## You already use them

| Function | What it does | Example | Gives |
| --- | --- | --- | --- |
| `len` | How long? | `len("hello")` | 5 |
| `int` | Make a whole number | `int("32")` | 32 |
| `round` | Round it off | `round(3.75, 1)` | 3.8 |
| `max` | The biggest | `max(3, 9, 4)` | 9 |

A **function** is a set of steps with a **name**. Say the name with parentheses, and it does the steps.

You don't have to know **how** `len` works to use it.

<!-- print, input, range, and type are functions too. These come with Python, so they're called built-in functions. Not having to know how is the whole point: somebody solved it once and everybody uses it. -->

---

## More in the toolbox

```python
import math

print(math.sqrt(49))
print(math.pi)
```

```text
7.0
3.141592653589793
```

- `import` brings in a **module**, which is a file of extra tools.
- Say where each one comes from: `math.sqrt`, not just `sqrt`.
- Imports go at the **top** of your program.

<!-- sqrt is square root. Without the import, or without math. in front, you get a NameError. Other modules to try: random (random.randint(1, 6) rolls a die), and datetime. The import isn't on the Test 2 topic list. -->

---

## Make your own

```python
def print_lyrics():
    print("Twinkle, twinkle, little star,")
    print("How I wonder what you are.")
```

- `def` is short for **define**.
- Then a **name** you pick. The rules are the same as for variables.
- Then parentheses `()` and a **colon**.
- **Indent** the steps.

Run this, and nothing prints. Why not?

<!-- The first line is the heading and the indented part is the body. Nothing prints because we've only written down the recipe. Nobody has cooked anything yet. -->

---

## Now call it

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

**Define** it once. **Call** it as often as you like.

The name has to match exactly, and don't forget the `()`.

<!-- Print_lyrics() with a capital P is a NameError. The older slides had that. Without the parentheses, print_lyrics by itself does nothing, with no error message. -->

---

<!-- _class: walk -->

## Follow the call

![The def line. Nothing on the screen.](../images/call-0.svg)

Python reads `def` and **remembers** `greet`. It doesn't do the steps yet.

<!-- Ask which line will print first. -->

---

<!-- _class: walk -->

## Follow the call

![The screen shows Start.](../images/call-1.svg)

So this is the first line that prints anything.

<!-- It is the first line after the function that is not indented. -->

---

<!-- _class: walk -->

## Follow the call

![The call, greet().](../images/call-2.svg)

A **call**. Python marks its place, and jumps up to the function.

<!-- Like putting a bookmark in a book to go look something up. -->

---

<!-- _class: walk -->

## Follow the call

![The screen shows Start, Hello.](../images/call-3.svg)

Do the steps in the function.

<!-- The steps run in order, top to bottom, like any other code. -->

---

<!-- _class: walk -->

## Follow the call

![The screen shows Start, Hello, Welcome.](../images/call-4.svg)

That was the last step. Where does Python go now?

<!-- Back to the bookmark. Not to print Start again. -->

---

<!-- _class: walk -->

## Follow the call

![The screen shows Start, Hello, Welcome, End.](../images/call-5.svg)

**Back** to where it left off, and on to the next line.

<!-- A program with functions does not run straight from top to bottom any more. Tracing it like this with a finger is good practice for the test. -->

---

## Define it first

```python
greet()

def greet():
    print("Hello!")
```

```text
NameError: name 'greet' is not defined
```

Python reads from the top. When it got to the call, it **hadn't seen** `greet` yet.

Put your functions at the top, and the main part of the program below them.

<!-- This only shows the last line of the message. The usual order for a file is: heading comment, imports, functions, main part. -->

---

<!-- _class: compact -->

## Functions can call functions

```python
def print_lyrics():
    print("Twinkle, twinkle, little star,")
    print("How I wonder what you are.")

def repeat_lyrics():
    for i in range(3):
        print_lyrics()

repeat_lyrics()
```

A call can go anywhere a line of code can: in a loop, in an `if`, or inside another function.

How many lines does this print?

<!-- Six. Three times through the loop, two lines each. The indentation tells you that the call is inside the loop, and the loop is inside the function. This is close to examples/lyrics.py. -->

---

## Why bother?

- **Write it once.** Use it ten times.
- **Fix it once.** Every place that calls it gets the fix.
- **Read it easily.** `print_receipt()` says what it does.
- **Work in small pieces.** Get one right, then go on to the next.

If you're about to copy and paste some code, it probably wants to be a function.

<!-- Ask what functions they'd want in Program 2 or 3: ask a yes or no question, print a recommendation, find the longest word. -->

---

<!-- _class: compact -->

## Your turn

What does this print?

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

Then write a function called `line` that prints 20 dashes, and use it above and below your name.

<!-- one, two, three, two. The order of the two defs doesn't matter, because both are defined before a() is called. The function: def line(): then print("-" * 20). A star between text and a number repeats the text. -->

---

<!-- _class: dark -->

## What to Remember

- A function is a set of steps with a **name**.
- `def` only **remembers** it. The **call** runs it.
- A call needs the exact name, and **parentheses**.
- When it's done, Python goes **back** to where it was.
- **Define** it above where you call it.

Next: giving a function something to **work with**.

<!-- If time is short, skip the math module. Keep the walkthrough. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
