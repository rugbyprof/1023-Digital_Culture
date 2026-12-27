---
marp: true
theme: msu
size: 16:9
paginate: true
title: Functions and charts
description: SUM, MIN, MAX, AVERAGE, RANDBETWEEN, IF, formatting, and charts.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-excel-dark.png)

<!-- _class: title -->

### CMPS 1023 / EXCEL 3 OF 3

## Functions and charts

Six functions, and a chart that makes the point.

<!-- Last of three. All six functions are on the Test 3 topic list. Formatting and charts are for the assignment. -->

---

<!-- _class: walk -->

## Add up a range

![Total 320, smallest 75, biggest 90, and average 80, with their formulas.](../images/functions.svg)

The **name**, then a **range** in parentheses. The range is the gold part.

<!-- SUM is much better than =D4+D5+D6+D7. If you insert a row in the middle of the range, Excel stretches the range to fit. The AutoSum button types SUM for you, but check the range that it picks. -->

---

## Four that use a range

| Function | It gives you | Bake sale |
| --- | --- | ---: |
| `=SUM(D4:D7)` | The **total** | $320.00 |
| `=MIN(D4:D7)` | The **smallest** | $75.00 |
| `=MAX(D4:D7)` | The **biggest** | $90.00 |
| `=AVERAGE(D4:D7)` | The **average** | $80.00 |

You've used these before. Python has `sum`, `min`, and `max` too.

An **empty** cell isn't counted in an average. A **zero** is.

<!-- That last line matters for grades: a blank for a missing quiz doesn't change the average, and a 0 does. -->

---

## RANDBETWEEN

`=RANDBETWEEN(1,6)` rolls a **die**: a whole number from 1 to 6. It can be 1 or 6, too.

- Every time the sheet changes, it **rolls again**.
- Press **F9** to roll without changing anything.

Good for games, drawings, and making up **test** data.

Not good for anything you need to stay the **same**.

<!-- Show the Dice sheet in bake_sale.xlsx. On a Mac laptop it's Fn and F9. To keep a roll, copy it and use Paste Special, Values. Compare with range in Python, which leaves out the last number. This one includes it. -->

---

## IF

Make more next time, if we sold 40 or more:

```text
=IF(C4>=40, "Yes", "No")
```

| Part | Here |
| --- | --- |
| A **question** that's true or false | `C4>=40` |
| What to show if it's **true** | `"Yes"` |
| What to show if it's **false** | `"No"` |

Commas between the parts. **Quotes** around words.

<!-- Say it out loud as: if C4 is at least 40, then Yes, otherwise No. The answers can also be numbers or more math, such as =IF(D4>80,D4*0.1,0). -->

---

<!-- _class: compact -->

## You already know this one

```python
if sold >= 40:
    print("Yes")
else:
    print("No")
```

```text
=IF(C4>=40, "Yes", "No")
```

We sold **40** cookies, **25** brownies, and **60** lemonades.

What does each one get? Which one is **close**?

<!-- Cookies Yes, brownies No, lemonade Yes. Cookies are the close one: >= includes 40 itself. With > it would be No. One difference between the two: equals is = in Excel, and == in Python. -->

---

## Make it easy to read

| To | Do this |
| --- | --- |
| Fix `#####`, or cut-off words | Double-click the line between the column **letters** |
| Put a title over the whole table | Select the cells, and **Merge & Center** |
| Make headings stand out | **Bold**, a bigger size, a fill color |
| Separate the parts | **Borders** |
| Add your name at the top of the page | **Insert**, Text, **Header & Footer** |

All of it is so someone else can **read** it, not so it's fancy.

<!-- These are the formatting skills in the assignment. To set an exact column width, drag the line between the letters and watch the number of pixels, or right-click the letter and choose Column Width, which uses characters and not pixels. Header & Footer switches to Page Layout view. Go to the View tab, Normal, to go back. -->

---

<!-- _class: walk -->

## Hiding isn't changing

![The column shows 8, 8, 9, and 8 dollars. The total shows 32.](../images/round.svg)

