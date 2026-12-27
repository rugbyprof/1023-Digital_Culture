# Name:        Your Name
# Course:      CMPS 1023
# Description: Compares two numbers in every way Python can.

x = int(input("First number: "))
y = int(input("Second number: "))

print("Equal?           ", x == y)
print("Different?       ", x != y)
print("First is smaller?", x < y)
print("First is bigger? ", x > y)

# Combining questions
print("Both positive?   ", x > 0 and y > 0)
print("Either positive? ", x > 0 or y > 0)
