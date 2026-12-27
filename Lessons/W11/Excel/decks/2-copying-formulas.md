---
marp: true
theme: msu
size: 16:9
paginate: true
title: Copying formulas
description: The fill handle, and relative and absolute references.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-excel-dark.png)

<!-- _class: title -->

### CMPS 1023 / EXCEL 2 OF 3

## Copying formulas

Write it once. Then tell Excel which part must not move.

<!-- Second of three. The fill handle, relative references, and absolute references are on the Test 3 topic list. Step 8 of the Excel assignment depends on this deck. -->

---

<!-- _class: walk -->

## The fill handle

![D4 is selected, with a small square in its lower-right corner.](../images/fill-0.svg)

See the small square in the corner? That's the **fill handle**.

<!-- The topic list says small black box in the lower-right corner of the active cell. In newer versions it's green. Here it's maroon so you can see it. The pointer turns into a thin black plus sign when you're on it. -->

---

<!-- _class: walk -->

## Drag it down

![D5, D6, and D7 are filled in with 75, 90, and 75 dollars.](../images/fill-1.svg)

Drag it **down** to D7. One formula, and four answers.

<!-- Or double-click the handle, and Excel fills down as far as the column next to it goes. -->

---

<!-- _class: walk -->

## What did it copy?

![The formulas are =B4*C4, =B5*C5, =B6*C6, and =B7*C7.](../images/fill-2.svg)

Not the **same** formula! Each row uses its **own** row.

<!-- Press Ctrl ~ in the real sheet to see this. Ask what the formula in D7 would be before showing it. -->

---

## Relative reference

`B4` doesn't really mean "B4." In a formula in D4, it means:

> The cell **two to the left** of me.

Copy it down one row, and "two to the left" is **B5**.

A **relative reference** **changes** when you copy it.

That's nearly always what you want. **Nearly.**

<!-- Topic list: a reference that changes when a formula is copied to a new cell, because it's interpreted in relation to the location of the cell holding the formula. Like next door: it means a different house depending on whose house you're in. -->

---

<!-- _class: walk -->

## Now, 10% for charity

![E4 holds =D4*B1.](../images/abs-0.svg)

The 10% is in **B1**. For cookies, `=D4*B1` is $8.00. **Right!** Fill it down.

<!-- Ask them to predict. Most will say it works. -->

---

<!-- _class: walk -->

## That's not right

![E5 is 0 dollars, E6 is a VALUE error, and E7 is 150 dollars.](../images/abs-1.svg)

Brownies give **nothing**. Cupcakes give **$150** out of $75 in sales. What happened?

<!-- Let them think about it. Two of the three wrong answers look like normal numbers. Only one shows an error. -->

---

<!-- _class: walk -->

## The 10% moved

![The formulas use B1, B2, B3, and B4.](../images/abs-2.svg)

It went down a row each time: **B1**, **B2**, **B3**, **B4**. Only the first one is 10%.

<!-- B2 is empty, so it counts as 0. B3 is the word Price, so it's #VALUE!. B4 is the cookie price, 2, so 75 times 2 is 150. -->

---

## Absolute reference

Put **dollar signs** in it: `$B$1`

An **absolute reference** **doesn't change** when you copy it.

| | You write | Copied down one row |
| --- | :---: | :---: |
| **Relative** | `B1` | `B2` |
| **Absolute** | `$B$1` | `$B$1` |

The `$` has nothing to do with **money**. Think of it as a **pin**.

<!-- Topic list: a reference that doesn't change when a formula is copied to another cell. Dollar signs are used to create absolute references. The first $ pins the column, and the second one pins the row. $B1 and B$1 pin only one of them. Those are called mixed, and they aren't on the topic list. -->

---

<!-- _class: walk -->

## Pin it down

![Every formula uses $B$1.](../images/abs-3.svg)

`D` still moves, and that's what we want. `$B$1` **stays**.

<!-- Shortcut: click on B1 inside the formula and press F4. On a Mac, press Command T, or F4 with Fn. Each press changes which parts are pinned. -->

---

<!-- _class: walk -->

## All four are right

![E4 to E7 show 8, 7.50, 9, and 7.50 dollars.](../images/abs-4.svg)

Now change **B1** to 20%. All four change at **once**.

<!-- That's the other reason to put 10% in its own cell. It's in one place, with a label, so anybody can find it and change it. -->

---

## Which one do I need?

Ask: when I copy this, should it **move**?

| | Should it move? | Write |
| --- | --- | :---: |
| Each row's own sales | **Yes** | `D4` |
| One tax rate, for everything | **No** | `$B$1` |
| Each student's own score | **Yes** | `C2` |
| The points possible on the test | **No** | `$C$1` |

If there's only **one** of it, pin it.

<!-- Your assignment has a formula like this. It multiplies something that changes on each row by one number that's the same for everybody. -->

---

<!-- _class: dark -->

## What will it be?

You copy each formula **down one row**. What does it turn into?

1. `=A2+B2`
2. `=A2*$F$1`
3. `=$A$2*$F$1`
4. `=C5-C4`

What if you copied number 1 one column to the **right** instead?

<!-- 1: =A3+B3. 2: =A3*$F$1. 3: no change. 4: =C6-C5. Copied right, number 1 is =B2+C2: the letters move, and the numbers stay. -->

---

## Your turn

On the **Practice** sheet:

1. Fill the sales formula from **D4** down to **D7**.
2. In **E4**, find the amount to give back. Pin the cell that needs it.
3. Fill down to **E7**. Do the answers make **sense**?
4. Change **B1** to 25%. Which cells changed?
5. Press **Ctrl** and **~**, and check that every row uses `$B$1`.

<!-- E4 is =D4*$B$1. The answers are 8, 7.50, 9, and 7.50. At 25% they're 20, 18.75, 22.50, and 18.75. If they skip the dollar signs, they'll see 8, 0, #VALUE!, and 150. Have them put B1 back to 10%. -->

---

<!-- _class: dark -->

## What to Remember

- The **fill handle** is the small square in the lower-right corner of the cell.
- A **relative** reference, `B1`, changes when you copy it.
- An **absolute** reference, `$B$1`, doesn't.
- If there's only **one** of it, pin it.
- **Look** at the answers. Wrong ones may not show an error.

Next: **functions**, and making it look good.

<!-- If time is short, do the Your Turn as a demo. Don't skip the 10% story. It's the hardest idea in this lesson, and it's on the test and in the assignment. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
