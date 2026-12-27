---
marp: true
theme: msu
size: 16:9
paginate: true
title: True or false?
description: Comparing values, and combining questions with and, or, and not.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / LOGIC AND CONDITIONALS 1 OF 3

## True or false?

Before a program can decide anything, it has to ask a yes-or-no question.

<!-- First of three short decks for week 4. This one has no if statements yet. It covers the questions, and deck 2 covers what to do with the answers. -->

---

## Programs make decisions

- Is the password right?
- Is there enough money in the account?
- Is it past midnight?

Every one of these is a **yes-or-no** question. In Python the answer is `True` or `False`.

Something that comes out `True` or `False` is a **Boolean expression**.

<!-- Boolean comes from George Boole, a mathematician from the 1800s. We met the bool type last week. True and False have capital letters and no quotes. Ask for a decision their phone made today. -->

---

## Six ways to compare

| Operator | Asks | Example | Answer |
| :---: | --- | --- | --- |
| `==` | Are they equal? | `5 == 3` | False |
| `!=` | Are they different? | `5 != 3` | True |
| `<` | Is the left one smaller? | `5 < 3` | False |
| `>` | Is the left one bigger? | `5 > 3` | True |
| `<=` | Smaller, **or equal**? | `5 <= 5` | True |
| `>=` | Bigger, **or equal**? | `5 >= 5` | True |

<!-- These are called relational operators, and the test calls them conditional operators. Some editors, GLIDE included, draw != as an equals sign with a line through it, and == as one long sign. You still type two characters. The equals sign always comes second: =< is an error. -->

---

## One equals sign, or two?

```python
age = 20
print(age == 21)
print(age)
```

```text
False
20
```

- `=` **stores**. "age gets 20."
- `==` **asks**. "Is age equal to 21?"

Asking doesn't change anything. `age` is still 20.

<!-- The most common mistake this week. In an if statement, one equals sign gives an error that even suggests the fix. -->

---

<!-- _class: dark -->

## Say it in Python

1. You have to be **at least** 18 to vote.
2. The elevator holds **up to** 10 people.
3. Kids **under** 12 get in free.
4. The room is **not** empty.

Try the number right **on the line** each time. Can an 18-year-old vote?

<!-- 1. age >= 18. 2. people <= 10. 3. age < 12. 4. people != 0, or people > 0. The number on the line decides between > and >=, so it's always worth testing: 18, 10, and 12. -->

---

## Comparing text

```python
print("beach" == "beach")
print("Beach" == "beach")
print("5" == 5)
```

```text
True
False
False
```

Text has to match **exactly**: capital letters, spaces, everything.

`"5"` is text and `5` is a number, so they're never equal.

<!-- The third one matters because input gives back text. If you forget int, then answer == 5 is always False, with no error message. In deck 3 we fix the capital letter problem with lower. -->

---

## Combine questions

| Operator | True when | Everyday example |
| :---: | --- | --- |
| `and` | **Both** are true | I have a ticket **and** it's today |
| `or` | **At least one** is true | It's Saturday **or** it's Sunday |
| `not` | The other one is **false** | The store is **not** open |

These are the **logical operators**.

<!-- In everyday English, or sometimes means one or the other but not both: soup or salad. In Python, or is fine with both. -->

---

## Every possible case

| `a` | `b` | `a and b` | `a or b` |
| :---: | :---: | :---: | :---: |
| True | True | **True** | **True** |
| True | False | False | **True** |
| False | True | False | **True** |
| False | False | False | False |

`and` is picky. `or` is easygoing.

This is called a **truth table**. And `not True` is `False`, and `not False` is `True`.

<!-- Cover the last two columns and have the class fill them in. Two questions have four cases, because each can go two ways. Three questions would have eight, the same doubling as in binary. -->

---

<!-- _class: walk -->

## Between two numbers

![A number line with 13 through 19 marked, including both ends.](../images/range.svg)

```python
age = 15
print(age >= 13 and age <= 19)
```

```text
True
```

Each side of `and` has to be a **whole question**. `age >= 13 and <= 19` is an error.

What would happen with `or`?

<!-- With or, every age is True. 40 is at least 13, and 5 is at most 19. Python also allows 13 <= age <= 19, like in math class. Both are fine. -->

---

<!-- _class: compact -->

## The sneaky one

```python
day = "Monday"
print(day == "Saturday" or "Sunday")
```

```text
Sunday
```

We wanted `False`. Python read it as two questions: `day == "Saturday"`, and just `"Sunday"`. Any text that isn't empty **counts as true**.

Write the whole question both times:

```python
print(day == "Saturday" or day == "Sunday")
```

<!-- It sounds right in English, which is why everybody writes it once. Inside an if statement it's worse, because the if always runs and there's no error message. Watch for this on Program 2. The corrected line prints False. -->

---

## What goes first?

1. Math: `*`, `+`, and the rest
2. Comparing: `==`, `<`, `>=`, and the rest
3. `not`
4. `and`
5. `or`

What's `not 5 > 3 or 2 == 2 and 4 < 1`?

When you mix `and` with `or`, add parentheses. It's easier to read, too.

<!-- Give them a minute with a pencil, and then step through it. -->

---

<!-- _class: walk -->

## One step at a time

![The three comparisons are highlighted.](../images/logic-0.svg)

Do the comparisons first. They come out `True`, `True`, and `False`.

<!-- Gold is what gets worked out next. -->

---

<!-- _class: walk -->

## One step at a time

![not True is highlighted.](../images/logic-1.svg)

Then `not`. It flips only the value right next to it.

<!-- A common wrong answer comes from flipping the whole line. -->

---

<!-- _class: walk -->

## One step at a time

![True and False is highlighted.](../images/logic-2.svg)

`and` goes before `or`. One of them is false, so it's `False`.

<!-- Think of and as multiply, and or as add. -->

---

<!-- _class: walk -->

## One step at a time

![False or False is highlighted.](../images/logic-3.svg)

Neither one is true, so the answer is **False**.

<!-- Paste the original line into print to check it. -->

---

## Python can stop early

If the left side settles it, Python doesn't look at the right side.

- `False and ...` is **False**, whatever comes next.
- `True or ...` is **True**, whatever comes next.

```python
people = 0
print(people != 0 and 60 / people > 20)
```

```text
False
```

`60 / 0` would stop the program with an error. Python **never got there**.

<!-- This is called short-circuiting. The order matters: put the safety check first. With the two sides swapped, this gives a ZeroDivisionError. Last week's bill splitter had this problem with 0 people. -->

---

## Your turn

`temp = 75` and `sunny = False`. What's each one?

1. `temp > 70`
2. `temp > 75`
3. `temp > 70 and sunny`
4. `temp > 70 or sunny`
5. `not sunny`

Then write a question for this: a number `n` is **even and more than 100**.

<!-- 1. True. 2. False, because 75 isn't more than 75. 3. False. 4. True. 5. True. The last one: n % 2 == 0 and n > 100. -->

---

<!-- _class: dark -->

## What to Remember

- A comparison comes out **True** or **False**.
- `=` **stores**. `==` **asks**.
- `and` needs **both**. `or` needs **at least one**.
- Write a **whole question** on each side of `and` and `or`.
- Test the number right **on the line**.

Next: doing something with the answer.

<!-- If time is short, skip the step-by-step logic slides. Keep the sneaky one. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
