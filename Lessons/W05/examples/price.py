# Course:      CMPS 1023
# Description: Finds the price of a ticket. This is the program
#              we trace in the slides. Try 35 and yes first.

age = int(input("Age: "))
member = input("Member? ")
price = 12
if age < 13:
    price = 6
elif age >= 60 or member == "yes":
    price -= 4
print("Pay", price)
