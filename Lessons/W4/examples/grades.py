# Name:        Your Name
# Course:      CMPS 1023
# Description: Turns a score into a letter grade.

score = int(input("Score 0-100: "))

# Start with the highest, because Python stops at the first match
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
else:
    print("Keep going!")
