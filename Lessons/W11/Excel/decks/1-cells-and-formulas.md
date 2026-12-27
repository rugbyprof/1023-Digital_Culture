---
marp: true
theme: msu
size: 16:9
paginate: true
title: Cells and formulas
description: Rows, columns, cells, ranges, and a first formula.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-excel-dark.png)

<!-- _class: title -->

### CMPS 1023 / EXCEL 1 OF 3

## Cells and formulas

A grid that does the math for you.

<!-- First of three. Rows, columns, cells, ranges, and Show Formulas are on the Test 3 topic list. Open examples/bake_sale.xlsx and follow along. The slides use the numbers from its Finished sheet. -->

---

## Why not just use a calculator?

Your club has a bake sale. Four things to sell, and 10% goes to charity.

You add it all up. Then someone says the cookies should have been **$2.50**.

- With a calculator, you start **over**.
- With a spreadsheet, you change **one** number.

Everything else fixes itself.

<!-- That's the whole reason spreadsheets exist. Everything today builds toward it. -->

---

<!-- _class: walk -->

## Row

![Row 5, the brownies, is gold.](../images/part-row.svg)

**Rows** go **across**. They have **numbers**.

<!-- Topic list: horizontal lines represented by numbers. Row 5 is everything about brownies. Rows 1 and 2 aren't shown yet. -->

---

<!-- _class: walk -->

## Column

![Column C, the number sold, is gold.](../images/part-column.svg)

**Columns** go **up and down**. They have **letters**.

<!-- Topic list: vertical lines represented by letters. A column on a building stands up, too. After Z comes AA. -->

---

<!-- _class: walk -->

## Cell

![Cell C5, which holds 25, is gold.](../images/part-cell.svg)

A **cell** is where a row and a column **cross**. This one is **C5**: letter first, then number.

<!-- Topic list: an intersection of a row and a column. The box in the upper left shows the active cell, the one you clicked. The long bar next to it is the formula bar. -->

---

<!-- _class: walk -->

## Range

![Cells C4 to C7 are gold.](../images/part-range.svg)

A **range** is a group of cells that **touch**. This one is **C4:C7**. Read the colon as "to."

<!-- Topic list: a group of adjacent cells. A range can be more than one column: A4:C7 is a block of twelve cells. -->

---

## Three things you can put in a cell

| | For example | Excel puts it |
| --- | --- | --- |
| **Text** | `Cookies` | On the **left** |
| **A number** | `40` | On the **right** |
| **A formula** | `=B4*C4` | Shows the **answer** |

A number sitting on the **left** is a warning. Excel may think it's **text**.

<!-- That's how they come out by default, until you change the alignment. Excel usually marks a number stored as text with a small green triangle, too. This is the string and number difference from week 3. -->

---

<!-- _class: walk -->

## Your first formula

![D4 holds =B4*C4.](../images/formula-0.svg)

Click **D4**. Type `=B4*C4`, and press Enter. Every formula starts with **=**.

<!-- Without the equals sign, it's only text. You can click B4 and C4 instead of typing their names. Star means multiply, the same as Python. -->

---

<!-- _class: walk -->

## It shows the answer

![D4 shows 80 dollars, and the formula bar shows =B4*C4.](../images/formula-1.svg)

The **cell** shows the answer. The **formula bar** shows how it got there.

<!-- The dollar sign and decimals are formatting. The value is 80. -->

---

<!-- _class: walk -->

## Change one number

![C4 is now 50, and D4 shows 100 dollars.](../images/formula-2.svg)

Sold 50, not 40? Change **C4**. The answer changes **by itself**.

<!-- This is the payoff. It's why the formula says B4 and C4, and not 2 and 40. -->

---

## Use the cell, not the number

| You type | It shows | Change the price, and… |
| --- | :---: | --- |
| `=2*40` | 80 | it's **wrong**, and nothing tells you |
| `=B4*C4` | 80 | it's **right** |

Same answer today. Only one of them is right tomorrow.

<!-- Typing the number in is called hard-coding. -->

---

## The math

| | Type | Example |
| --- | :---: | --- |
| Add, subtract | `+` `-` | `=D4+D5` |
| Multiply, divide | `*` `/` | `=B4*C4` |
| Power | `^` | `=B4^2` |

Multiplying comes before adding. **Parentheses** go first.

`=80+75/2` is **117.5**, but `=(80+75)/2` is **77.5**.

<!-- The same order as Python, and as math class. One difference: a power is ^ here, and ** in Python. -->

---

## Show the formulas

Press **Ctrl** and the **~** key. Press it again to go back.

| Cell | Normally | With Show Formulas |
| --- | --- | --- |
| **D4** | $80.00 | `=B4*C4` |
| **D5** | $75.00 | `=B5*C5` |

This is called **Show Formulas**. It's the fastest way to find a mistake.

<!-- On the topic list as Ctrl ~. The key is in the upper left of most keyboards, under Esc. You don't need Shift. It works on a Mac too, with Control and not Command. It's also a button on the Formulas tab. The columns get wider while it's on, and go back after. -->

---

## When it goes wrong

| You see | Usually |
| --- | --- |
| `#####` | Nothing's wrong. The **column** is too narrow |
| `#NAME?` | A misspelled function, or text without quotes |
| `#VALUE!` | Math with **text** in it |
| `#DIV/0!` | Dividing by zero, or by an **empty** cell |
| `#REF!` | A cell it needed was **deleted** |

The worst mistakes don't show any message. The answer is just **wrong**.

<!-- To fix #####, double-click the line between the column letters. -->

---

<!-- _class: dark -->

## What will it show?

B4 is **2** and C4 is **40**. What do you get from each one?

1. `=B4+C4`
2. `B4*C4`
3. `=C4/B4`
4. `=C4/B2` (B2 is empty)

What do you call `B4:C7`? How many cells is it?

<!-- 1: 42. 2: the text B4*C4, because there's no equals sign. 3: 20. 4: #DIV/0!. B4:C7 is a range, two columns by four rows, 8 cells. -->

---

## Your turn

Open [bake_sale.xlsx](../examples/bake_sale.xlsx) to the **Practice** sheet.

1. What's in cell **B6**? What's the **range** for all four prices?
2. In **D4**, write the formula for the cookie sales.
3. Change the cookie price to **$2.50**. What does D4 show now?
4. Press **Ctrl** and **~**. What changed?

<!-- 1: $1.50, and B4:B7. 2: =B4*C4. 3: $100.00. 4: D4 shows the formula. Have them put the price back to $2. -->

---

<!-- _class: dark -->

## What to Remember

- **Rows** have numbers. **Columns** have letters.
- A **cell** is where they cross. A **range** is a group of cells that touch.
- Every formula starts with **=**.
- Use the **cell**, not the number in it.
- **Ctrl ~** shows the formulas.

Next: write it **once**, and copy it.

<!-- If time is short, skip the math and the three things you can put in a cell. Keep the four words, the first formula, and Show Formulas. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
