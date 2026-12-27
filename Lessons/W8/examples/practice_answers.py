# Answers for practice.py. Try it yourself first!
#
# Your code can look different and still be right.


# Return the last digit of a whole number.
# Hint: which operator gives you a remainder?
def last_digit(n):
    return n % 10


# Return the price of a ticket: 5 for anyone under 12,
# 7 for anyone 65 or older, and 10 for everyone else.
def ticket_price(age):
    if age < 12:
        return 5
    elif age >= 65:
        return 7
    else:
        return 10


# Return 1 + 2 + 3 and so on, up to and including n. Use a for loop.
def add_up_to(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total


# Start with an amount of money, and double it every year.
# Return how many years it takes to reach the goal. Use a while loop.
def years_to_reach(money, goal):
    years = 0
    while money < goal:
        money = money * 2
        years += 1
    return years


# Print a box of # signs. This one doesn't return anything.
# Use one loop inside another.
def print_box(rows, columns):
    for r in range(rows):
        for c in range(columns):
            print("#", end="")
        print()


print("last_digit(347) should be 7:", last_digit(347))
print("last_digit(60) should be 0:", last_digit(60))
print("ticket_price(11) should be 5:", ticket_price(11))
print("ticket_price(12) should be 10:", ticket_price(12))
print("ticket_price(65) should be 7:", ticket_price(65))
print("add_up_to(5) should be 15:", add_up_to(5))
print("add_up_to(1) should be 1:", add_up_to(1))
print("years_to_reach(100, 800) should be 3:", years_to_reach(100, 800))
print("years_to_reach(100, 50) should be 0:", years_to_reach(100, 50))
print("Next should be 2 rows of 5:")
print_box(2, 5)
