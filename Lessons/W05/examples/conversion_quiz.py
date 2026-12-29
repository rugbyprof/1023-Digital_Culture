# Course:      CMPS 1023
# Description: Asks six conversion questions, one for each direction.
#              The numbers are different every time you run it.
#
# Do each one on paper, without a calculator. You don't have to
# understand this code for Test 1. Just run it.

import random


def ask(number, start, end):
    """Ask one question. Return 1 if the answer is right, and 0 if not."""
    ways = {
        "binary": format(number, "b"),
        "decimal": str(number),
        "hex": format(number, "X"),
    }
    print()
    print("Change", ways[start], "from", start, "to", end)
    answer = input("Your answer: ")

    # Spaces, small letters, and zeros on the left are all fine.
    answer = answer.replace(" ", "").upper().lstrip("0")
    if answer == ways[end]:
        print("Right!")
        return 1
    print("Not quite. It's", ways[end])
    return 0


score = 0
score += ask(random.randint(17, 127), "binary", "decimal")
score += ask(random.randint(17, 127), "decimal", "binary")
score += ask(random.randint(17, 255), "binary", "hex")
score += ask(random.randint(17, 255), "hex", "binary")
score += ask(random.randint(17, 255), "hex", "decimal")
score += ask(random.randint(17, 255), "decimal", "hex")

print()
print("You got", score, "out of 6.")
