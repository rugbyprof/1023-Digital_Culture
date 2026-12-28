---
marp: true
theme: msu
size: 16:9
paginate: true
title: Excel
description: Test 3 review of cells, ranges, references, and functions.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-test-3-dark.png)

<!-- _class: title -->

### TEST 3 REVIEW 4 OF 4

## Excel

Know the parts, and predict what a formula will do.

<!-- Last of four. Excel is the most hands-on part of the list, so have the practice workbook open. The topic list gives definitions for the parts of a sheet. -->

---

<!-- _class: walk -->

## The parts of a sheet

![Cell B4 is selected, with the fill handle in its corner. The range C4 to C6 is highlighted.](../images/parts.svg)

**Row** 4 goes across. **Column** B goes down. They cross at **cell** B4. The gold **range** is C4:C6. The small square on B4 is the **fill handle**.

<!-- Rows have numbers, and columns have letters. The letter always goes first in a cell's name. The colon in a range means through. -->

---

<!-- _class: walk -->

## Relative references

![D4 holds =B4*C4. Filled down, D5 holds =B5*C5 and D6 holds =B6*C6.](../images/relative.svg)

Drag the fill handle, and the copies **change** to match their own row.

<!-- This is what you see with Show Formulas turned on, which is Ctrl and the ~ key. The reference is relative to where the formula is. -->

---

<!-- _class: walk -->

## When that goes wrong

![E4 is $24.00, E5 is $0.00, and E6 is a VALUE error. The formula in E6 is =D6*B3.](../images/wrong.svg)

E4 has `=D4*B1`. Copied down, B1 turned into B2, and then **B3**, which is a word.

<!-- B2 is empty, so Excel treats it as 0, and there's no error message. That's worse than the error, because nobody notices. -->

---

<!-- _class: walk -->

## Absolute references

![Every row uses B1. The answers are $24.00, $19.20, and $9.60.](../images/absolute.svg)

Dollar signs hold it still. `$B$1` is **still** `$B$1` in every copy.

<!-- If there's only one of it, pin it. D4 stays relative, because each row has its own sales. -->

---

## Six functions

With the food truck's sales in D4:D6, which are 300, 240, and 120:

| Function | It gives you | Here |
| --- | --- | --- |
| `=SUM(D4:D6)` | the total | 660 |
| `=MIN(D4:D6)` | the smallest | 120 |
| `=MAX(D4:D6)` | the biggest | 300 |
| `=AVERAGE(D4:D6)` | the average | 220 |
| `=IF(D4>200,"Good","Slow")` | one answer or the other | Good |
| `=RANDBETWEEN(1,10)` | a random whole number, 1 to 10 | it changes |

<!-- RANDBETWEEN can give 1 or 10, and it picks again every time the sheet changes. In IF, text goes in quotes: question, answer if true, answer if false. -->

---

<!-- _class: dark -->

## Quick quiz

1. How many cells are in `A1:B5`?
2. F2 has `=E2*$H$1`. You fill it down to F4. What's in F4?
3. F2 has `=E2+D2`. You copy it to F9. What's in F9?
4. C1 to C4 hold 6, 0, 2, and 12. What are MIN and AVERAGE?
5. B7 is 18. What does `=IF(B7>=18,"Yes","No")` show?

<!-- 1: 10. 2: =E4*$H$1. 3: =E9+D9. 4: 0 and 5. The zero counts. 5: Yes, because 18 is equal to 18. -->

---

## Your turn

1. Write a formula that adds up B2 through B20.
2. Write a formula that shows `Order more` if C5 is under 10, and `OK` if it isn't.
3. The price of gas is in G1. Miles are in A2 to A30, and each mile uses 0.04 gallons. What goes in B2, so you can fill it down?

More practice: fill in **food_truck.xlsx**. It tells you if you're right.

<!-- 1: =SUM(B2:B20). 2: =IF(C5<10,"Order more","OK"). 3: =A2*0.04*$G$1. Without the dollar signs, only the first row would be right. The workbook is in the examples folder. -->

---

<!-- _class: dark -->

## What to Remember

- Rows are **numbers**. Columns are **letters**. A **range** has a colon.
- The **fill handle** copies a formula.
- **Relative** changes when you copy it. **Absolute** has `$`, and doesn't.
- **Ctrl ~** shows the formulas.
- `IF` needs three things: a **question**, and two **answers**.

Next: **Test 3**. Good luck!

<!-- If time is short, do the wrong and right copies, and the quick quiz. The study guide on the lesson page has a full practice test with answers. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
