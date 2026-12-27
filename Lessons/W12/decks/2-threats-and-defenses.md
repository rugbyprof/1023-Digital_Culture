---
marp: true
theme: msu
size: 16:9
paginate: true
title: Threats, attacks, and defenses
description: Eight security words, why security is hard, and its three aspects.
footer: CMPS 1023   /   The Digital Culture
---

<!-- _class: cover -->
<!-- _paginate: false -->
<!-- _footer: "" -->

![Midwestern State University, The Digital Culture, CMPS 1023](../images/cmps-1023-header-security-dark.png)

<!-- _class: title -->

### CMPS 1023 / CYBERSECURITY 2 OF 3

## Threats, attacks, and defenses

Eight words, and one stolen bike.

<!-- Second of three. All eight words and the three aspects are on the Test 3 topic list. The definitions follow RFC 4949, as in the original slides, in plainer words. -->

---

<!-- _class: walk -->

## What do you have to lose?

![System resource: your 400 dollar bike.](../images/bike-0.svg)

A **system resource**, or **asset**, is anything worth protecting.

<!-- For a computer system: data, a service, equipment, or the building it's in. We start with a bike because everybody knows how a bike gets stolen. -->

---

<!-- _class: walk -->

## Where is it weak?

![Vulnerability: a thin cable lock.](../images/bike-1.svg)

A **vulnerability** is a flaw or weakness someone could use.

<!-- It can be in the design, in how it was built, or in how it's used. A great lock left open is a vulnerability too. -->

---

<!-- _class: walk -->

## Who would want it?

![Adversary: a thief with bolt cutters.](../images/bike-2.svg)

An **adversary** is whoever attacks, or might. Also called a **threat agent**.

<!-- Can be a person, a group, a company, or a country. Nothing has happened yet. -->

---

<!-- _class: walk -->

## What could happen?

![Threat: the bike could be stolen.](../images/bike-3.svg)

A **threat** is something bad that **could** happen.

<!-- Could is the important word. A threat is a possibility. It's there even if nobody ever touches the bike. -->

---

<!-- _class: walk -->

## How worried should you be?

![Risk: it's a busy rack, and you'd be out 400 dollars.](../images/bike-4.svg)

**Risk** is how **likely** it is, and how much it would **hurt**.

<!-- RFC 4949 calls it an expectation of loss: the probability that a particular threat will use a particular vulnerability, with a particular harmful result. -->

---

<!-- _class: walk -->

## It happens

![Attack: the thief goes through the lock to the bike.](../images/bike-5.svg)

An **attack** is when someone does it **on purpose**.

<!-- The threat was the possibility, and the attack is the act. A storm that knocks out the power is a threat, but it isn't an attack. -->

---

<!-- _class: walk -->

## What do you do about it?

![Countermeasure: a steel U-lock. The attack is stopped.](../images/bike-6.svg)

A **countermeasure** is anything that makes the threat, the weakness, or the harm smaller.

<!-- Bolt cutters don't work on a good U-lock. The thief is still there, and so is the threat. The vulnerability is what changed. An angle grinder would still get through, so there's still some risk. -->

---

<!-- _class: walk -->

## Make it a habit

![Policy: always lock it to the rack.](../images/bike-7.svg)

A **security policy** is the **rules** for how you protect it.

<!-- At work it's a document: who can use what, how long passwords are, what to do if a laptop is lost. The best lock doesn't help if nobody has to use it. -->

---

<!-- _class: compact -->

## Now with a computer

![A leaked password list, a password used everywhere, and an email account.](../images/email-5.svg)

Same picture. A list of passwords leaked from **some other site**, and you used the same one for your email.

<!-- This is called credential stuffing: trying leaked names and passwords on lots of other sites. Email matters most because almost every other account can be reset through it. -->

---

<!-- _class: compact -->

## And the defense

![A new password and multifactor authentication stop the attack.](../images/email-7.svg)

You can't delete the leaked list. You **can** fix the vulnerability.

<!-- That's usually how it goes. You rarely control the adversary, but you do control your own weak spots. -->

---

<!-- _class: compact -->

## Eight words for the test

| Word | In plain words | Word | In plain words |
| --- | --- | --- | --- |
| **System resource** | What you're protecting | **Risk** | How likely, and how bad |
| **Vulnerability** | A weakness | **Attack** | Someone does it on purpose |
| **Adversary** | Who attacks, or might | **Countermeasure** | What you do to stop or limit it |
| **Threat** | What could happen | **Security policy** | The rules for protecting it |

<!-- Have students cover the meanings and say them from memory. -->

---

## The ones people mix up

A window is unlocked on the first floor.

