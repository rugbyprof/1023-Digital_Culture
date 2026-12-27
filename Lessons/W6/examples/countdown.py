# Name:        Your Name
# Course:      CMPS 1023
# Description: Counts down from a number the user picks.

n = int(input("Count down from: "))

while n > 0:
    print(n)
    n -= 1          # without this line, the loop never ends

print("Liftoff!")
