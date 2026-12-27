---
marp: true
theme: msu
size: 16:9
paginate: true
title: Protecting yourself
description: Phishing, passwords, MFA, updates, and careers in cybersecurity.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-security-dark.png)

<!-- _class: title -->

### CMPS 1023 / CYBERSECURITY 3 OF 3

## Protecting yourself

Four habits stop a lot of trouble. Then: people get paid for this.

<!-- Last of three. This part isn't on the Test 3 topic list. It replaces the older job numbers, which were from about 2008 to 2017, and adds what students can do for themselves. -->

---

## Would anyone bother with me?

Yes. Many attacks aren't aimed at anybody. They're sent to **everybody**.

In 2025, the FBI's Internet Crime Complaint Center got:

- **1,008,597** complaints
- **$20.9 billion** in reported losses, up 26% from 2024

And those are only the people who **reported** it.

<!-- Source: FBI IC3 2025 annual report, ic3.gov. That's roughly 2,760 complaints a day. The report comes out each spring, so check for a newer one. -->

---

## What people reported most in 2025

| Kind of crime | Complaints |
| --- | ---: |
| **Phishing and spoofing** | 191,561 |
| **Extortion** | 89,129 |
| **Investment scams** | 72,984 |
| **Personal data breach** | 67,456 |
| **Paid, but never got it** (or never got paid) | 56,478 |

Not one of these needs a genius in a hoodie. Many start with a **message**.

<!-- Source: FBI IC3 2025 annual report, by complaint count. The FBI calls the last one non-payment/non-delivery. Spoofing means pretending to be someone else, such as faking a caller ID. -->

---

## Four habits

| | Habit | It helps when |
| :---: | --- | --- |
| 1 | **Spot phishing**, and report it | Someone tries to trick you |
| 2 | Use **strong passwords** | Someone guesses, or has a leaked list |
| 3 | Turn on **MFA** | Someone has your password anyway |
| 4 | **Update** your software | Someone uses a known flaw |

Each one is a **countermeasure**.

<!-- These are the four steps in Secure Our World, from CISA, the U.S. Cybersecurity and Infrastructure Security Agency: cisa.gov/secure-our-world. -->

---

<!-- _class: walk -->

## 1. Spot phishing

![A made-up email with five numbered clues.](../images/phish.svg)

**Phishing** is a message that tricks you into giving something away. What are the five clues?

<!-- A made-up message. 1: the address isn't the campus one. 2: a threat, and a deadline. 3: it doesn't know your name. 4: it asks for your password and your code. 5: the link goes somewhere else. Bad spelling used to be a clue. AI writes clean messages now, so its absence proves nothing. -->

---

## The five clues

1. The **address** isn't from where it says it's from
2. It wants you to **panic**, and hurry
3. It doesn't know your **name**
4. It asks for your **password** or a **code**
5. The **link** goes somewhere else

A good fake may have only **one** or **two** of these. Perfect spelling doesn't mean it's real.

> Don't use the link. Go to the site yourself, the way you always do.

<!-- Nobody real asks for your password or your code, by email, text, or phone. Verizon's 2026 breach report says tricks by text and phone call worked 40% more often than email ones, so do the same with texts and calls: hang up, and call the number you already have. -->

---

<!-- _class: walk -->

## Read the address

![In a long address, the real site is the part just before the first single slash.](../images/link.svg)

1. Find the first **single** slash, after the `https://`.
2. Read the part just **before** it. That's who you're talking to.

`https` and a lock mean the connection is private. They **don't** mean the site is honest.

<!-- These are made-up addresses. The last two pieces before the slash are the ones that count for a .com or a .edu. Some countries use three, as in .co.uk. When in doubt, don't click: type the address you know. On a phone, press and hold a link to see it. -->

---

<!-- _class: dark -->

## Real, or fake?

1. "Your package couldn't be delivered. Pay $1.99 here."
2. A text from "Mom": "New phone! Can you send me $300?"
3. A sign-in code you **didn't** ask for.
4. Your professor emails from a Gmail address: "Are you free? I need gift cards."

What would you **do** about each one?

<!-- Treat all four as fake until you check another way. 1: go to the carrier's site and type in the tracking number. 2: call Mom at the number you already have. 3: someone may have your password. Don't share the code, and change the password from the real site. 4: nobody's professor needs gift cards. In every case, use a way to reach them that you already had. -->

---

## If you already clicked

It happens to careful people. **Fast** matters more than embarrassed.

1. **Change the password**, from the real site. Change it anywhere else you used it.
2. **Turn on MFA**, if it's off.
3. If money or a card was involved, **call the bank**.
4. If it's a school or work account, **tell IT** right away.
5. **Report it**: `ic3.gov` or `reportfraud.ftc.gov`

<!-- Say this one plainly: nobody should be in trouble for reporting. People who are afraid to tell IT give the attacker more time. -->

---

## 2. Strong passwords

| Do | Don't |
| --- | --- |
| Make it **long**: 15 characters or more | Trust `P@ssw0rd1` because it has symbols |
| Use a **different** one everywhere | Use one good password for everything |
| Let a **password manager** remember them | Keep them in a note called "passwords" |
| Change it if it may have **leaked** | Change it every 90 days for no reason |

Four or five **random** words are long, and easier to remember.

<!-- These follow NIST SP 800-63B-4 (2025). It tells sites to require at least 15 characters when a password is the only thing protecting the account, not to require mixtures of symbols, not to make people change passwords on a schedule, and to allow password managers. Lots of sites haven't caught up. Random means picked by dice or by a password manager. A song lyric isn't random. -->

