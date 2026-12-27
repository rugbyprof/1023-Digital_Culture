---
marp: true
theme: msu
size: 16:9
paginate: true
title: What are we protecting?
description: Information security and the CIA triad.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-security-dark.png)

<!-- _class: title -->

### CMPS 1023 / CYBERSECURITY 1 OF 3

## What are we protecting?

Three goals, and most of security fits inside them.

<!-- First of three. The CIA triad, with the two parts of confidentiality and of integrity, is on the Test 3 topic list. -->

---

## What have you locked today?

Your door. Your phone. Your car. Your laptop.

- What were you **protecting**?
- Who were you protecting it **from**?
- What would have happened if you **hadn't**?

Those three questions are most of cybersecurity.

<!-- Take a few answers out loud. Asset, adversary, and risk are hiding in the three questions, and they come back in part 2. -->

---

## Information security

The official definition, from NIST:

> The protection of information and information systems from unauthorized access, use, disclosure, disruption, modification, or destruction in order to ensure confidentiality, integrity, and availability.

In plain words: keep information **private**, keep it **right**, and keep it **there** when you need it.

<!-- NIST is the National Institute of Standards and Technology. The definition is from NIST SP 800-12, Revision 1. Unauthorized is the key word: the same action can be fine for one person and an attack from another. -->

---

<!-- _class: walk -->

## The CIA triad

![A triangle. Confidentiality at the top, integrity and availability at the bottom.](../images/cia-all.svg)

Three goals. Nothing to do with the spy agency.

<!-- A triad is just a group of three. Everything in this deck is one of these corners. -->

---

<!-- _class: walk -->

## C is for confidentiality

![Confidentiality is lit up. Only the right people see it.](../images/cia-c.svg)

Only the people who are **allowed** to see it can see it.

<!-- Lost when: someone reads your messages, a company's customer list leaks, somebody looks over your shoulder at the ATM. -->

---

## Two parts of confidentiality

| | It means | Lost when |
| --- | --- | --- |
| **Data confidentiality** | Private information isn't shown to people who shouldn't have it | A stranger reads your medical record |
| **Privacy** | **You** have a say in what's collected about you, and who gets it | An app sells your location, and never told you |

The first is about keeping a **secret**. The second is about having a **choice**.

<!-- A company can keep your data perfectly locked up and still violate your privacy, by collecting things it had no business collecting. The Test 3 topic list names both parts: data and privacy. -->

---

<!-- _class: walk -->

## I is for integrity

![Integrity is lit up. It's right, and it works right.](../images/cia-i.svg)

Nobody has changed it who **shouldn't** have.

<!-- Lost when: a student changes a grade, a virus changes files, someone edits the account number on an invoice. Nobody has to steal anything. -->

---

## Two parts of integrity

| | It means | Lost when |
| --- | --- | --- |
| **Data integrity** | Information changes only in the ways it's supposed to | Someone changes a grade from C to A |
| **System integrity** | The system does its job, and nobody has tampered with it | A hidden program on your laptop records what you type |

The first is about the **information**. The second is about the **machine**.

<!-- The Test 3 topic list names both parts: data and system. Integrity also includes two more long words. Authenticity: it's really from who it says it's from. Nonrepudiation: you can't later deny that you sent it. Accidents count too. A bug that scrambles records is a loss of integrity. -->

---

<!-- _class: walk -->

## A is for availability

![Availability is lit up. It's there when you need it.](../images/cia-a.svg)

The right people can get to it, **when** they need it.

<!-- Lost when: a website is flooded with fake traffic (a denial-of-service attack), ransomware locks a hospital's files, or somebody trips over the power cord. Availability is the corner people forget. -->

---

<!-- _class: dark -->

## Which one was lost?

1. Someone reads your texts over your shoulder.
2. D2L is down on the night an assignment is due.
3. A friend changes your profile picture to a potato.
4. Your only copy of a paper was on a laptop that died.
5. An online store leaks its list of customers.

<!-- 1 confidentiality. 2 availability. 3 integrity. 4 availability. 5 confidentiality. Number 3 also needed someone to get into the account, so accept more than one answer if they can explain it. -->

---

## One attack can hit all three

**Ransomware** gets into a hospital:

| What it does | Goal lost |
| --- | --- |
| Copies patient records, and threatens to post them | **Confidentiality** |
| Changes the files by scrambling them | **Integrity** |
| Staff can't open anything until it's fixed | **Availability** |

<!-- Ransomware locks your files and demands money. Many groups now steal a copy first, so having a backup doesn't end the problem. -->

---

## The goals pull against each other

| To get more | You could | But then |
| --- | --- | --- |
| Confidentiality | Ask for three passwords | You're locked out when you're in a hurry |
| Availability | Put copies everywhere | There are more places to steal it from |
| Integrity | Have two people approve every change | Everything takes longer |

The safest computer is off, unplugged, and useless.

> Security is choosing a good balance, not turning everything up.

<!-- Ask which goal matters most for a bank balance, a 911 center, and a diary. Reasonable answers: integrity, availability, confidentiality. -->

---

## Two more you may hear

| | The question it answers |
| --- | --- |
| **Authenticity** | Is this really from who it says it's from? |
| **Accountability** | Can we find out who did it? |

A **login** helps with the first. A **log** of who did what helps with the second.

Sharing your password breaks both.

<!-- The original slides added these in the notes. They aren't on the Test 3 topic list by name. -->

---

## Your turn

Pick something you use every day: a phone, a bank app, a class website.

1. Write one way it could lose **confidentiality**.
2. Write one way it could lose **integrity**.
3. Write one way it could lose **availability**.
4. Which would hurt you the **most**? Why?

<!-- For the online section, this works as a discussion post. Example for a bank app: someone sees your balance, someone changes who your paycheck goes to, the app is down on rent day. There's no single right answer to 4. -->

---

<!-- _class: dark -->

## What to Remember

- **Confidentiality:** only the right people see it. Data, and privacy.
- **Integrity:** it's right, and it works right. Data, and system.
- **Availability:** it's there when you need it.
- One attack can hit more than one goal.
- More of one goal can cost you some of another.

Next: the **words** people use to talk about attacks.

<!-- If time is short, skip the slide on authenticity and the one on balance. Keep the two-part tables, which are on the test. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