| | |
| --- | --- |
| **Vulnerability** | The window is **unlocked** |
| **Threat** | Someone **could** climb in |
| **Risk** | It's a busy street and there's a TV inside, so it's **high** |
| **Attack** | Someone **climbs in** |

<!-- Now change one thing at a time. Move the window to the tenth floor: same vulnerability, much lower risk. Take the TV out: the harm is smaller. -->

---

## Risk has two halves

| | It wouldn't hurt much | It would hurt a lot |
| --- | --- | --- |
| **Likely** | Spam in your inbox | A reused password on your email |
| **Not likely** | Someone guesses your Wi-Fi name | A fire burns up your only copy |

Start with the corner that's **likely** and **hurts a lot**.

Then do the cheap fixes for things that are rare, but awful. **Back up** your files.

<!-- Nobody has time or money to fix everything. Risk is how you decide what goes first. You can never get it to zero. -->

---

## Three jobs for a countermeasure

| It can | Bike | Computer |
| --- | --- | --- |
| **Prevent** it | A strong lock | MFA on your account |
| **Limit** the harm | Insurance | A backup |
| **Find out** about it | A tracker | An alert about a new sign-in |

Good security uses **more than one**. If one fails, there's another behind it.

<!-- Using more than one is called defense in depth, or layers. -->

---

<!-- _class: dark -->

## Which word is it?

1. A laptop hasn't been updated in two years.
2. "Everyone must lock their screen when they leave."
3. Someone sends 5,000 fake password-reset emails.
4. The database of student grades.
5. A program that blocks known viruses.
6. A former employee who is still angry.

<!-- 1 vulnerability. 2 security policy. 3 attack. 4 system resource. 5 countermeasure. 6 adversary, or at least a possible one. The word someone could makes it a threat: they could delete files. -->

---

## Why is this so hard?

- The attacker needs **one** way in. You have to find **all** of them.
- When it works, **nothing happens**, so it looks like a waste of money.
- It's never **finished**. You have to keep watching.
- It's often added at the **end**, after everything is built.
- People see it as something that **gets in the way**.

Which of these have you felt yourself?

<!-- All five are from the original slides. The last one is a good place to talk: when security is annoying, people go around it, like propping open a locked door. -->

---

<!-- _class: compact -->

## Three aspects of a security plan

![Specification and policy, implementation and mechanism, correctness and assurance.](../images/aspects.svg)

Every security plan has to answer all **three** questions.

<!-- These are the three primary aspects on the Test 3 topic list. Students need the names and the questions. -->

---

## Keeping a gradebook safe

| Aspect | The question | Our gradebook |
| --- | --- | --- |
| **Specification & policy** | What is it supposed to do? | Only the teacher can change a grade |
| **Implementation & mechanism** | How does it do it? | A login, MFA, and a list of who can edit |
| **Correctness & assurance** | Does it really work? | Sign in as a student, and try to change one |

<!-- Assurance is how sure you are that it works, and testing is one way to get there. -->

---

<!-- _class: dark -->

## Which one went wrong?

1. The door has a great lock, but nobody ever decided who gets a key.
2. The rule says "back up every night." Nobody set it up.
3. The backup has run every night for a year. Nobody ever checked, and the files are empty.

<!-- 1 specification and policy. 2 implementation and mechanism. 3 correctness and assurance. Number 3 really happens. A backup you've never tried to restore is only a hope. -->

---

## Your turn

Your phone is on a table at the library while you go get coffee.

1. Name the **system resource**, a **vulnerability**, an **adversary**, and a **threat**.
2. Is the **risk** high or low? Say why, using **both** halves.
3. Give one **countermeasure** and one **policy**.
4. How would you check that your countermeasure **works**?

<!-- One answer. Resource: the phone, and everything on it. Vulnerability: nobody's watching it, or it has no lock screen. Adversary: anyone walking by. Threat: it could be stolen or read. Risk: fairly high, since it's a public place and the phone holds everything. Countermeasure: take it with you, a lock screen, Find My. Policy: I never leave it on a table. Check: lock it, and see if a friend can read anything. -->

---

<!-- _class: dark -->

## What to Remember

- A **threat** could happen. An **attack** is happening.
- A **vulnerability** is the weakness. **Risk** is how likely, and how bad.
- A **countermeasure** is what you do. A **policy** is the rule.
- Three aspects: what should it do, how does it do it, does it **really work**?
- The attacker needs only one way in.

Next: protecting **yourself**, and getting **paid** to protect others.

<!-- If time is short, skip the risk table and the three jobs. Keep the eight words, the ones people mix up, and the three aspects. -->

---

<!-- _class: title -->
<!-- _paginate: false -->
<!-- _footer: "" -->

### CMPS 1023

# Questions?

Thank you
