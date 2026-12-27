# Name:        Your Name
# Course:      CMPS 1023
# Description: Reads test scores until -1, then prints the count,
#              the average, and the highest.

count = 0
total = 0
highest = 0

score = int(input("Score, or -1 to stop: "))

while score != -1:
    count += 1
    total += score
    if score > highest:
        highest = score
    score = int(input("Score, or -1 to stop: "))

# With no scores, dividing by count would be an error
if count == 0:
    print("No scores")
else:
    print("Scores:", count)
    print("Average:", round(total / count, 1))
    print("Highest:", highest)
