---
marp: true
theme: msu
size: 16:9
paginate: true
title: Variables and input
description: Storing values, naming them, data types, and asking the user a question.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / INTRO TO PYTHON 2 OF 3

## Variables and input

A program that always prints the same thing gets old fast.

<!-- Second of three. This one is the most important for Program 1, especially converting input to a number. -->

---

## Give a value a name

```python
price = 4.50
print(price)
```

```text
4.5
```

A **variable** is a name for a value kept in the computer's memory.

- `=` means **store**. Read it as "price gets 4.50."
- The name goes on the **left**. The value goes on the **right**.
- No quotes around `price`, because we want what's **in** it.

<!-- Ask what print("price") would show: the word price. The equals sign isn't the one from algebra. 4.50 = price is an error. Python also drops the extra zero, since 4.50 and 4.5 are the same number. -->

---

<!-- _class: walk -->

## Watch the memory

![x is 5.](../images/assign-0.svg)

Python makes `x` and puts 5 in it.

<!-- Step through the next four slides with the arrow keys. Gold is the line that's running and the box that just changed. -->

---

<!-- _class: walk -->

## Watch the memory

![x is 5, y is 5.](../images/assign-1.svg)

Look up `x`, find 5, and store it in `y`.

<!-- Ask for a prediction before the next slide: when x changes, does y change too? -->

---

<!-- _class: walk -->

## Watch the memory

![x is 8, y is 5.](../images/assign-2.svg)

The old 5 in `x` is **gone**. `y` didn't change.

<!-- y got the value x had at that moment. It isn't tied to x. People who expect it to be are often thinking of a spreadsheet, where it would update. We get to Excel in week 11. -->

---

<!-- _class: walk -->

## Watch the memory

![x is 8, y is 5. The screen shows 8 5.](../images/assign-3.svg)

`print` looks up both names. A variable holds **one value at a time**, and it's always the latest one.

<!-- Drawing boxes like this on paper is a good way to work out what a program does, and it works on the test. -->

---

## Four rules for names

1. Start with a **letter** or an **underscore** `_`.
2. After that: letters, numbers, and underscores only.
3. **No spaces.** Write `first_name`, not `first name`.
4. **Not a reserved word**, like `if` or `class`.

Capital letters count, so `score` and `Score` are two different names.

<!-- A number is fine anywhere but the front. Symbols such as $, %, @, and the hyphen aren't allowed. With total-cost, Python would try to subtract cost from total. -->

---

<!-- _class: dark -->

## Allowed, or not?

| | | |
| --- | --- | --- |
| `age` | `2nd_place` | `total$` |
| `_count` | `my score` | `place2` |
| `for` | `total-cost` | `For` |

<!-- Allowed: age, _count, place2, and For. For is allowed because only the lowercase word is reserved, but it's a confusing choice. Not allowed: 2nd_place starts with a number, total$ has a symbol, my score has a space, for is reserved, total-cost has a hyphen. -->

---

<!-- _class: compact -->

## The reserved words

These belong to Python, so you can't use them as names.

|  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- |
| `False` | `assert` | `continue` | `except` | `if` | `nonlocal` | `return` |
| `None` | `async` | `def` | `finally` | `import` | `not` | `try` |
| `True` | `await` | `del` | `for` | `in` | `or` | `while` |
| `and` | `break` | `elif` | `from` | `is` | `pass` | `with` |
| `as` | `class` | `else` | `global` | `lambda` | `raise` | `yield` |

You'll meet a few of them each week. Your editor shows them in color.

<!-- Nobody memorizes this list. print and input are not on the list in Python 3, so Python lets you use them as names. Don't: after print = 5, you can't print any more. The older slide had the Python 2 list, which included print and exec. -->

---

## Names that help

```python
x = 12
y = 9.50
z = x * y
```

```python
hours = 12
pay_rate = 9.50
paycheck = hours * pay_rate
```

Python runs both the same way. Which one would you rather fix at midnight?

<!-- Both give 114.0. Good names do half the work of comments. -->

