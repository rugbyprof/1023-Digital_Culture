# Name:        Your Name
# Course:      CMPS 1023
# Description: A function with two parameters that prints its result.

def show_tip(bill, percent):
    tip = bill * percent / 100
    print("Tip:", round(tip, 2))

show_tip(60, 20)            # arguments that are values

meal = float(input("Bill: "))
show_tip(meal, 15)          # a variable and a value
