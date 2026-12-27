# This program should ask for five scores, and print the average once.
# It has five mistakes. Three of them don't give an error message.
# Test it with 80, 90, 70, 100, and 60. The average is 80.

total = 0
for count in range(1, 5)
    score = input("Score: ")
    total = score
    print("Average:", total / 5)