---

<!-- _class: compact -->

## Long beats weird

If a computer picks the characters at random, how many passwords are there?

```python
print(94 ** 8)     # 8 characters, any kind
print(26 ** 15)    # 15 lowercase letters
```

```text
6095689385410816
1677259342285725925376
```

The long, plain one has about **275,000 times** as many.

[password_check.py](../examples/password_check.py) uses this. Try it with a **made-up** password.

<!-- 94 is the number of characters you can type on a US keyboard, not counting space. ** is a power, from week 3. This is only for random passwords. "password" has 8 letters, and it's the first one anybody tries. -->

---

<!-- _class: walk -->

## 3. Turn on MFA

![A password, plus your phone, lets you in.](../images/mfa.svg)

**Multifactor authentication:** you need two different **kinds** of proof.

- Someone with only your password is **stuck**.
- An app is better than a text message, but **either one** beats nothing.
- **Never** read the code to anybody, or approve a sign-in you didn't start.

Start with your **email**. It can reset everything else.

<!-- The third kind is something you are, such as a fingerprint. Two passwords aren't MFA: they're the same kind. If students ask about passkeys: they replace the password, unlock with your phone or laptop, and don't work on a fake site. Use them where they're offered. -->

---

## 4. Update, and back up

**Update:** in Verizon's 2026 report, **31%** of breaches started with a flaw in software. It was the most common way in.

- Turn on **automatic** updates for your phone, laptop, and browser.
- "Remind me later" is a **vulnerability**.

**Back up:** keep a copy somewhere that isn't **always connected** to your computer.

- It saves you from ransomware, theft, and coffee.

<!-- Source: Verizon 2026 Data Breach Investigations Report. It's the first time software flaws passed stolen passwords as the way in. That report is about organizations, not people at home. An update announces the flaw to everybody, so attackers go looking for the people who haven't installed it. -->

---

## Check yourself

Do these this week:

- MFA is on for your **email**
- Your email password isn't used **anywhere else**
- Your phone and laptop **update** on their own
- Your phone locks itself, and needs a code
- Your schoolwork is saved in **two** places

How many did you already have?

<!-- Don't make anyone share their score. For the online section, ask them to write about one that they changed, without giving any passwords or account names. -->

---

## People get paid for this

**Information security analyst**, in the United States:

| | |
| --- | --- |
| Pay in the middle (May 2025) | **$129,180** a year |
| Growth, 2025 to 2035 | **21%**, much faster than average |
| Openings | About **14,100** a year |

Half earn more than the pay in the middle, and half earn less. New graduates usually start lower.

<!-- Source: U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, Information Security Analysts. The page is updated about once a year, so check the numbers before each semester. Most of these jobs ask for a bachelor's degree, and often some experience. -->

---

## It isn't only for programmers

| If you like | You might |
| --- | --- |
| Puzzles | Test systems by trying to break in, **with permission** |
| Criminal justice | Investigate computer crimes |
| Business | Decide which risks to fix first |
| Writing or teaching | Help people spot scams |
| Health care | Protect patient records |
| Politics or law | Write the policies |

<!-- The original slides made this point too: look for people in other fields, not only computer science. Ask what major each person is in, and find the security job in it. -->

---

## At Midwestern State

You're already in a class that **counts**.

| | Hours | Courses |
| --- | :---: | --- |
| **Minor** in Cybersecurity | 19 | CMPS 1023, 1044, 3613, 3663, and 4663 twice, on different topics |
| **Certificate** in Cybersecurity | 12&#8209;14 | CMPS 1023 or 1044; 2084 (majors) or 3613 (others); 3663; 4663 |

Requirements change. Check the **[catalog](https://catalog.msutexas.edu/)**, or ask an advisor, before you plan around this.

<!-- CHECK BEFORE TEACHING. The hours and courses are from the original slides. The department's website still lists both programs, but the course lists haven't been checked against the current catalog. -->

---

## How to get started

- **Take the classes**, and do the work in them.
- **Practice** where it's allowed: online courses, and capture-the-flag games made for beginners.
- **Read** the news about break-ins. Ask what the vulnerability was.
- **Help** someone in your family turn on MFA.

> Only test systems you own, or have written permission to test. Anything else can be a crime, even if you're only curious.

<!-- Capture-the-flag games are puzzles on systems built to be attacked. picoCTF, from Carnegie Mellon University, is free and made for beginners. -->

---

## Your turn

You get this text: *"Bank Alert: $900 was sent from your account. Not you? Sign in now: bank-alerts.example"*

1. Which **clues** do you see?
2. What should you do **instead** of using the link?
3. If you'd already typed in your password, what would you do **first**?
4. Which of the **four habits** would have saved you, even then?

<!-- 1: panic, a hurry, no name, a link that isn't the bank's usual address. 2: open the bank's app, or call the number on the back of the card. 3: change the password from the real site or app, and call the bank. 4: MFA, as long as you didn't give them the code too. -->

---

<!-- _class: dark -->

## What to Remember

- If a message makes you **panic**, slow down. Go there yourself.
- **Long** passwords, and a **different** one everywhere.
- Turn on **MFA**, and start with your email. Never share a code.
- Let your devices **update**. Keep a second copy.
- Security jobs need more than programmers.

Next: use the topic list to study for Test 3.

<!-- If time is short, skip the password math and the how to get started slide. Keep the five clues, reading the address, and MFA. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
