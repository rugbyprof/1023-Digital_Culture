# Name:        Your Name
# Course:      CMPS 1023
# Description: Splits a restaurant bill, with a 20% tip.

# Input
bill = float(input("Bill: "))
people = int(input("People: "))

# Process
tip = bill * 0.20
total = bill + tip
each = total / people

# Output
print("Tip:", round(tip, 2))
print("Each person pays:", round(each, 2))
