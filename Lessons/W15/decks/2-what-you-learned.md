---
marp: true
theme: msu
size: 16:9
paginate: true
title: What you learned
description: How the weeks fit together, what to keep, and where to go next.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-respond-dark.png)

<!-- _class: title -->

### WEEK 15, 2 OF 2

## What you learned

Remember when you couldn't read binary?

<!-- The last lesson. Nothing on it is graded, and there's no final exam, so keep it light. -->

---

## No final exam

That's right. There **isn't** one.

- **This week:** comments on two videos
- **Friday, May 7:** the last day of class
- **Late work:** 5 points a day, for up to a week

Look at your grades on **D2L** today. If something's missing or looks wrong, email me **now**, and not in June.

<!-- Dates are from the schedule. Finals week is May 10, and this course has nothing due then. -->

---

<!-- _class: walk -->

## One text message, the whole course

![Send 20 dollars to Mom. Week 1, bytes. Week 2, history. Weeks 3 to 7, Python. Week 9, culture. Week 10, security. Week 11, big data.](../images/one-text.svg)

You could explain **every box** now. In January, how many could you?

<!-- Weeks 5, 8, and 12 were the test reviews. Week 11 was also Excel, and week 13 was the chart. The next slides open up a few of these boxes. -->

---

## Inside the message

"Hi" is two letters. The computer sees **two bytes**:

| Letter | Decimal | Hex | Binary |
| :---: | :---: | :---: | :---: |
| H | 72 | 48 | 0100 1000 |
| i | 105 | 69 | 0110 1001 |

Can you still go from one column to the **next**?

Try **72** on paper. It's 64 and 8.

<!-- 72 is 64 + 8, so 01001000. Split it into 0100 and 1000, which are 4 and 8, so hex 48. 105 is 64 + 32 + 8 + 1, so 01101001, and hex 69. The codes come from ASCII. -->

---

## Is there enough money?

```python
balance = 50
amount = 20

if amount <= balance:
    balance = balance - amount
    print("Sent! You have", balance, "left.")
else:
    print("You don't have enough.")
```

What does it print? What if the amount is **50**? What if it's **-20**?

<!-- "Sent! You have 30 left." With 50, it sends, and 0 is left, because of the <=. With -20, it says sent, and the balance goes UP to 70. That's a real kind of bug: nobody checked that the amount was more than 0. Fix it with: if amount > 0 and amount <= balance. This is testing the edges, from weeks 4 and 5. -->

---

## Is it really from Mom?

> "Hi its mom, I lost my phone. This is my new number. Send $200 today please, its an emergency"

- What do you **notice**?
- What do you do **first**?
- Which one is it: a **threat**, a **vulnerability**, or an **attack**?

<!-- New number, a hurry, money, and an emergency. Call the old number, or ask something only she'd know. It's an attack, because it's happening now. The vulnerability is that people who are scared for family act fast. This is week 10. -->

---

## Millions of messages

A company sees **who** sends money, **when**, and **how much**.

- It could **spot** a stolen account
- It could **guess** who'd pay back a loan
- It could be **wrong** about you

Which of those would you want? Who should get to **decide**?

<!-- Weeks 9 and 11. Spotting what's strange is a use we listed. Guessing who'd pay back is common too, and it raises the question of who's missing from the data. There isn't one right answer to the last question. -->

---

## What will you still use in five years?

| You learned | You'll use it to |
| --- | --- |
| **Break** a problem into steps | Do almost anything |
| **Test** the edges | Find the mistake before your boss does |
| **SIFT** | Not get fooled |
| **MFA**, and long passwords | Keep your accounts |
| Explain it **out loud** | Get a job, and keep it |

You may forget hex. That's **okay**.

<!-- Ask which one they'd put first. Let them argue. -->

---

## You did some hard things

- You wrote programs that **work**
- You read a serious article, and took a **position**
- You taught a **class**

A lot of people think they "aren't computer people."

There's no such thing. There are people who've **practiced**, and now you're one of them.

<!-- The position is the week 9 and 12 essay question. The class they taught is the video. -->

---

## Want more?

- **Keep writing Python.** Make something small that you'd use: a tip calculator, a chore list, a quiz
- **Take another class.** The next step is a programming course. Ask your advisor which one fits your degree
- **Help somebody.** Set up MFA for your grandmother
- **Stay curious.** The next big thing is already somebody's class project

<!-- Which course comes next depends on the student's major, so send them to an advisor. Add the MSU course you recommend here, if you like. The computer science department can help non-majors too. -->

---

## One last program

**course_quiz.py** asks ten questions from the **whole** semester, and tells you **where to look** when you miss one.

It isn't graded. Can you get **eight**?

Then open it, and read the **code**. In January, that would have looked like another language.

Now you can **read** it.

<!-- It's on the lesson page. There are 30 questions, so it's different every time. If they want a challenge: add five questions of their own. -->

---

## Tell me how it went

- What helped you **most**?
- What should I **change**?
- What did you want **more** of?

Send me an email, or put it in the **course evaluation**, if you get one.

It helps the people who take it **next**.

<!-- The honest answers come after grades, so say that it's fine to write later. -->

---

<!-- _class: dark -->

## What to Remember

- Computers do **what people tell them to**.
- Ask **who** made it, and who it leaves **out**.
- When something wants you to hurry, **slow down**.
- Break it into **steps**. Test the **edges**.
- You can **learn** this. You already did.

**You made it!** Have a great summer.

<!-- That's the whole course. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
