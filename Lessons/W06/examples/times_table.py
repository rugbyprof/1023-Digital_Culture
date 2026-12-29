# Name:        Your Name
# Course:      CMPS 1023
# Description: Prints a times table, using one loop inside another.

size = int(input("How big? "))

for row in range(1, size + 1):
    for col in range(1, size + 1):
        # "\t" is a tab. It keeps the columns lined up.
        print(row * col, end="\t")
    print()         # end this row
