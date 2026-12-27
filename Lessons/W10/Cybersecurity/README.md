# Cybersecurity

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 10**

What are we protecting, who from, and how? This lesson gives you the ideas and the words people use to talk about security, and four habits that protect you.

You don't need to know any programming for this one.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [What are we protecting?](#1-what-are-we-protecting) | [HTML](./decks/1-cia-triad.html) · [PDF](./decks/1-cia-triad.pdf) · [source](./decks/1-cia-triad.md) |
| 2 | [Threats, attacks, and defenses](#2-threats-attacks-and-defenses) | [HTML](./decks/2-threats-and-defenses.html) · [PDF](./decks/2-threats-and-defenses.pdf) · [source](./decks/2-threats-and-defenses.md) |
| 3 | [Protecting yourself](#3-protecting-yourself) | [HTML](./decks/3-protect-yourself.html) · [PDF](./decks/3-protect-yourself.pdf) · [source](./decks/3-protect-yourself.md) |

**Studying for Test 3?** Parts 1 and 2 cover everything under *Cyber Security* on the [topic list](../../W12/CMPS_1023_Test_3_Topic_List.pdf). Part 3 is for you.

**Also this week:** [choose a topic for your presentation](../README.md#1-choose-a-topic).

After this lesson you should be able to:

- name the three goals in the CIA triad, and say which one an attack hurts
- explain the two parts of confidentiality, and the two parts of integrity
- use the eight security words correctly
- name the three aspects of security, and the question each one asks
- spot a phishing message, and say what to do about it

---

## 1. What are we protecting?

The official definition of **information security**, from NIST:

> The protection of information and information systems from unauthorized access, use, disclosure, disruption, modification, or destruction in order to ensure confidentiality, integrity, and availability.

Those last three are the **CIA triad**.

![A triangle: confidentiality, integrity, and availability, around information and systems.](./images/cia-all.svg)

| Goal | Part | It means | Lost when |
| --- | --- | --- | --- |
| **Confidentiality** | Data | Private information isn't shown to people who shouldn't have it | A stranger reads your medical record |
| | Privacy | You have a say in what's collected about you, and who gets it | An app sells your location, and never told you |
| **Integrity** | Data | Information changes only in the ways it's supposed to | Someone changes a grade |
| | System | The system does its job, and nobody has tampered with it | A hidden program records what you type |
| **Availability** | | The right people can get to it when they need it | A website is flooded with fake traffic |

One attack can hit more than one goal. Ransomware can hit all three.

The goals also pull against each other. Three passwords would keep people out, and you'd be one of them. Security is choosing a good balance.

---

## 2. Threats, attacks, and defenses

One stolen bike has all eight words in it:

![A thief attacks a thin cable lock to get to a 400 dollar bike.](./images/bike-5.svg)

Then you buy a better lock, and make a rule:

![A steel U-lock stops the attack. The policy is to always lock it to the rack.](./images/bike-7.svg)

| Word | In plain words | The bike | Your email |
| --- | --- | --- | --- |
| **System resource** (asset) | What you're protecting | The bike | Your account |
| **Vulnerability** | A weakness | A thin cable lock | A password you use everywhere |
| **Adversary** (threat agent) | Who attacks, or might | A thief | Someone with a list of leaked passwords |
| **Threat** | What could happen | It could be stolen | They could get in |
| **Risk** | How likely, and how bad | A busy rack, and $400 | Likely, and email resets everything else |
| **Attack** | Someone does it on purpose | Cutting the lock | Trying the leaked password |
| **Countermeasure** | What you do to stop or limit it | A steel U-lock | A new password, and MFA |
| **Security policy** | The rules for protecting it | Always lock it to the rack | Staff must use MFA |

A **threat** could happen. An **attack** is happening.

### Why it's hard

- The attacker needs one way in. You have to find all of them.
- When it works, nothing happens, so it looks like a waste of money.
- It's never finished. You have to keep watching.
- It's often added at the end, after everything is built.
- People see it as something that gets in the way.

### Three aspects of security

![Specification and policy, implementation and mechanism, correctness and assurance.](./images/aspects.svg)

| Aspect | The question | A gradebook |
| --- | --- | --- |
| **Specification & policy** | What is it supposed to do? | Only the teacher can change a grade |
| **Implementation & mechanism** | How does it do it? | A login, MFA, and a list of who can edit |
| **Correctness & assurance** | Does it really work? | Sign in as a student, and try to change one |

---

## 3. Protecting yourself

In 2025 the FBI's Internet Crime Complaint Center got 1,008,597 complaints, with $20.9 billion in reported losses. Phishing and spoofing was the most common kind.

### 1. Spot phishing

![A made-up phishing email with five numbered clues.](./images/phish.svg)

1. The **address** isn't from where it says it's from.
2. It wants you to **panic**, and hurry.
3. It doesn't know your **name**.
4. It asks for your **password** or a **code**.
5. The **link** goes somewhere else.

A good fake may have only one or two of these. Don't use the link. Go to the site yourself, the way you always do.

![In a long address, the real site is the part just before the first single slash.](./images/link.svg)

**If you already clicked:** change the password from the real site, turn on MFA, call the bank if money was involved, and tell IT if it's a school or work account. Report it at [ic3.gov](https://www.ic3.gov/) or [reportfraud.ftc.gov](https://reportfraud.ftc.gov/).

### 2. Use strong passwords

- Make them **long**: 15 characters or more. Four or five random words work well.
- Use a **different** one everywhere, and let a password manager remember them.
- Change one if it may have leaked. You don't need to change it on a schedule.

[password_check.py](./examples/password_check.py) shows why long beats weird. Run it with a **made-up** password, not one you use.

### 3. Turn on MFA

![A password, plus your phone, lets you in.](./images/mfa.svg)

**Multifactor authentication** asks for two different kinds of proof. Start with your email, because it can reset everything else. Never read a code to anybody.

### 4. Update, and back up

Turn on automatic updates. Keep a second copy of your files somewhere that isn't always connected to your computer.

### Working in cybersecurity

In the United States, the middle pay for an information security analyst was $129,180 in May 2025. The Bureau of Labor Statistics expects 21% growth from 2025 to 2035, with about 14,100 openings a year. There's work for people from business, criminal justice, health care, and writing, too.

Midwestern State has a **minor** and a **certificate** in Cybersecurity, and this course can count toward them. Check the [catalog](https://catalog.msutexas.edu/) or ask an advisor for the current requirements.

Only test systems you own, or have written permission to test.

---

## Practice

1. Which goal was lost: confidentiality, integrity, or availability?
   - a. A clinic emails your test results to the wrong person.
   - b. Someone adds a zero to the amount on an invoice.
   - c. A power failure takes down the registration site.
2. What's the difference between **data confidentiality** and **privacy**?
3. What's the difference between **data integrity** and **system integrity**?
4. Which word is it?
   - a. "Passwords must have at least 15 characters."
   - b. The front door has a broken lock.
   - c. Someone could walk in at night.
   - d. Someone walks in and takes a laptop.
   - e. You install an alarm.
   - f. The laptop.
5. A flood could ruin the computers in a basement. Is that a threat? Is it an attack?
6. Two offices have the same broken lock. One is empty, and one is full of laptops. Which one has more risk, and why?
7. A school's policy says to back up every night. The program runs every night, but nobody has ever tried to get a file back. Which of the three aspects is missing?
8. Who are you really talking to at `https://school.example.free-prizes.test/login`?

<details>
<summary>Answers</summary>

1. a. Confidentiality. b. Integrity. c. Availability.
2. Data confidentiality keeps private information from people who shouldn't have it. Privacy is about you having a say in what's collected, and who gets it.
3. Data integrity means the information changes only in the ways it's supposed to. System integrity means the system does its job, and nobody has tampered with it.
4. a. Security policy. b. Vulnerability. c. Threat. d. Attack. e. Countermeasure. f. System resource.
5. It's a threat, because it could do harm. It isn't an attack, because nobody is doing it on purpose.
6. The one with laptops. The weakness is the same, but there's more to lose, and more reason to break in.
7. Correctness and assurance: does it really work?
8. `free-prizes.test`. It's the part just before the first single slash. `school.example` was put in front to fool you.

</details>

---

## Where the facts come from

| Fact | Source |
| --- | --- |
| Definition of information security | [NIST SP 800-12, Revision 1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-12r1.pdf) |
| The security words | [RFC 4949, Internet Security Glossary](https://www.rfc-editor.org/rfc/rfc4949) |
| Complaints and losses in 2025 | [FBI IC3 2025 annual report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf) |
| Password advice | [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html) |
| The four habits | [CISA, Secure Our World](https://www.cisa.gov/secure-our-world) |
| How breaches start | [Verizon, 2026 Data Breach Investigations Report](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds) |
| Pay and jobs | [Bureau of Labor Statistics, Information Security Analysts](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm) |

Looked up in December 2026. The FBI, Verizon, and BLS numbers change every year.

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for all three decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).

These slides are based on the older *CyberSecurity, An Introduction* slides for this course.
