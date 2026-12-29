# Name:        Your Name
# Course:      CMPS 1023
# Description: Three small functions that work together on a receipt.

def get_price():
    # Keep asking until the price makes sense
    price = float(input("Price: "))
    while price < 0:
        price = float(input("It can't be negative. Price: "))
    return price

def calc_tax(cost):
    return cost * 0.0825

def print_receipt(cost, tax):
    print("Price:", round(cost, 2))
    print("Tax:  ", round(tax, 2))
    print("Total:", round(cost + tax, 2))

# The main part of the program starts here
price = get_price()
tax = calc_tax(price)
print_receipt(price, tax)
