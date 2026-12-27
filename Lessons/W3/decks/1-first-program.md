---
marp: true
theme: msu
size: 16:9
paginate: true
title: Your first program
description: What a program is, printing, reading error messages, and comments.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-python-dark.png)

<!-- _class: title -->

### CMPS 1023 / INTRO TO PYTHON 1 OF 3

## Your first program

You use programs all day. What does it take to write one?

<!-- First of three short decks for week 3. No programming experience is assumed. Every example here can be pasted into any of the editors on slide 5. -->

---

## What is a program?

![The bill goes in, the program multiplies it by 0.20, and the tip comes out.](../images/ipo.svg)

A **program** is a set of instructions for the computer to carry out.

Most programs do the same three things: take something **in**, **work** on it, and give something **back**.

<!-- Ask for other examples. A calculator, a vending machine, a search engine, and a map app all fit this picture. We come back to input, process, output when we plan a program in deck 3. -->

---

<!-- _class: dark -->

## Computers do exactly what you say

Tell someone how to make a peanut butter sandwich:

1. Put the peanut butter on the bread.
2. Put the other slice on top.

A person fills in the gaps. A computer would set the **jar** on the **loaf**.

What did we leave out?

<!-- Open the bag, take out two slices, open the jar, get a knife, and so on. The point is that instructions have to be complete, exact, and in order. Most beginner bugs come from the computer doing what we wrote and not what we meant. -->

---

## Why Python?

Python was started in 1989 by [Guido van Rossum](https://gvanrossum.github.io/). It's named after **Monty Python**, not the snake.

- **Easy to read.** That was a main goal from the start.
- **General purpose.** Websites, science, art, data, games.
- **Lots included.** It comes with a large library of ready-made code.
- **Quick to try.** Type a line, run it, and see what happens.

<!-- The older slides also used three terms worth saying out loud. High-level: it reads more like English than like ones and zeros. Interpreted: Python runs your code directly, with no separate step to build an app first. Dynamic types: you don't announce what kind of data a variable holds. -->

---

<!-- _class: compact -->

## Where do you write it?

| Editor | Good to know |
| --- | --- |
| [GLIDE](https://mika-morgan.github.io/GLIDE/) | Online. Made for this class, with snippets to click |
| [Online Python](https://www.online-python.com/) | Online |
| [Programiz](https://www.programiz.com/python-programming/online-compiler/) | Online |
| [OnlineGDB](https://www.onlinegdb.com/online_python_compiler) | Online |
| [IDLE](https://www.python.org/downloads/) | Installs with Python. Works without the internet |

Python files end in **.py**. Save a copy of your code before you close the page.

<!-- Any of these is fine for Program 1. Online pages may not keep your work, so download or copy it into a .py file. That file is what gets turned in to D2L. PyCharm is another option for anyone who wants a bigger tool. -->

---

## Say hello

```python
print("Hello, world!")
```

```text
Hello, world!
```

- `print` puts something on the screen.
- The parentheses hold **what** to print.
- The quotes mark **text**. They don't show up in the output.

> Try it now. Then change the message to your own name.

<!-- In all three decks, the light box is code you type and the dark box is what the program shows. Pause here and have everyone get this running before going on. It's the best test that their editor works. -->

---

## Python goes from top to bottom

```python
print("Ready")
print("Set")
print("Go!")
```

```text
Ready
Set
Go!
```

One line at a time, in order. Each `print` starts a new line.

What happens if you swap the first two lines?

<!-- Set, Ready, Go! Python doesn't notice that the order makes no sense. -->

---

## Quotes or no quotes?

```python
print("2 + 3")
print(2 + 3)
print("2 + 3 is", 2 + 3)
```

```text
2 + 3
5
2 + 3 is 5
```

- **With quotes:** print exactly this.
- **Without quotes:** work it out first.
- **A comma** prints both, with a space between them.

<!-- Cover the output and ask for predictions. This is the first idea that trips people up, and it comes back with variables. -->

---

## Mistakes are normal

```python
print("Hello, world!)
```

```text
  File "hello.py", line 1
    print("Hello, world!)
          ^
SyntaxError: unterminated string literal (detected at line 1)
```

Everyone who writes code sees these every day. Read it for three things: the **line**, the **arrow**, and the **last line**.

What's wrong with it?

<!-- The closing quote is missing. A string is text, and unterminated means it never ended. A syntax error means Python couldn't read the program, so nothing ran at all. The wording can differ a little between editors. -->

---

<!-- _class: compact -->

## Start with the last line

| The last line says | It usually means |
| --- | --- |
| `SyntaxError: unterminated string literal` | A quote is missing |
| `SyntaxError: '(' was never closed` | A `)` is missing |
| `NameError: name 'prnt' is not defined` | A word is misspelled |
| `NameError: name 'Hello' is not defined` | Text without quotes around it |

Fix **one** thing, and run it again.

<!-- Python treats a word without quotes as a name, and looks it up. If it can't find it, you get a NameError. Capital letters count too: Print is not print. Fixing one mistake often makes several messages go away. -->

---

## Notes to yourself

```python
# Work out the tip
print(60 * 0.20)     # 20 percent
```

```text
12.0
```

A **comment** starts with `#`. Python skips the rest of that line.

Comments are for people: whoever reads your code next, which is often **you**.

<!-- Most editors show comments in a different color. A good comment says why or what for. "Print 60 times 0.20" just repeats the code. -->

---

## Every program starts with a heading

```python
# Name:        Your Name
# Course:      CMPS 1023
# Description: Prints a greeting.

print("Hello, world!")
```

For a longer note, use three quotes on each side:

```python
"""This program prints a greeting.
It was written for week 3."""
```

<!-- The heading comment is part of the grade on Programs 1 and 2, along with at least two more comments. The three-quote version is a string that Python ignores when it stands alone. At the top of a file it's called a docstring. Either style is fine for the heading. The older slides showed this with backticks, which don't work. -->

---

<!-- _class: dark -->

## Find the mistakes

Each line has one. What would you fix?

1. `print(Good morning)`
2. `Print("Good morning")`
3. `print("Good morning"`
4. `print("Good", "morning)`

<!-- 1. Text needs quotes. 2. print starts with a lowercase p. 3. The closing parenthesis is missing. 4. The closing quote after morning is missing. -->

---

## Your turn

Write a program that prints three lines about you.

1. Start with a heading comment.
2. Print your name, your major, and a place you'd like to go.
3. Make Python do some math in one of the lines.
4. Now **break it on purpose**. Take out a quote and read the message.

<!-- Something like print("Months until I graduate:", 12 * 2). Step 4 matters: seeing an error that you caused makes the next surprise one less scary. -->

---

<!-- _class: dark -->

## What to Remember

- A program takes **input**, **processes** it, and gives **output**.
- Python runs **one line at a time**, from top to bottom.
- Text goes in **quotes**. Without quotes, Python works it out.
- Read the **last line** of an error message first.
- `#` starts a **comment**, for people and not for Python.

Next: giving your data a **name**.

<!-- If time is short, cut the three-quote comment and the sandwich. Keep the error messages. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
