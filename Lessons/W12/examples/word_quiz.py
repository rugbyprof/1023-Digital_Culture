# Course:      CMPS 1023
# Description: Asks ten vocabulary questions for Test 3.
#              You get different ones every time you run it.

import random

# Each group is a list of words, with what each one means.
# The wrong answers come from the same group, so they're harder to rule out.
GROUPS = [
    {
        "Volume": "How much data there is",
        "Velocity": "How fast the data comes in",
        "Variety": "How many kinds of data there are",
        "Veracity": "How true the data is",
    },
    {
        "Confidentiality": "Only the right people can see it",
        "Integrity": "It changes only in the ways it's supposed to",
        "Availability": "You can get to it when you need it",
    },
    {
        "System resource": "What you're protecting",
        "Vulnerability": "A weakness",
        "Adversary": "Who attacks, or might",
        "Threat": "Harm that could happen",
        "Risk": "How likely the harm is, and how bad it would be",
        "Attack": "Someone doing harm on purpose, right now",
        "Countermeasure": "Something you do to stop or limit the harm",
        "Security policy": "The rules for protecting something",
    },
    {
        "Specification and policy": "What is it supposed to do?",
        "Implementation and mechanism": "How does it do it?",
        "Correctness and assurance": "Does it really work?",
    },
    {
        "Row": "A line of cells going across, with a number",
        "Column": "A line of cells going up and down, with a letter",
        "Cell": "Where a row and a column cross",
        "Range": "A group of cells that touch",
        "Fill handle": "The small square you drag to copy a formula",
        "Relative reference": "Changes when you copy the formula",
        "Absolute reference": "Stays the same when you copy the formula",
    },
    {
        "SUM": "The total of a range",
        "MIN": "The smallest number in a range",
        "MAX": "The biggest number in a range",
        "AVERAGE": "The sum divided by how many numbers there are",
        "RANDBETWEEN": "A random whole number between two numbers",
        "IF": "One answer when something is true, and another when it isn't",
    },
]

# Put every word in one list, and pick ten.
questions = []
for group in GROUPS:
    for word in group:
        questions.append((word, group))
questions = random.sample(questions, 10)

score = 0
for word, group in questions:
    others = [w for w in group if w != word]
    choices = random.sample(others, min(3, len(others))) + [word]
    random.shuffle(choices)

    print()
    print(group[word])
    for i in range(len(choices)):
        print("  ", i + 1, choices[i])

    answer = input("Number: ").strip()
    if answer.lower() == str(choices.index(word) + 1).lower():
        print("Right!")
        score += 1
    else:
        print("Not quite. It's", word)

print()
print("You got", score, "out of 10.")
