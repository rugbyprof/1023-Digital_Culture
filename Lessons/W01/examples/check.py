# Check your work. Do it by hand first, since the test has no calculator.
# Change these two lines, and run it again.

number = "101011"   # what you're converting. Keep the quotation marks.
base = 2            # the base it's in now: 2, 10, or 16

value = int(number, base)

print("Binary: ", format(value, "b"))
print("Decimal:", value)
print("Hex:    ", format(value, "X"))
