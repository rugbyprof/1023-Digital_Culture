# Name:        Your Name
# Course:      CMPS 1023
# Description: Prints a table of squares, as high as the user wants.

limit = int(input("How high? "))

# range stops before its end, so add 1 to include the limit
for num in range(1, limit + 1):
    print(num, "squared is", num * num)