8 + 8 + 9 + 8 is **33**. Why does it say **32**?

<!-- The Decrease Decimal button changes what you see, and not what's stored. The real numbers are 8, 7.50, 9, and 7.50, which add up to 32. Excel is right. This comes up in the assignment, where the total may be a little off for the same kind of reason. -->

---

## Percents

A percent is a **fraction** in disguise. **10%** is stored as **0.1**.

| You type | It's stored as | 80 times it |
| --- | :---: | ---: |
| `10%` | 0.1 | **8** |
| `0.1` | 0.1 | **8** |
| `10` | 10 | **800** |

Type the **%** sign.

If an answer is 100 times too big, look here first.

<!-- This is a common mistake in the assignment. If the cell is already formatted as a percent, typing 10 gives 10%. It's the plain cells that catch people. -->

---

## Pick a chart

| To show | Use |
| --- | --- |
| Which is **bigger** | A **column** or **bar** chart |
| How it changed over **time** | A **line** chart |
| **Parts** of one whole | A **pie** chart |

1. Select the **labels** and the **numbers** together.
2. Choose **Insert**, and pick a chart.
3. Give it a **title** that says what it shows.

Don't select the **total**. A pie would count everything twice.

<!-- A pie only makes sense if the pieces add up to 100%. It gets hard to read with more than about five or six slices, especially small ones. A 3D pie looks nice, but the tilt makes the slices in front look bigger. The assignment asks for one, so it's worth talking about. The Finished sheet has a flat pie. -->

---

## Before you turn it in

- Do the **totals** make sense?
- Press **Ctrl ~**. Is every calculation a **formula**?
- Any `#####` or other errors?
- Does the chart have a **title**, and can you read all of it?
- Look at **print preview**. Does it fit on one page?
- Is it saved as an **Excel** file?

<!-- These match what the assignment asks for. Print preview is File, Print. To move the chart onto the same page, drag it under the table, or choose Fit Sheet on One Page. -->

---

<!-- _class: dark -->

## What will it show?

A1 to A4 hold **10**, **20**, **30**, and **0**.

1. `=SUM(A1:A4)`
2. `=AVERAGE(A1:A4)`
3. `=MAX(A1:A4)-MIN(A1:A4)`
4. `=IF(A2>20, "big", "small")`
5. `=RANDBETWEEN(5,5)`

What would number 2 be if A4 were **empty**?

<!-- 1: 60. 2: 15. 3: 30. 4: small, because 20 isn't more than 20. 5: 5. If A4 were empty, the average would be 20. -->

---

## Your turn

Finish the **Practice** sheet:

1. In **F4**, use IF to show Yes or No. Fill it down.
2. Total the sales in **D8**, and the amount to give back in **E8**.
3. Use MIN, MAX, and AVERAGE in **D9**, **D10**, and **D11**.
4. Make a **column chart** of the sales. Give it a title.
5. Check it with the **Finished** sheet.

Then find the four mistakes in [fix_me.xlsx](../examples/fix_me.xlsx).

<!-- F4: =IF(C4>=40,"Yes","No"). D8: =SUM(D4:D7), 320. E8: 32. D9: 75. D10: 90. D11: 80. For the chart, select A4:A7, hold Ctrl (Command on a Mac), and select D4:D7. The mistakes: E4 needs $B$1. D6 is a typed 90 and not a formula. The total in D8 leaves out row 7. The average in D9 divides by 3 when there are 4. -->

---

<!-- _class: dark -->

## What to Remember

- **SUM**, **MIN**, **MAX**, **AVERAGE**: the name, and a range.
- **RANDBETWEEN** picks a whole number, and picks again whenever the sheet changes.
- **IF** needs a question, an answer for true, and an answer for false.
- Hiding decimals doesn't **change** the number.
- A **pie** is for parts of one whole.

Next: the Excel **assignment**.

<!-- If time is short, skip make it easy to read and picking a chart, and leave them for the assignment. Keep all six functions. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
