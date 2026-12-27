# Name:        Your Name
# Course:      CMPS 1023
# Description: Turns feet into inches with a function that returns a value.

def feet_to_inches(feet):
    return feet * 12

height = float(input("How many feet? "))
inches = feet_to_inches(height)
print(height, "feet is", inches, "inches")
