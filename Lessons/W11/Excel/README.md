# Excel

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 11**

A spreadsheet is a grid that does the math for you. When one number changes, everything that depends on it changes too.

This goes with the [Big Data](../README.md) lesson. You'll need it for the [Excel assignment](../1023_Excel_Assignment_Spring_27.pdf) and for Test 3.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [Cells and formulas](#1-cells-and-formulas) | [HTML](./decks/1-cells-and-formulas.html) · [PDF](./decks/1-cells-and-formulas.pdf) · [source](./decks/1-cells-and-formulas.md) |
| 2 | [Copying formulas](#2-copying-formulas) | [HTML](./decks/2-copying-formulas.html) · [PDF](./decks/2-copying-formulas.pdf) · [source](./decks/2-copying-formulas.md) |
| 3 | [Functions and charts](#3-functions-and-charts) | [HTML](./decks/3-functions-and-charts.html) · [PDF](./decks/3-functions-and-charts.pdf) · [source](./decks/3-functions-and-charts.md) |

Follow along in the practice workbook: **[bake_sale.xlsx](./examples/bake_sale.xlsx)**.

**Studying for Test 3?** These slides cover everything under *Excel* on the [topic list](../../W12/CMPS_1023_Test_3_Topic_List.pdf).

After this lesson you should be able to:

- name rows, columns, cells, and ranges
- write a formula that uses cells, and see the formulas in a sheet
- copy a formula with the fill handle
- say when a reference should be relative, and when it should be absolute
- use SUM, MIN, MAX, AVERAGE, RANDBETWEEN, and IF
- format a table, and make a chart that fits the data

---

## 1. Cells and formulas

![Cell C5, which holds 25, is where column C and row 5 cross.](./images/part-cell.svg)

| Word | It means | Here |
| --- | --- | --- |
| **Row** | A line of cells going across. It has a number | `5` |
| **Column** | A line of cells going up and down. It has a letter | `C` |
| **Cell** | Where a row and a column cross | `C5` |
| **Range** | A group of cells that touch | `C4:C7` |

A **formula** starts with `=`. The cell shows the answer, and the formula bar shows the formula.

![D4 shows 80 dollars, and the formula bar shows =B4*C4.](./images/formula-1.svg)

Use the **cell** and not the number in it. `=2*40` and `=B4*C4` give the same answer today, but only the second one is still right after the price changes.

**Show Formulas:** press **Ctrl** and the **~** key to see every formula. Press it again to go back.

| You see | Usually |
| --- | --- |
| `#####` | The column is too narrow |
| `#NAME?` | A misspelled function, or text without quotes |
| `#VALUE!` | Math with text in it |
| `#DIV/0!` | Dividing by zero, or by an empty cell |
| `#REF!` | A cell it needed was deleted |

---

## 2. Copying formulas

The **fill handle** is the small square in the lower-right corner of the cell. Drag it to copy a formula.

![D5, D6, and D7 are filled in by dragging the handle down from D4.](./images/fill-1.svg)

Each copy uses its own row: `=B4*C4`, `=B5*C5`, and so on. These are **relative references**. They change when you copy them.

Sometimes one of them shouldn't change. Here the 10% is in only one place, B1:

![Filled down without dollar signs, E5 is 0, E6 is an error, and E7 is 150 dollars.](./images/abs-1.svg)

The copies used B2, B3, and B4. Dollar signs pin it down:

![Every formula uses $B$1.](./images/abs-3.svg)

| | You write | Copied down one row |
| --- | :---: | :---: |
| **Relative** | `B1` | `B2` |
| **Absolute** | `$B$1` | `$B$1` |

If there's only **one** of it, pin it. Click on the reference in the formula and press **F4** to add the dollar signs. On a Mac, press **Command T**.

---

## 3. Functions and charts

| Function | It gives you |
| --- | --- |
| `=SUM(D4:D7)` | The total |
| `=MIN(D4:D7)` | The smallest |
| `=MAX(D4:D7)` | The biggest |
| `=AVERAGE(D4:D7)` | The average. Empty cells aren't counted, but zeros are |
| `=RANDBETWEEN(1,6)` | A random whole number from 1 to 6. It changes whenever the sheet does |
| `=IF(C4>=40,"Yes","No")` | Yes if C4 is at least 40, and No if it isn't |

### Things to watch for

- **Hiding decimals doesn't change the number.** The cells still hold every digit, so a column can look like it adds up wrong when it doesn't.
- **10% is stored as 0.1.** If you type `10` without the percent sign, your answers may be 100 times too big.
- **Leave the total out of a pie chart.** It would count everything twice.

### Which chart?

| To show | Use |
| --- | --- |
| Which is bigger | A column or bar chart |
| How it changed over time | A line chart |
| Parts of one whole | A pie chart |

---

## Getting ready for the assignment

| You'll need to | See |
| --- | --- |
| Add a header with your name | Part 3, *Make it easy to read* |
| Type percents, and copy a formula with an absolute reference | Part 3, *Percents*, and part 2 |
| Hide the decimals | Part 3, *Hiding isn't changing* |
| Add up a column | Part 3, *Add up a range* |
| Merge and center, borders, column widths | Part 3, *Make it easy to read* |
| Make a pie chart with a title | Part 3, *Pick a chart* |

---

## The practice files

| File | What's in it |
| --- | --- |
| [bake_sale.xlsx](./examples/bake_sale.xlsx) | **Practice**: fill in the yellow cells. **Finished**: check your work. **Dice**: two dice, with RANDBETWEEN |
| [fix_me.xlsx](./examples/fix_me.xlsx) | **Four mistakes for you to find.** Three of them give no error message |

---

## Practice

1. Which is the row, and which is the column, in `F12`?
2. How many cells are in the range `B2:D4`?
3. What does a cell show if you type `A1+A2` with no equals sign?
4. You copy `=C2*$H$1` from D2 down to D3. What's the formula in D3?
5. You copy `=C2*H1` from D2 down to D3. What's the formula now? Why could that be a problem?
6. A1 to A5 hold 4, 8, 15, 16, and 7. What do you get from SUM, MIN, MAX, and AVERAGE?
7. Write a formula that shows `Pass` if B2 is 60 or more, and `Try again` if it isn't.
8. Write a formula that picks a random number from 1 to 100.
9. A column shows 3, 3, and 3, and its SUM shows 10. How can that be?
10. Find the four mistakes in [fix_me.xlsx](./examples/fix_me.xlsx).

<details>
<summary>Answers</summary>

1. The column is F, and the row is 12.
2. Nine: three columns by three rows.
3. The text `A1+A2`.
4. `=C3*$H$1`
5. `=C3*H2`. If the number you need is only in H1, H2 is the wrong cell.
6. 50, 4, 16, and 10.
7. `=IF(B2>=60,"Pass","Try again")`
8. `=RANDBETWEEN(1,100)`
9. The decimals are hidden. Each one might be 3.33, which adds up to 9.99, and that shows as 10.
10. The formula in E4 needs `$B$1`, and then has to be filled down again. D6 is a number someone typed, and should be `=B6*C6`. The total in D8 leaves out row 7, and should be `=SUM(D4:D7)`. The average in D9 divides by 3, but there are four items. `=AVERAGE(D4:D7)` does the counting for you.

</details>

---

## Where the facts come from

The shortcuts and the way RANDBETWEEN works are from Microsoft's help pages: [show formulas](https://support.microsoft.com/en-us/excel/show-and-print-formulas), [keyboard shortcuts](https://support.microsoft.com/en-us/office/keyboard-shortcuts-in-excel-1798d9d5-842a-42b8-9c99-9b7213f0040f), and [RANDBETWEEN](https://support.microsoft.com/en-us/office/randbetween-function-4cc7f0d1-87dc-4eb7-987f-a469ab381685). The bake sale is made up.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all three decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
