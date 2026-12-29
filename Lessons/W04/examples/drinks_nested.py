# Name:        Your Name
# Course:      CMPS 1023
# Description: The same as drinks.py, with one question inside another.

temp = input("Hot or cold? ").lower()
caffeine = input("Caffeine, yes or no? ").lower()

if temp == "hot":
    # Only hot drinks get this far
    if caffeine == "yes":
        drink = "coffee"
    else:
        drink = "hot chocolate"
else:
    # Everything else is treated as cold
    if caffeine == "yes":
        drink = "iced tea"
    else:
        drink = "lemonade"

print("Try", drink)
