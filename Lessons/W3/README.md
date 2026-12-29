# Intro to Python

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 3**

This week you write your first programs. You don't need any experience. By the end, you'll be able to write a program that asks a question, does some math, and prints an answer, which is what Program 1 needs.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [Your first program](#1-your-first-program) | [HTML](./decks/1-first-program.html) · [PDF](./decks/1-first-program.pdf) · [source](./decks/1-first-program.md) |
| 2 | [Variables and input](#2-variables-and-input) | [HTML](./decks/2-variables-and-input.html) · [PDF](./decks/2-variables-and-input.pdf) · [source](./decks/2-variables-and-input.md) |
| 3 | [Doing the math](#3-doing-the-math) | [HTML](./decks/3-math.html) · [PDF](./decks/3-math.pdf) · [source](./decks/3-math.md) |

Some slides step through a program one line at a time. Use the arrow keys to go forward or back. **Gold** is what's happening now. A dark box is what the program shows on the screen.

After this lesson you should be able to:

- write, run, and save a Python program
- read an error message and find the mistake
- store values in variables, and give them good names
- ask the user for text or a number
- work out what an expression equals, in the right order
- plan a program, and test it

---

## 1. Your first program

A **program** is a set of instructions for the computer to carry out. Most programs take some **input**, **process** it, and give back **output**.

![The bill goes in, the program multiplies it by 0.20, and the tip comes out.](./images/ipo.svg)

### Where to write it

| Editor | Good to know |
| --- | --- |
| [GLIDE](https://mika-morgan.github.io/GLIDE/) | Online. Made for this class, with snippets to click |
| [Online Python](https://www.online-python.com/) | Online |
| [Programiz](https://www.programiz.com/python-programming/online-compiler/) | Online |
| [OnlineGDB](https://www.onlinegdb.com/online_python_compiler) | Online |
| [IDLE](https://www.python.org/downloads/) | Installs with Python. Works without the internet |

Pick one. Python files end in **.py**. Save a copy of your code before you close the page, because an online editor may not keep it.

### Printing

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

Text goes in quotes, and prints exactly as you typed it. Without quotes, Python works it out first. A comma prints both things with a space between them.

### Error messages

Everyone gets these. Look for the line number and the arrow, and read the **last line** first.

| The last line says | It usually means |
| --- | --- |
| `SyntaxError: unterminated string literal` | A quote is missing |
| `SyntaxError: '(' was never closed` | A `)` is missing |
| `NameError: name 'prnt' is not defined` | A word is misspelled |
| `NameError: name 'Hello' is not defined` | Text without quotes around it |
| `TypeError: can only concatenate str (not "int") to str` | You added text and a number |
| `ValueError: invalid literal for int()` | The text isn't a whole number |

Fix one thing, and run it again. The wording can differ a little between editors.

### Comments

Python skips anything after a `#`. Comments are for people. Start every program with a heading:

```python
# Name:        Your Name
# Course:      CMPS 1023
# Description: Prints a greeting.

print("Hello, world!")
```

For a longer note, put three quotes (`"""`) before and after it.

---

## 2. Variables and input

A **variable** is a name for a value kept in memory. `=` means **store**: work out the right side, then put it in the name on the left.

![x is 8, y is 5. The screen shows 8 5.](./images/assign-3.svg)

`y` got the value `x` had at that moment. When `x` changed later, `y` didn't.

### Naming

1. Start with a letter or an underscore `_`.
2. After that, use letters, numbers, and underscores only.
3. No spaces.
4. Not a reserved word, such as `if`, `for`, or `class`.

Capital letters count, so `score` and `Score` are different names. Pick names that say what's inside: `pay_rate` beats `y`.

### Types

| Type | Holds | Examples |
| --- | --- | --- |
| `int` | Whole numbers (integer) | `20`, `-3` |
| `float` | Numbers with a decimal point | `4.5`, `20.0` |
| `str` | Text (string) | `"Hello"`, `"20"` |
| `bool` | True or false (Boolean) | `True`, `False` |

`print(type(x))` shows what type `x` is.

### Asking the user

`input()` shows a prompt and waits for an answer. It **always gives you text**, even if the user types a number. With text, `+` joins:

![The screen shows 55.](./images/text-add-2.svg)

Convert the answer before you do math with it:

![a and b hold the number 5. The screen shows 10.](./images/int-add-0.svg)

| Asking for | Use |
| --- | --- |
| Text | `input("Name: ")` |
| A whole number | `int(input("People: "))` |
| A number that may have a decimal point | `float(input("Price: "))` |

---

## 3. Doing the math

| Operator | Does | Example | Result |
| :---: | --- | --- | --- |
| `+` `-` | Add, subtract | `17 - 5` | 12 |
| `*` | Multiply | `17 * 5` | 85 |
| `/` | Divide. Always gives a float | `17 / 5` | 3.4 |
| `//` | Divide, keep the whole part | `17 // 5` | 3 |
| `%` | Divide, keep the remainder | `17 % 5` | 2 |
| `**` | Raise to a power | `17 ** 2` | 289 |

![Three full bags of five cookies, and two cookies left over.](./images/divide.svg)

### What goes first

1. Parentheses
2. `**`
3. `*`, `/`, `//`, and `%`, left to right
4. `+` and `-`, left to right

So `80 + 90 / 2` is 125.0, and `(80 + 90) / 2` is 85.0. When you're not sure, add parentheses.

### Shortcuts

`total += 5` means the same as `total = total + 5`. The others work the same way: `-=`, `*=`, `/=`, `%=`.

### Plan, write, test

1. Write down the **input**, the **process**, and the **output**.
2. Work out one example by hand.
3. Turn the plan into comments, and write the code under them.
4. Run it with your example. Then try others, including 0.

[split_bill.py](./examples/split_bill.py) was written this way.

---

## The example programs

Open one, paste it into any editor, and run it. Then change something.

| File | What it shows |
| --- | --- |
| [hello.py](./examples/hello.py) | A heading comment, and printing |
| [about_me.py](./examples/about_me.py) | Asking for text and for a number |
| [operators.py](./examples/operators.py) | Every math operator |
| [split_bill.py](./examples/split_bill.py) | A whole program: input, process, output |
| [fix_me.py](./examples/fix_me.py) | **Five mistakes for you to find** |

---

## Practice

1. Which of these can be variable names? `total_cost`, `3rd_try`, `my-name`, `_x`, `while`, `price$`
2. What type is each one? `7`, `7.0`, `"7"`, `True`
3. What does this print?

   ```python
   a = 10
   b = a
   a = a + 1
   print(a, b)
   ```

4. The user types 20. What goes wrong here, and how do you fix it?

   ```python
   age = input("Age: ")
   print(age + 1)
   ```

5. Work these out by hand: `10 - 2 * 3`, `23 // 4`, `23 % 4`, `2 ** 3 + 9 / 3`
6. What's in `n` at the end? `n = 20`, then `n -= 6`, then `n %= 4`
7. Write a program that asks for a number of days, and prints how many weeks and days that is.
8. Find the five mistakes in [fix_me.py](./examples/fix_me.py).

<details>
<summary>Answers</summary>

1. `total_cost` and `_x`. The others start with a number, have a hyphen, are a reserved word, and have a symbol.
2. `int`, `float`, `str`, `bool`.
3. `11 10`. Changing `a` doesn't change `b`.
4. `age` is text, so adding 1 gives a `TypeError`. Use `age = int(input("Age: "))`, and it prints 21.
5. 4, 5, 3, and 11.0. The last one is a float because of the `/`.
6. 2\. It goes 20, then 14, then the remainder of 14 divided by 4.
7. One way:

   ```python
   days = int(input("Days: "))
   print(days // 7, "weeks and", days % 7, "days")
   ```

8. The name `first score` has a space. The prompt `"Second score: ` has no closing quote. Neither input is converted to a number. The average needs parentheses: `(first + second) / 2`. And `Print` should be `print`.

</details>

---

## Program 1

The assignment is in [1023_Program_1_Spring_27.pdf](./1023_Program_1_Spring_27.pdf). Before you open an editor, write down what the program asks for, what it works out, and the right answers for 0, 4, 5, and 14 passengers.

**Next week:** programs that make decisions.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all three decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).

These slides are based on Mika Morgan's *Intro to Python* slides from Fall 2026.
