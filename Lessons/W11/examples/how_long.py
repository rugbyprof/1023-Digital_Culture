# How long would it take to count to a big number, one number every second?

def days(number):
    return number / 60 / 60 / 24


print("A million: ", round(days(1000000), 1), "days")
print("A billion: ", round(days(1000000000) / 365, 1), "years")
print("A trillion:", round(days(1000000000000) / 365), "years")
