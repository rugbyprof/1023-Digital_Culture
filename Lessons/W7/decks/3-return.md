---
marp: true
theme: msu
size: 16:9
paginate: true
title: Getting an answer back
description: Return values, print versus return, and building a program from functions.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / FUNCTIONS 3 OF 3

## Getting an answer back

Printing an answer is not the same as giving it back.

<!-- Last of three. Fruitful and non-fruitful functions are on the Test 2 topic list. The difference between print and return is the hardest idea this week. -->

---

## Something in, something out

![5 goes into double, and 10 comes out.](../images/machine.svg)

```python
def double(n):
    return n * 2
```

`return` hands a value **back** to whoever called.

`len`, `int`, `max`, and `input` all give you something back. `print` doesn't.

<!-- In math class this was f(x) = 2x. Same idea: f(5) is 10. -->

---

<!-- _class: walk -->

## There and back

![x is 5.](../images/return-0.svg)

The function is defined. Start with `x = 5`.

<!-- The def was read first, and Python only remembered it. -->

---

<!-- _class: walk -->

## There and back

![x is 5. The line y = double(x) has started.](../images/return-1.svg)

Right side first: call `double` with the value of `x`. There's no `y` **yet**.

<!-- An assignment always works out the right side first. -->

---

<!-- _class: walk -->

## There and back

![Inside double, n is 5 and answer is 10.](../images/return-2.svg)

`n` is 5. Work out `answer`.

<!-- n and answer are local. They live in the dashed box. -->

---

<!-- _class: walk -->

## There and back

![return answer. answer is 10.](../images/return-3.svg)

Hand the 10 back. The function is **finished**.

<!-- Return ends the function right away, even if there are more lines. -->

---

<!-- _class: walk -->

## There and back

![x is 5, y is 10. The box for double is gone.](../images/return-4.svg)

The 10 takes the place of `double(x)`, so `y` gets 10.

<!-- You can think of the call as turning into its answer: y = 10. -->

---

<!-- _class: walk -->

## There and back

![The screen shows 10.](../images/return-5.svg)

Nothing printed until we asked for it.

<!-- return does not print, and print does not return. -->

---

## Two kinds of function

| | Fruitful | Not fruitful |
| --- | --- | --- |
| Has a `return` with a value | Yes | No |
| It | gives you an **answer** | **does** something |
| Like | `len`, `max`, `input` | `print` |
| Call it | as part of a line | on a line by itself |
| Example | `y = double(5)` | `greet("Ana")` |

A function that isn't fruitful is also called a **void** function.

<!-- Bears fruit: it produces something. These words are on the test. -->

---

## Print is not return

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

`add` **showed** 5, but it didn't **give back** anything. So `answer` is `None`, which means "nothing here."

How would you fix it?

<!-- Change print to return inside add. A person can read what's on the screen, but the rest of the program can't. If None shows up in your output, look for a missing return. -->

---

<!-- _class: compact -->

## Do something with the answer

```python
def calc_tax(cost):
    return cost * 0.0825

tax = calc_tax(100)              # store it
total = 100 + calc_tax(100)      # use it in some math
print(calc_tax(100))             # print it
if calc_tax(100) > 5:            # ask about it
    print("That's a lot of tax")
```

```text
8.25
That's a lot of tax
```

If you write `calc_tax(100)` on a line by itself, Python works it out and **throws the answer away**.

<!-- 8.25 percent is the sales tax in Wichita Falls: 6.25 for the state, plus 2 local. The older slides defined calcTax and then called calTax, which is a NameError. -->

---

<!-- _class: compact -->

## Return can be a shortcut

```python
def letter_grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    else:
        return "Keep going!"

print(letter_grade(85))
```

```text
B
```

There can be several `return` lines. Only **one** of them runs, and then the function is over.

<!-- Now the grade can be printed, stored, or compared, because the function gives it back and doesn't print it. Every path should return something. If you forget the else, a low score gives None. -->

---

<!-- _class: dark -->

## Plan with functions

A program that prints a receipt:

- **Input:** ask for the price, and make sure it isn't negative
- **Process:** work out the tax
- **Output:** print the price, the tax, and the total

Three jobs, so three functions. Which ones should **return** something?

<!-- get_price returns the price. calc_tax takes the price and returns the tax. print_receipt takes both and returns nothing. Each one does a single job, which makes it easy to test by itself. -->

---

## The main part reads like the plan

```python
price = get_price()
tax = calc_tax(price)
print_receipt(price, tax)
```

- `get_price` takes nothing, and **returns** a number.
- `calc_tax` takes a number, and **returns** a number.
- `print_receipt` takes two numbers, and returns **nothing**.

What comes out of one goes into the next.

> Test each function by itself before you put them together.

<!-- The whole thing is in examples/receipt.py. Show how to test one: print(calc_tax(100)) should be 8.25. The prices that come out of one function are passed as arguments to the next, because they can't see each other's local variables. -->

---

<!-- _class: walk -->

## A function that calls itself

![countdown(3) calls countdown(2), which calls countdown(1), which calls countdown(0), which stops.](../images/recursion.svg)

```python
def countdown(n):
    if n <= 0:
        print("Blastoff!")
    else:
        print(n)
        countdown(n - 1)
```

This is called **recursion**. The `if` is what makes it **stop**.

<!-- This was in the older slides, but it isn't on the Test 2 topic list, so treat it as extra. Each call has its own n. Without the if, it would keep calling itself until Python gives up with a RecursionError, a cousin of the infinite loop. A loop does this job just as well. Run examples/countdown.py. -->

---

<!-- _class: compact -->

## Your turn

What does this print?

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

1. Which one is fruitful?
2. Write `is_even(n)`, which returns `True` or `False`.

<!-- It prints 8, 10, and 4 None. f is fruitful. g prints but returns nothing, so b is None. is_even is one line: return n % 2 == 0, with no if needed, because the comparison is already True or False. -->

---

<!-- _class: dark -->

## What to Remember

- `return` gives a value **back**, and ends the function.
- **Fruitful** functions return a value. The others just do something.
- `print` is for **people**. `return` is for the **program**.
- If you see `None`, look for a missing `return`.
- One function, **one job**.

Next: **Exam 2**, on loops and functions.

<!-- If time is short, skip recursion. The Test 2 topic list is in the week 8 folder. For practice, have them trace short programs on paper and mark each parameter, argument, and return value. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
