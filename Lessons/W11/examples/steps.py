# A week of step counts. One of them is a typo.

steps = [6200, 8100, 7400, 5900, 71000, 7700, 6800]


def average(numbers):
    total = 0
    for n in numbers:
        total = total + n
    return round(total / len(numbers))


# Keep the raw data raw: put the good values in a new list.
clean = []
for s in steps:
    if s <= 50000:
        clean.append(s)
    else:
        print("Look at this one:", s)

print("Average, as is:  ", average(steps))
print("Average, cleaned:", average(clean))
