# Program 3

**Build a sentence analyzer.** It counts the words in a sentence, and finds the shortest one and the longest one.

## The challenge

Write a Python program that asks the user for a sentence. Use a loop to go through it one word at a time. Then print:

- the number of words
- the shortest word
- the longest word

If there's a tie, you can print any of the tied words. Then ask if they want to enter another sentence. Keep going until they say no.

## Example run

```text
Enter a sentence: Sally sells seashells down by the seashore
There are 7 words in that sentence.
The shortest word is by and the longest word is seashells
Would you like to enter another sentence? Enter yes or no: yes
Enter a sentence: I like big pancakes
There are 4 words in that sentence.
The shortest word is I and the longest word is pancakes
Would you like to enter another sentence? Enter yes or no: no
```

Your wording can be different, as long as everything is labeled.

## Build and test

Get each step working before you start the next one.

1. Read a sentence, and print each word on its own line. Use `.split()` to break the sentence into words.
2. Count the words.
3. Find the longest word, and then the shortest.
4. Put it all in a loop that asks to go again.
5. Test it with the sentences below. Work out each answer before you run it.

| Try | Why |
| --- | --- |
| `Hello` | One word is the longest and the shortest |
| `I am here now` | The shortest word is first |
| `we go up` | They're all the same length |
| Two sentences in a row | Does the count start over? |

The [week 6 lesson](./README.md) has an example of every part, and [part 3 of the slides](./decks/3-loop-patterns.pdf) has the same steps.

## Documentation and submission

- Start with a heading comment that has your name, the course, and a short description.
- Add at least two more comments that explain your code, and use proper indentation.
- Save your code as a `.py` file, and submit it as directed in D2L. If you use an online editor, save a copy before you leave the page.
- The due date is in D2L. Late work loses 5 points a day, and isn't accepted more than one week late.

You can use any Python editor, such as [Programiz](https://www.programiz.com/python-programming/online-compiler/), [OnlineGDB](https://www.onlinegdb.com/online_python_compiler), or [Online Python](https://www.online-python.com/).

## Grading rubric

| Requirement | Points |
| --- | ---: |
| Asks for a sentence, and prints the results with correct labels | 20 |
| Finds the correct longest and shortest words | 20 |
| Uses a counter correctly | 20 |
| Uses a loop correctly to enter another sentence | 20 |
| Includes the program documentation | 20 |
| **Total** | **100** |