---

## Four types of data

| Type | Holds | Examples |
| --- | --- | --- |
| `int` | Whole numbers (integer) | `20`  `-3`  `0` |
| `float` | Numbers with a decimal point | `4.5`  `20.0` |
| `str` | Text (string) | `"Hello"`  `"20"` |
| `bool` | True or false (Boolean) | `True`  `False` |

Python works out the type by looking at the value.

<!-- Point out 20, 20.0, and "20" in the table: three different types. True and False have capital letters and no quotes. We use bool a lot next week, when programs start making decisions. -->

---

## Ask Python what type it is

```python
print(type(20))
print(type(20.0))
print(type("20"))
```

```text
<class 'int'>
<class 'float'>
<class 'str'>
```

Does it matter? Try `20 + 1`, and then `"20" + 1`.

<!-- The first gives 21. The second is a TypeError: Python won't guess whether you want math or text. That's exactly the problem that comes up with input. -->

---

## Ask the user

```python
name = input("Your name: ")
print("Hello,", name)
```

```text
Your name: Ana
Hello, Ana
```

- `input` shows the **prompt** and waits for an answer.
- `name =` **stores** the answer. Without that, it's lost.
- The space before the last quote keeps the answer off the prompt.

<!-- Run it live, and then run it without the space in the prompt. Some online editors ask the question in a pop-up box, which works the same way. -->

---

<!-- _class: walk -->

## Add two numbers?

![a holds the text 5.](../images/text-add-0.svg)

The user types 5. Look at what's in memory: it has **quotes**.

<!-- input always gives back a string, whatever the user typed. -->

---

<!-- _class: walk -->

## Add two numbers?

![a and b both hold the text 5.](../images/text-add-1.svg)

Same again. What will `a + b` print?

<!-- Get a vote before moving on: 10, 55, or an error? -->

---

<!-- _class: walk -->

## Not what we wanted

![The screen shows 55.](../images/text-add-2.svg)

With text, `+` **joins**. `"5" + "5"` is `"55"`.

There's no error message. The program runs, and the answer is wrong.

<!-- That makes it worse than an error. It's the most common mistake on the first program, and the reason to test with numbers you can check in your head. -->

---

<!-- _class: walk -->

## Convert it to a number

![a and b hold the number 5. The screen shows 10.](../images/int-add-0.svg)

`int( )` turns the text into a whole number. Now the boxes have no quotes, and `+` **adds**.

<!-- Read it from the inside out: input gets the text, int converts it, and = stores it. Count the parentheses, because there are two to close at the end. -->

---

<!-- _class: compact -->

## Which one do you need?

| Asking for | Use | Why |
| --- | --- | --- |
| A name | `input("Name: ")` | Text is what you want |
| A number of people | `int(input("People: "))` | You can't have half a person |
| A price | `float(input("Price: "))` | It may have a decimal point |

`int("14.5")` and `int("ten")` both stop with a **ValueError**. The text has to look like that kind of number.

<!-- float is more forgiving: float("14") works and gives 14.0. Ask about a phone number or a ZIP code. Those are text, because you never do math with them and a ZIP code can start with 0. For now, assume the user types something sensible. -->

---

## Your turn

What does each one print? Decide first, then run it.

```python
a = 10
b = a
a = a + 1
print(a, b)
```

```python
age = input("Age: ")     # the user types 20
print(age + 1)
```

How would you fix the second one?

<!-- First: 11 10. The right side is worked out first, and then stored back in a. Second: TypeError, because age is a string. Fix it with age = int(input("Age: ")), and it prints 21. -->

---

<!-- _class: dark -->

## What to Remember

- `=` **stores** the value on the right in the name on the left.
- A variable holds only its **latest** value.
- Names: letters, numbers, `_`, no spaces, and no number first.
- `input()` always gives you **text**.
- Use `int()` or `float()` before you do **math** with it.

Next: the math.

<!-- If time is short, skip the reserved word table. Keep the 5 + 5 slides. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
