---
marp: true
theme: msu
size: 16:9
paginate: true
title: Parameters and arguments
description: Passing values to a function, and where its variables live.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / FUNCTIONS 2 OF 3

## Parameters and arguments

A function that always does the same thing is only a little useful.

<!-- Second of three. Parameters and arguments are both on the Test 2 topic list, along with functions that do not return a value. -->

---

## Leave a blank to fill in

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

`name` is a blank. Each **call** fills it in.

One function, and it works for anybody.

<!-- print works this way too: you tell it what to print. Ask what it would look like without the blank: a separate function for every person. -->

---

<!-- _class: walk -->

## Fill in the blank

![The call, greet("Ana").](../images/param-0.svg)

Call `greet`, and hand it `"Ana"`.

<!-- Nothing has printed yet. The text in the call is about to go into the blank. -->

---

<!-- _class: walk -->

## Fill in the blank

![Inside greet, name is "Ana". The screen shows Hi, Ana.](../images/param-1.svg)

Inside the function, `name` is a variable holding `"Ana"`.

<!-- The dashed box is the function's own memory. It exists only while the function is running. -->

---

<!-- _class: walk -->

## Fill in the blank

![The call, greet("Ben"). The box for greet is gone.](../images/param-2.svg)

The function finished, so its box is **gone**. Now call it again.

<!-- Ask what print(name) would do right here. It would be a NameError. -->

---

<!-- _class: walk -->

## Fill in the blank

![Inside greet, name is "Ben". The screen shows Hi, Ben.](../images/param-3.svg)

A **new** box, with a new value.

<!-- Nothing is left over from the first call. -->

---

## Two words for the test

| Word | Where it is | Here |
| --- | --- | --- |
| **Parameter** | In the `def` line. The blank | `name` |
| **Argument** | In the call. What you fill in | `"Ana"` |

```python
def greet(name):       # name is a parameter
    print("Hi,", name)

greet("Ana")           # "Ana" is an argument
```

**P**arameter is the **p**laceholder. **A**rgument is the **a**ctual value.

<!-- People mix these up all the time, including programmers. The test asks for the difference. A parking space is the parameter, and the car is the argument. -->

---

## More than one

```python
def show_tip(bill, percent):
    print("Tip:", bill * percent / 100)

show_tip(60, 20)
show_tip(20, 60)
```

```text
Tip: 12.0
Tip: 12.0
```

They're matched up **in order**: first to first, second to second.

Those two happen to give the same answer. Would they if we divided?

<!-- No. Order matters even when you get lucky. A better example to try: def leftover(a, b): print(a - b). leftover(10, 3) is 7, and leftover(3, 10) is -7. -->

---

<!-- _class: compact -->

## Pass a value, a variable, or some math

```python
def show_square(n):
    print(n, "squared is", n * n)

side = 6
show_square(4)
show_square(side)
show_square(side + 1)
```

```text
4 squared is 16
6 squared is 36
7 squared is 49
```

Python works out the argument **first**, and then hands over the **value**.

The variable is called `side` out here and `n` in there. That's fine.

<!-- The names don't have to match, and usually don't. The function gets the value and doesn't know or care what it was called. -->

---

<!-- _class: dark -->

## Does x change?

```python
def double(n):
    n = n * 2
    print(n)

x = 5
double(x)
print(x)
```

What are the two numbers?

<!-- 10, and then 5. The function only got the value 5. Changing n changes the box inside the function, and x is a different box. Same idea as y = x in week 3. For the lists in week 6 the story is more complicated, but it doesn't come up in this course. -->

---

## What happens inside stays inside

```python
def order():
    snack = "popcorn"

order()
print(snack)
```

```text
NameError: name 'snack' is not defined
```

A variable made in a function belongs to **that function**. It's called a **local variable**.

So how do you get something back **out**?

<!-- This shows only the last line of the message. It's good news, really: two functions can both use a variable called total without getting in each other's way. The answer to the question is return, which is the next deck. -->

---

<!-- _class: compact -->

## When it doesn't run

| The last line says | Look for |
| --- | --- |
| `name 'Greet' is not defined` | A misspelled name, or a call above the `def` |
| `missing 1 required positional argument` | Not enough arguments in the call |
| `takes 1 positional argument but 2 were given` | Too many |
| `SyntaxError: expected ':'` | A missing colon after the parentheses |

And one with **no** error message: nothing happens at all.

You probably forgot to **call** it, or left off the `()`.

<!-- Positional means matched up by position, first to first. The messages also give the name of the function. -->

---

## Your turn

What does this print?

```python
def show(a, b):
    print(a - b)

x = 10
y = 4
show(x, y)
show(y, x)
show(x, 1)
```

1. Which are the **parameters**? Which are the **arguments**?
2. Write `cheer(team, times)`, which prints "Go," and the team that many times.

<!-- 6, -6, 9. Parameters: a and b. Arguments: x, y, and 1. The function: def cheer(team, times): for i in range(times): print("Go,", team). Call it with cheer("Mustangs", 3). -->

---

<!-- _class: dark -->

## What to Remember

- A **parameter** is the blank in the `def` line.
- An **argument** is what the call fills in.
- They're matched up **in order**.
- The function gets the **value**. The original doesn't change.
- Variables inside a function are **local**. They're gone when it ends.

Next: getting an answer **back**.

<!-- If time is short, skip the error table. Keep the two words and does x change. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
