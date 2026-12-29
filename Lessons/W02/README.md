# History of computing

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 2**

How did we get from people doing arithmetic with pencils to a computer in every pocket? This lesson goes with two episodes of *The Machine That Changed the World*, a TV series from 1992.

## Do it in this order

1. Print the **handout**, or open it next to the video.
2. **Watch** the episode, and fill in the handout as you go. Your instructor will tell you where to find it.
3. Then go through the **slides**, and fill in what you missed.

| Part | Topic | Goes with | Slides |
| :---: | --- | --- | --- |
| 1 | [The idea of a computer](#1-the-idea-of-a-computer) | [Giant Brains](./Giant_Brains_Video_Handout_Spring_27.pdf), page 1 | [HTML](./decks/1-the-idea.html) · [PDF](./decks/1-the-idea.pdf) · [source](./decks/1-the-idea.md) |
| 2 | [Giant brains](#2-giant-brains) | [Giant Brains](./Giant_Brains_Video_Handout_Spring_27.pdf), page 2 | [HTML](./decks/2-giant-brains.html) · [PDF](./decks/2-giant-brains.pdf) · [source](./decks/2-giant-brains.md) |
| 3 | [Open for business](#3-open-for-business) | [Inventing the Future](./Inventing_the_Future_Video_Handout_Spring_27.pdf), pages 1 and 2 | [HTML](./decks/3-open-for-business.html) · [PDF](./decks/3-open-for-business.pdf) · [source](./decks/3-open-for-business.md) |
| 4 | [Software and chips](#4-software-and-chips) | [Inventing the Future](./Inventing_the_Future_Video_Handout_Spring_27.pdf), page 2 | [HTML](./decks/4-software-and-chips.html) · [PDF](./decks/4-software-and-chips.pdf) · [source](./decks/4-software-and-chips.md) |

After this lesson you should be able to:

- say what a universal machine is, and why it matters
- say who Babbage, Lovelace, von Neumann, and Turing were, and what each one did
- explain what UNIVAC was, and why it was famous
- put the big inventions in order, and say what each one made possible

---

## Know these for Test 1

These six are on the [topic list](../W05/CMPS_1023_Test_1_Topic_List.pdf).

| | What to know |
| --- | --- |
| **Universal machine** | One machine that can do any job, if you change its program. Alan Turing described it in 1936 |
| **Charles Babbage** | Planned the Difference Engine and the Analytical Engine in the 1800s. The second was a design for a general computer. He never finished either one |
| **Ada Lovelace** | Published instructions for the Analytical Engine in 1843. Often called the first programmer |
| **John von Neumann** | Wrote the 1945 report on the stored program: keep the program in memory, along with the data |
| **Turing Test** | A judge types questions to a person and a computer. If the judge can't tell which is which, the computer passes |
| **UNIVAC** | One of the first computers made to be sold. The Census Bureau bought the first, in 1951. It called the 1952 election on TV |

---

## 1. The idea of a computer

![Analytical Engine in 1837, a program in 1843, the universal machine in 1936, Z3 in 1941, Colossus in 1944, ENIAC in 1946, and EDSAC in 1949.](./images/time-1.svg)

"Computer" used to be a **job**. People did arithmetic all day, to make tables for ships, builders, and armies. They made mistakes, and that's what got Babbage started.

His Analytical Engine had the same parts that a computer has now:

![The mill is like the processor, the store is like memory, punched cards are like the program, and the printer is like a screen.](./images/engine.svg)

What makes a computer different from other machines is that it's **universal**. Change the program, and it does something else.

![A music program, a map program, and a game program all go into the same machine, which does three different jobs.](./images/universal.svg)

---

## 2. Giant brains

| Where | Who | What |
| --- | --- | --- |
| Germany | Konrad Zuse | **Z3**, 1941. It used telephone relays, and binary |
| England | Tommy Flowers | **Colossus**, 1944. It helped read secret messages, and was a secret until the 1970s |
| United States | John Mauchly and Presper Eckert | **ENIAC**, 1946. It weighed 30 tons, and had about 18,000 tubes |
| England | Freddie Williams's team | The first **stored program**, 1948 |
| England | Maurice Wilkes | **EDSAC**, 1949. The first stored-program computer in everyday use |

Six women programmed ENIAC with cables and switches. A new problem could take days to set up. The **stored program** fixed that:

![Before, the program was cables and switches outside the memory. After, the program and the data are both in memory.](./images/stored.svg)

In 1950, Alan Turing asked if a machine could think, and said how you might test it:

![A judge types questions to a person and to a computer without seeing either one, and has to say which is which.](./images/turing-test.svg)

In a 2025 study, judges picked a computer as the human 73% of the time. It had been told to act like a person. Does that mean it can think?

---

## 3. Open for business

![UNIVAC and LEO in 1951, IBM 650 in 1953, FORTRAN in 1957, the first chip in 1958, a better chip in 1959, the Moon in 1969, and the Apple II in 1977.](./images/time-2.svg)

- **UNIVAC** was built by the ENIAC team for the Census Bureau, which was drowning in punch cards.
- **LEO** was built by a tea shop company in London, to keep track of things like the cost of cake.
- On **election night in 1952**, UNIVAC said early that Eisenhower would win by a lot. People didn't believe it, and it wasn't reported until late that night. It was right.
- **IBM** came late, and won anyway. The IBM 650 cost less, and worked with the punch cards that customers already had.

---

## 4. Software and chips

Programs were hard to write, until **compilers** could turn readable words into machine code. **FORTRAN** (1957) was for science, and **COBOL** (1960) was for business.

![A compiler turns total = a + b into 1s and 0s that the machine can run.](./images/compiler.svg)

The machines got smaller as the switches did:

![A vacuum tube is one switch, big and hot. A transistor is one switch, small and cool. A chip is many switches in one piece.](./images/shrink.svg)

Wiring thousands of parts by hand was the **tyranny of numbers**. **Jack Kilby** (1958) and **Robert Noyce** (1959) each found a way to make the parts and the connections in one piece. The military and NASA bought the first ones, the price fell, and by 1977 you could buy an **Apple II** for your home.

---

## Practice

1. Is a pocket calculator a universal machine? Why, or why not?
2. Babbage never finished his engines. Why do we still talk about him?
3. What did you have to do to give ENIAC a new problem? How did the stored program change that?
4. What does the Turing Test measure? What **doesn't** it tell you?
5. On election night, why wasn't UNIVAC's prediction reported right away?
6. What was the "tyranny of numbers," and what solved it?
7. Put these in order: UNIVAC, Analytical Engine, Apple II, ENIAC, integrated circuit.
8. Someone says, "ENIAC was the first computer." Do you agree?

<details>
<summary>Some answers</summary>

1. No. It can only do arithmetic, and you can't change its program.
2. His plan for the Analytical Engine had the parts of a modern computer, about a hundred years early.
3. You moved cables and set switches, which could take days. With a stored program, you load a new one into memory.
4. It measures whether a computer can seem human in a conversation. It doesn't tell you whether it understands or thinks.
5. The experts expected a close race, and it had only a few votes to go on.
6. Computers had so many parts that wiring them together by hand was slow and full of mistakes. The integrated circuit, or chip, makes them all in one piece.
7. Analytical Engine, ENIAC, UNIVAC, integrated circuit, Apple II.
8. It depends on what you mean by "computer." It was the first that was electronic and could do many kinds of jobs. Zuse's Z3 ran from a program earlier, and Colossus was electronic earlier. The first stored program ran in Manchester in 1948.

</details>

---

## Where the facts come from

| Fact | Source |
| --- | --- |
| What's in each episode | [Virginia Tech's outline of the series](https://ei.cs.vt.edu/~history/TMTCTW.html) |
| Babbage and his engines | [Computer History Museum](https://www.computerhistory.org/babbage/charlesbabbage/), and [the engines](https://www.computerhistory.org/babbage/engines/) |
| Ada Lovelace | [Computer History Museum](https://www.computerhistory.org/babbage/adalovelace/) |
| Turing's universal machine | [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/turing/) |
| The Turing Test in 2025 | [Jones and Bergen](https://arxiv.org/abs/2503.23674) |
| Z3 | [Computer History Museum, 1941](https://www.computerhistory.org/timeline/1941/) |
| Colossus | [The National Museum of Computing](https://www.tnmoc.org/colossus) |
| ENIAC | [Computer History Museum, 1946](https://www.computerhistory.org/timeline/1946/), and [Wikipedia](https://en.wikipedia.org/wiki/ENIAC) |
| The 1945 report | [Wikipedia](https://en.wikipedia.org/wiki/First_Draft_of_a_Report_on_the_EDVAC) |
| The first stored programs | [Wikipedia, Manchester Baby](https://en.wikipedia.org/wiki/Manchester_Baby), and [Cambridge, EDSAC's log](https://www.cl.cam.ac.uk/relics/elog.html) |
| Punch cards and UNIVAC | Census Bureau: [punch cards](https://www.census.gov/about/history/bureau-history/census-innovations/technology/hollerith-machine.html), [UNIVAC](https://www.census.gov/about/history/bureau-history/census-innovations/technology/univac-i.html) |
| LEO | [Computer History Museum, 1951](https://www.computerhistory.org/timeline/1951/) |
| Election night | [Computer History Museum](https://computerhistory.org/blog/have-you-got-a-prediction-for-us-univac/) |
| IBM 650, and FORTRAN | IBM: [650](https://www.ibm.com/history/650), [FORTRAN](https://www.ibm.com/history/fortran) |
| Grace Hopper | [Yale University](https://president.yale.edu/biography-grace-murray-hopper) |
| Transistor, chips, and Moore's law | Computer History Museum: [transistor](https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/), [Kilby](https://www.computerhistory.org/siliconengine/all-semiconductor-solid-circuit-is-demonstrated/), [Noyce](https://www.computerhistory.org/siliconengine/practical-monolithic-integrated-circuit-concept-patented/), [Moore](https://www.computerhistory.org/siliconengine/moores-law-predicts-the-future-of-integrated-circuits/) |
| Tyranny of numbers | [Wikipedia](https://en.wikipedia.org/wiki/Tyranny_of_numbers) |
| Chips on Apollo | [Computer History Museum](https://computerhistory.org/blog/silicon-chips-take-man-to-the-moon/) |
| Apple II | [Computer History Museum, 1977](https://www.computerhistory.org/timeline/1977/) |

Looked up in December 2026.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all four decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
