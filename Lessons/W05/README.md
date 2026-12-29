# Test 1 Review

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 5**

This is a study guide for Test 1, on number conversions, computer history, and Python. It follows the [Test 1 topic list](./CMPS_1023_Test_1_Topic_List.pdf). For Python, you'll need to **read** code and say what it does, and **write** code of your own.

The practice questions here were written for this page. They aren't the questions on the test.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [Number conversions](#1-number-conversions) | [HTML](./decks/1-conversions.html) · [PDF](./decks/1-conversions.pdf) · [source](./decks/1-conversions.md) |
| 2 | [Computer history](#2-computer-history) | [HTML](./decks/2-history.html) · [PDF](./decks/2-history.pdf) · [source](./decks/2-history.md) |
| 3 | [Python basics](#3-python-basics) | [HTML](./decks/3-python-basics.html) · [PDF](./decks/3-python-basics.pdf) · [source](./decks/3-python-basics.md) |
| 4 | [Making decisions](#4-making-decisions) | [HTML](./decks/4-decisions.html) · [PDF](./decks/4-decisions.pdf) · [source](./decks/4-decisions.md) |

Some slides fill in a table one step at a time. Use the arrow keys to go forward or back. **Gold** is what's happening now.

## Can you do these?

Go down the list. If you aren't sure about one, follow the link.

| You should be able to | Go back to |
| --- | --- |
| Change between binary and decimal, without a calculator | Week 1, [reading](../W01/README.md#1-reading-binary) and [writing binary](../W01/README.md#2-writing-binary) |
| Change between hex and binary, and hex and decimal | Week 1, [hex and binary](../W01/README.md#3-hex-and-binary) and [hex and decimal](../W01/README.md#4-hex-and-decimal) |
| Say what each of the six history topics is known for | [Week 2, know these for Test 1](../W02/README.md#know-these-for-test-1) |
| Write a comment, and print text and numbers | [Week 3, your first program](../W03/README.md#1-your-first-program) |
| Tell a valid variable name from one that isn't | [Week 3, variables](../W03/README.md#2-variables-and-input) |
| Tell an int, a float, and a string apart, and convert input | [Week 3, variables](../W03/README.md#2-variables-and-input) |
| Work out math in the right order, and use `+=` `-=` `*=` `/=` `%=` | [Week 3, math](../W03/README.md#3-doing-the-math) |
| Say if an expression is `True` or `False` | [Week 4, true or false](../W04/README.md#1-true-or-false) |
| Write `if`, `if` / `else`, and `if` / `elif` / `else` | [Week 4, decisions](../W04/README.md#2-making-decisions) |

---

## 1. Number conversions

![109 in decimal, 1101101 in binary, and 6D in hex, with arrows in both directions between each pair.](./images/six-ways.svg)

| From | To | How |
| --- | --- | --- |
| Decimal | Binary | Subtract the biggest place that fits. Write 1 if it fits, and 0 if it doesn't |
| Binary | Decimal | Add the places that have a 1 |
| Binary | Hex | Make groups of four from the **right**, and change each group |
| Hex | Binary | Change each digit to **four** bits |
| Hex | Decimal | Multiply each digit by its place (1, 16, 256), and add |
| Decimal | Hex | Divide by 16, and read the remainders **up** |

Here's 109 to binary:

![The places are 64, 32, 16, 8, 4, 2, 1. The digits are 1, 1, 0, 1, 1, 0, 1.](./images/to-binary-2.svg)

And binary to hex:

![0110 is 6. 1101 is 13, which is D.](./images/to-hex.svg)

Before you start, write these at the top of your paper:

```text
128  64  32  16  8  4  2  1
A=10  B=11  C=12  D=13  E=14  F=15
```

---

## 2. Computer history

![1830s, Charles Babbage. 1843, Ada Lovelace. 1936, universal machine. 1945, John von Neumann. 1950, Turing Test. 1951, UNIVAC.](./images/timeline.svg)

| | What to know |
| --- | --- |
| **Charles Babbage** | Designed the Analytical Engine, a general computer, in the 1800s. He never finished it |
| **Ada Lovelace** | Published instructions for the Analytical Engine. Often called the first programmer |
| **Universal machine** | One machine that can do any job, if you change its program. Alan Turing described it |
| **John von Neumann** | Wrote the report on the stored program: keep the program in memory, along with the data |
| **Turing Test** | A judge types questions to a person and a computer. If the judge can't tell which is which, the computer passes |
| **UNIVAC** | One of the first computers made to be sold. The Census Bureau got the first one. It called the 1952 election on TV |

Don't mix up Turing's two ideas. The **universal machine** is about what a computer can **do**. The **Turing Test** is about whether one can **seem human**.

The sources for these are on the [week 2 page](../W02/README.md#where-the-facts-come-from).

---

## 3. Python basics

- **Comments** start with `#`. Python skips them.
- **Variable names** use letters, numbers, and underscores. They can't start with a number, have a space, or be a reserved word such as `if`.
- **Types:** `12` is an `int`, `12.0` is a `float`, and `"12"` is a string.
- **Input** is always a string. Use `int()` or `float()` before you do math with it.

| Shortcut | Means |
| --- | --- |
| `x += 5` | `x = x + 5` |
| `x -= 5` | `x = x - 5` |
| `x *= 5` | `x = x * 5` |
| `x /= 5` | `x = x / 5`. Always gives a float |
| `x %= 5` | `x = x % 5`. Keeps the remainder |

**Order of operations:** parentheses, then `**`, then `*` `/` `//` `%`, then `+` `-`. Ties go left to right.

To trace a program, make a column for each variable, and do **one line at a time**:

![n goes 6, 10, 30, 28, 8, and 4.0. The screen shows 4.0.](./images/update-3.svg)

---

## 4. Making decisions

- `=` **stores** a value. `==` **asks** whether two values are equal.
- `and` needs both to be true. `or` needs at least one. `not` flips it.
- Order: math, then comparisons, then `not`, then `and`, then `or`.

| Write | What runs |
| --- | --- |
| `if` | The block, or nothing |
| `if` / `else` | One or the other |
| `if` / `elif` / `else` | Only the **first** one that's `True`, or the `else` |

![age is 35 and member is "yes". price goes from 12 to 8, and the screen shows Pay 8.](./images/price-3.svg)

When you write code, check for a **colon** at the end of each `if`, `elif`, and `else` line, the **indented** block under it, and `int()` or `float()` around any number you ask for.

---

## Practice test

Do it on paper first, with no calculator, and without running anything.

### Conversions

1. 111001<sub>2</sub> to decimal
2. 58<sub>10</sub> to binary
3. 1011111<sub>2</sub> to hex
4. B4<sub>16</sub> to binary
5. 4E<sub>16</sub> to decimal
6. 189<sub>10</sub> to hex

### History

Match each one with **Babbage**, **Lovelace**, **von Neumann**, **universal machine**, **Turing Test**, or **UNIVAC**.

7. The Census Bureau bought the first one.
8. A report from 1945 said to keep the program in memory.
9. Change the program, and the same machine does a different job.
10. The Analytical Engine was this person's design.
11. This person published steps for the Analytical Engine to follow.
12. It's about whether a computer can seem human.

### Read Python

13. Which of these can be variable names? `score_1`, `1_score`, `my score`, `_score`, `score!`, `else`
14. What type is each one? `"3.5"`, `8`, `8 / 2`, `int("8")`, `input("Age: ")`
15. What's in each one? `30 - 4 ** 2 / 8`, `29 % 6 + 29 // 6`, `(3 + 5) // 3 * 2`
16. What does this print?

    ```python
    # points = 100
    points = 20
    points -= 6
    points *= 2
    points %= 10
    print("points:", points)
    ```

17. The user types 4 both times. What does this print?

    ```python
    a = input("First: ")
    b = int(input("Second: "))
    print(a + "1")
    print(b + 1)
    ```

18. `m = 7` and `n = 2`. True or false? `m >= 7 and n > 2`, `m % n == 1 or n == 0`, `not m != 7`
19. What does this print when `g` is 75? 60? 40?

    ```python
    if g >= 60:
        print("pass")
        if g < 70:
            print("barely")
    else:
        print("not yet")
    print("bye")
    ```

### Write Python

20. Ask for a name, and print `Hello,` and the name. Start with a comment that says what the program does.
21. Ask for a temperature in Celsius, which may have a decimal point. Print it in Fahrenheit. Multiply by 9, divide by 5, and add 32.
22. Ask for two whole numbers. Print the bigger one, or `same` if they're equal.
23. Ask for the hour, from 0 to 23. Print `morning` before 12, `afternoon` from 12 to 17, and `evening` after that.

<details>
<summary>Answers: conversions and history</summary>

1. 57\. That's 32 + 16 + 8 + 1.
2. 111010\. That's 32 + 16 + 8 + 2.
3. 5F. The groups are 0101 and 1111.
4. 10110100\. B is 1011, and 4 is 0100.
5. 78\. That's 4 × 16 + 14.
6. BD. 189 ÷ 16 is 11, which is B, with 13 left over, which is D.
7. UNIVAC
8. von Neumann
9. Universal machine
10. Babbage
11. Lovelace
12. Turing Test

</details>

<details>
<summary>Answers: read Python</summary>

13. `score_1` and `_score`. The others start with a number, have a space, have a symbol, and are a reserved word.
14. String, int, float, int, and string. `8 / 2` is 4.0, because `/` always gives a float.
15. 28.0, 9, and 4. The first is 30 - 16 / 8, and the `/` makes it a float. The second is 5 + 4. The third is 8 // 3 * 2, which is 2 * 2.
16. `points: 8`. The first line is a comment. Then 20, 14, 28, 8.
17. `41`, and then `5`. `a` is a string, so `+` joins. `b` is an int, so `+` adds.
18. `False`, `True`, `True`. In the last one, `m != 7` is `False`, and `not` flips it.
19. 75: pass, bye. 60: pass, barely, bye. 40: not yet, bye.

</details>

<details>
<summary>Answers: write Python</summary>

Yours can look different and still be right.

20. The comma after `Hello` goes inside the quotes.

    ```python
    # Says hello to the user.
    name = input("Name: ")
    print("Hello,", name)
    ```

21. For 20, it prints 68.0.

    ```python
    c = float(input("Celsius: "))
    f = c * 9 / 5 + 32
    print("Fahrenheit:", f)
    ```

22. Without `int()`, Python would compare them as text, and say that 9 is bigger than 10.

    ```python
    a = int(input("First: "))
    b = int(input("Second: "))
    if a > b:
        print(a)
    elif b > a:
        print(b)
    else:
        print("same")
    ```

23. Test the edges: 11, 12, 17, and 18.

    ```python
    hour = int(input("Hour: "))
    if hour < 12:
        print("morning")
    elif hour <= 17:
        print("afternoon")
    else:
        print("evening")
    ```

</details>

---

## Practice on a computer

| File | What it does |
| --- | --- |
| [conversion_quiz.py](./examples/conversion_quiz.py) | Asks six conversions, one of each kind, with new numbers every time. You don't have to understand the code for Test 1 |
| [price.py](./examples/price.py) | The program we trace in the slides. Try different ages and answers |

There's also a `fix_me.py` with five mistakes to find in [week 3](../W03/examples/fix_me.py) and [week 4](../W04/examples/fix_me.py). To check a conversion of your own, use [check.py](../W01/examples/check.py) from week 1.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all four decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
