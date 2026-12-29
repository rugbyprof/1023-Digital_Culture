# Watch, respond, and look back

**CMPS 1023 · The Digital Culture · Midwestern State University · Week 15**

It's the last week of class. Find out what everyone else learned, and say something useful about it. **Comments on two videos are due on D2L this week.** The exact date is in D2L.

There's **no final exam**. The last day of class is Friday, May 7.

## The slides

| Part | Topic | Slides |
| :---: | --- | --- |
| 1 | [Watch, and respond](#1-watch-and-respond) | [HTML](./decks/1-watch-and-respond.html) · [PDF](./decks/1-watch-and-respond.pdf) · [source](./decks/1-watch-and-respond.md) |
| 2 | [What you learned](#2-what-you-learned) | [HTML](./decks/2-what-you-learned.html) · [PDF](./decks/2-what-you-learned.pdf) · [source](./decks/2-what-you-learned.md) |

After this lesson you should be able to:

- watch a video closely enough to say something about it
- write a comment that helps the person who gets it
- disagree with an idea, and stay polite
- explain how the parts of this course fit together

---

## 1. Watch, and respond

While you watch, write down something you **didn't know**, the **moment** it made sense, and something you still **wonder** about. That's your comment.

![Learned: I didn't know a shop could work like a bank. Worked: The bars made the jump easy to see. Question: What happens if you lose your phone?](./images/recipe.svg)

If your comment would fit on any video, it isn't finished.

### Copy this

```text
I didn't know that
It made sense when you showed
I still wonder
```

### When they comment on yours

Answer the question. "I didn't find that" is a good answer, too.

![You: What happens if you lose your phone? The presenter: Your money is in your account, not in the phone. You: So it's more like a bank card than like cash?](./images/thread.svg)

### Before you post

- [ ] It says something that only fits this video
- [ ] There's a question they can answer
- [ ] It's kind
- [ ] You did two

---

## 2. What you learned

![Send 20 dollars to Mom. Week 1, bytes. Week 2, history. Weeks 3 to 7, Python. Week 9, culture. Week 10, security. Week 11, big data.](./images/one-text.svg)

| If you want to look again at | Go to |
| --- | --- |
| Binary and hex | [Week 1](../W01/README.md) |
| Where computers came from | [Week 2](../W02/README.md) |
| Python | [Week 3](../W03/README.md), [4](../W04/README.md), [6](../W06/README.md), and [7](../W07/README.md) |
| Culture, and social media | [Week 9](../W09/README.md), and [Social Media](../W09/Social_Media/README.md) |
| Staying safe | [Cybersecurity](../W10/Cybersecurity/README.md) |
| Big data, and Excel | [Week 11](../W11/README.md), and [Excel](../W11/Excel/README.md) |
| Making a presentation | [Week 10](../W10/README.md), [13](../W13/README.md), and [14](../W14/README.md) |

### One last program

[course_quiz.py](./examples/course_quiz.py) asks ten questions from the whole semester, and tells you which week to look at when you miss one. It isn't graded. Paste it into an [online editor](https://www.programiz.com/python-programming/online-compiler/), and select Run.

Then read the code. Could you have read it in January?

---

## Practice

1. Make this comment useful, for the [Kenya sample](../W13/examples/sample_presentation.pptx): "Good video! Very informative."
2. Turn this into something you could post: "That's wrong. Nobody uses cash anymore."
3. The letter H is 72. Write it in binary and in hex.
4. What does this print, if `amount` is -20 and `balance` is 50? What's wrong?

   ```python
   if amount <= balance:
       balance = balance - amount
       print(balance)
   ```

5. You get a text from a new number: "Its mom, I lost my phone. Send $200 today." What do you do first?

<details>
<summary>Some answers</summary>

1. For example: "I didn't know a phone company could do a bank's job. The slide with three steps made it clear. If the shop runs out of cash, what do people do?"
2. For example: "I thought most people had stopped using cash. Who still uses it, and why?"
3. 0100 1000, and 48.
4. 70\. Sending a negative amount **adds** money. Check that the amount is more than 0, too: `if amount > 0 and amount <= balance:`
5. Call her old number, or ask something only she would know. Don't send anything yet.

</details>

---

## Rebuilding the slides

You need [Node.js](https://nodejs.org/) and Chrome.

```bash
npm ci
npm run figures     # only if you change a figure
npm run build       # writes the HTML and PDF for both decks
```

The HTML slides include the speaker notes, and the notes include answers. Give students the PDFs if you don't want them to see those. The banner is a picture of [tools/banner.svg](./tools/banner.svg).
