# Name:        Your Name
# Course:      CMPS 1023
# Description: Recommends a drink from two answers.

# Input. lower() turns "Hot" or "HOT" into "hot".
temp = input("Hot or cold? ").lower()
caffeine = input("Caffeine, yes or no? ").lower()

# Process: one recommendation for each pair of answers
if temp == "hot" and caffeine == "yes":
    drink = "coffee"
elif temp == "hot" and caffeine == "no":
    drink = "hot chocolate"
elif temp == "cold" and caffeine == "yes":
    drink = "iced tea"
elif temp == "cold" and caffeine == "no":
    drink = "lemonade"
else:
    drink = "water, because I didn't understand an answer"

# Output
print("Try", drink)
