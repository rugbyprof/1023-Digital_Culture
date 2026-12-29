# Name:        Your Name
# Course:      CMPS 1023
# Description: Asks two questions and uses the answers.

name = input("Your name: ")

# input() always gives back a string, so convert it before doing math
age = int(input("Your age: "))

print("Hello,", name)
print("Next year you will be", age + 1)
