---
marp: true
theme: msu
size: 16:9
paginate: true
title: Giant brains
description: Zuse, ENIAC, Colossus, the stored program, and the Turing Test.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-history-dark.png)

<!-- _class: title -->

### CMPS 1023 / HISTORY OF COMPUTING 2 OF 4

## Giant brains

A war, a race, and a machine that weighed 30 tons.

<!-- Second of four. It goes with the rest of Giant Brains, and page 2 of the handout. -->

---

## Four teams, one idea

| Where | Who | What |
| --- | --- | --- |
| **Germany** | Konrad Zuse | Z3, 1941 |
| **England** | Tommy Flowers | Colossus, 1944 |
| **United States** | Mauchly and Eckert | ENIAC, 1946 |
| **England** | Williams; Wilkes | First stored programs, 1948 and 1949 |

Most of them **didn't know** about the others.

The war kept them apart. It also paid the bills.

<!-- Good for the handout's question about which wartime need pushed hardest. Codes and aiming guns are both good answers, with evidence. -->

---

## Germany: Konrad Zuse

- He was an engineer who was **tired of arithmetic**.
- The **Z3**, from 1941, used telephone **relays**, which click on and off.
- It counted in **binary**, like week 1.
- It was destroyed by bombs in **1943**.

He wanted to switch to faster parts. The government thought it would take too long.

<!-- A relay is a switch moved by a magnet. It's slow, because something has to move. The video says the Z1, his first one, was made at home. The Z3 is the first that fully worked. A copy is in a museum in Munich. -->

---

## England: Colossus

Germany's top commanders sent messages in a secret code. At **Bletchley Park**, people worked day and night to read them.

- **Tommy Flowers**, a telephone engineer, built **Colossus** to help.
- By the end of the war, there were **ten**.
- It was kept **secret** until the 1970s.

So for thirty years, the history books left it out.

<!-- Common mix-up: Turing worked at Bletchley Park on a different code, Enigma, with a different machine. He didn't design Colossus. The handout lists all three together, so it's worth saying. Colossus had one job, so it wasn't a universal machine. -->

---

## United States: ENIAC

| | |
| --- | --- |
| **Built for** | Working out where shells would land |
| **Weight** | 30 tons |
| **Parts** | About 18,000 vacuum tubes |
| **Speed** | 5,000 additions a second |
| **Shown to the public** | February 1946, after the war |

John **Mauchly** and Presper **Eckert** built it at the University of Pennsylvania. Herman **Goldstine** was their link to the Army.

Newspapers called it a "**giant brain**."

<!-- That's where the episode gets its name. A person needs hours for one path of a shell. Today's phones do billions of steps a second. -->

---

## The first programmers of ENIAC

They were six women, and they'd been **human computers**:

Kay **McNulty**, Betty **Jennings**, Betty **Snyder**, Marlyn **Wescoff**, Fran **Bilas**, and Ruth **Lichterman**

- There was no manual, and no programming **language**.
- They learned it from **diagrams**, and set it up with **cables and switches**.
- A new problem could take **days** to set up.

For decades, most histories left them out.

<!-- Kay McNulty is interviewed in the video as Kay Mauchly Antonelli. The computer did the arithmetic, and the people who used to do the arithmetic now told it what to do. This helps with the exit reflection. -->

---

<!-- _class: walk -->

## Keep the program in memory

![Before, the program was cables and switches outside the memory. After, the program and the data are both in memory.](../images/stored.svg)

It's called a **stored program**. To change jobs, load a new program. No cables.

**John von Neumann** described it in a report in **1945**.

<!-- On the Test 1 list. Nearly every computer since then works this way. It's what makes a universal machine practical. An app store is the same idea. -->

---

## Whose idea was it?

Von Neumann was already a **famous** mathematician.

The report had only **his** name on it. But he'd been meeting with the ENIAC team, including **Eckert and Mauchly**, and they'd been working on the idea too.

People still call it the **von Neumann** design.

Is that fair? Who **should** get the credit?

<!-- The report was a first draft, and Goldstine sent it out. It also hurt Eckert and Mauchly's chance at a patent. Compare group projects. -->

---

## The first ones that worked

**June 1948, Manchester.** Freddie Williams, Tom Kilburn, and Geoff Tootill run the first stored program. It's 17 instructions long.

**May 1949, Cambridge.** Maurice Wilkes finishes **EDSAC**, the first one that people could use every day.

Both were in **England**. The American team that started it had split up.

<!-- The handout lists Williams, Wilkes, and EDSAC. Wilkes had gone to a summer course about ENIAC in 1946. EDSAC comes back in deck 3, because a tea company copied it. -->

---

## So who was first?

| First to... | |
| --- | --- |
| **Plan** a general computer | Babbage, 1830s |
| **Run** from a program | Zuse's Z3, 1941 |
| Be **electronic** and do any job | ENIAC, 1945 |
| Run a **stored** program | Manchester, 1948 |

"First" depends on what you mean by **computer**.

<!-- John Atanasoff also built a small electronic one in Iowa around 1940. In 1973 a judge threw out the ENIAC patent, partly because of his work. The video leaves him out. ENIAC was running in late 1945, and was shown in February 1946. -->

---

<!-- _class: walk -->

## Can a machine think?

![A judge types questions to a person and to a computer without seeing either one, and has to say which is which.](../images/turing-test.svg)

In 1950, Alan **Turing** said to try this. If the judge can't **tell**, the computer passes the **Turing Test**.

<!-- On the Test 1 list. Turing called it the imitation game. It tests whether a machine can seem human in conversation. It doesn't look inside. -->

---

## Has one passed?

In a **2025** study, people chatted with a person and a computer for five minutes. They picked the **computer** as the human **73%** of the time.

- It had been told to **act** like a person.
- Turing's test asks if it can **seem** human.
- Does that mean it **thinks**?

What question would **you** ask, to tell them apart?

<!-- The study is by Jones and Bergen at UC San Diego, and the program was GPT-4.5. They call it the first evidence of a pass in the three-person version. 1992's video couldn't have known. There's no right answer to the third point, and it makes a good discussion post. -->

---

<!-- _class: dark -->

## Who, or what?

1. My report said to keep the program in memory.
2. I weighed 30 tons, and had 18,000 tubes.
3. I read secret messages, and nobody could talk about me.
4. We used to do the math by hand. Then we programmed the machine.
5. If you can't tell I'm a computer, I pass.

<!-- 1: von Neumann. 2: ENIAC. 3: Colossus. 4: the six ENIAC programmers. 5: the Turing Test. -->

---

## Your turn

Finish page 2 of the **Giant Brains** handout.

1. Which need in the war pushed computers the **most**? Give one piece of **evidence**.
2. Write your **one-sentence** summary.

For the summary, try this: "First a computer was ___, and then ___, because ___."

<!-- Evidence means a fact from the video, not only an opinion. -->

---

<!-- _class: dark -->

## What to Remember

- **War** paid for the first big computers.
- **ENIAC** was fast, but slow to set up.
- **Von Neumann:** keep the program in **memory**.
- **Turing Test:** can you tell it from a person?
- "First" depends on what you **mean**.

Next: who'd want to **buy** one?

<!-- If time is short, skip whose idea was it and so who was first. Von Neumann and the Turing Test are on the Test 1 list. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
