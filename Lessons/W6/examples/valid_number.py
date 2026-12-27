# Name:        Your Name
# Course:      CMPS 1023
# Description: Keeps asking until the number is from 1 to 100.

x = int(input("Number from 1 to 100: "))

# Only a bad answer gets into this loop
while x < 1 or x > 100:
    print("That's not from 1 to 100.")
    x = int(input("Try again: "))

print("Thanks! You picked", x)
