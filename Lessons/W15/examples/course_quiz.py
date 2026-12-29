# Course:      CMPS 1023
# Description: Asks ten questions from the whole semester.
#              You get different ones every time you run it.

import random

# Each question has a week, the question, the right answer, and three wrong ones.
# Want to add your own? Copy a line, and change it.
QUESTIONS = [
    [1, "What is binary 1010 in decimal?", "10", "5", "12", "1010"],
    [1, "What is decimal 13 in binary?", "1101", "1011", "1110", "1001"],
    [1, "How many bits are in a byte?", "8", "2", "10", "16"],
    [1, "What is hex F in decimal?", "15", "16", "14", "6"],
    [1, "How many bits is one hex digit?", "4", "8", "2", "16"],
    [2, "Who published a program for Babbage's machine in 1843?", "Ada Lovelace", "Alan Turing", "Jack Kilby", "John von Neumann"],
    [2, "Which computer called the 1952 election?", "UNIVAC", "ENIAC", "LEO", "The Analytical Engine"],
    [2, "What does the Turing Test ask?", "Can you tell the computer from a person?", "How fast is it?", "Is the program correct?", "How much memory does it have?"],
    [3, "What does input() always give you?", "Text", "A whole number", "A number with a decimal point", "True or False"],
    [3, "What is 17 // 5?", "3", "3.4", "2", "4"],
    [3, "What is 17 % 5?", "2", "3", "3.4", "12"],
    [4, "What is the difference between = and ==?", "= stores, and == asks", "= asks, and == stores", "They're the same", "== is only for text"],
    [4, "When is (a and b) True?", "When both are True", "When at least one is True", "When they're different", "When both are False"],
    [4, "In an if, elif, else chain, how many blocks run?", "One", "All of them", "Every one that's True", "None"],
    [6, "What numbers does range(5) give you?", "0 to 4", "1 to 5", "0 to 5", "1 to 4"],
    [6, "When should you use while, and not for?", "When you don't know how many times", "When you know how many times", "When you have a list", "Never"],
    [6, "What do you call a loop that never stops?", "An infinite loop", "A nested loop", "A counter", "A sentinel"],
    [7, "What does return do?", "Gives a value back, and ends the function", "Prints a value", "Starts the function over", "Goes back to the top of the program"],
    [7, "What is an argument?", "The value that a call passes in", "The name of the function", "An error message", "The first line of the function"],
    [9, "In SIFT, what does the S stand for?", "Stop", "Search", "Share", "Source"],
    [9, "What is the digital divide?", "Some people can get online, and others can't", "Dividing with a computer", "Young people against old people", "Splitting a file in two"],
    [9, "How do most social media companies make their money?", "Ads", "Selling phones", "Taxes", "Monthly fees"],
    [10, "What does the C in CIA stand for?", "Confidentiality", "Computer", "Culture", "Countermeasure"],
    [10, "A weakness that someone could use is called a...", "Vulnerability", "Threat", "Policy", "Risk"],
    [10, "What does MFA add to your password?", "Another way to prove it's you", "More letters", "A faster login", "A backup of your files"],
    [11, "Which V asks if the data is true?", "Veracity", "Volume", "Velocity", "Variety"],
    [11, "Two things go up together. What do you know?", "They go together, and that's all", "The first one caused the second", "The second one caused the first", "The data is wrong"],
    [11, "Which one stays the same when you copy the formula?", "$B$1", "B1", "B1:B5", "SUM"],
    [13, "Which one counts as an animation?", "A bar appears when you click", "The next slide slides in", "A photo with a border", "A dark background"],
    [15, "What makes a comment useful?", "It only fits that one video", "It's very long", "It says great job", "It has a smiley face"],
]


# Ask one question. Return True if they get it right.
def ask(number, question):
    week = question[0]
    right = question[2]
    choices = question[2:]
    random.shuffle(choices)

    print()
    print("Question", number)
    print(question[1])
    for i in range(len(choices)):
        print("  ", i + 1, choices[i])

    answer = input("Number: ").strip()
    if answer == str(choices.index(right) + 1):
        print("Right!")
        return True
    print("Not quite. It's: " + right)
    print("Look at week", week)
    return False


score = 0
number = 1
for question in random.sample(QUESTIONS, 10):
    if ask(number, question):
        score += 1
    number += 1

print()
print("You got", score, "out of 10.")
if score >= 8:
    print("You remember a lot. Nice work!")
else:
    print("Run it again. You'll get some different questions.")
