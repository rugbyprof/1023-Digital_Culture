# Checks a made-up password.
# Don't type a password you really use!

COMMON = ["password", "password1", "123456", "qwerty", "iloveyou", "letmein"]


def is_common(password):
    return password.lower() in COMMON


def is_long_enough(password):
    return len(password) >= 15


def how_many(symbols, length):
    return symbols ** length


password = input("Make up a password: ")

if is_common(password):
    print("Everybody's list has that one. Pick another.")
elif not is_long_enough(password):
    print("Too short. It has", len(password), "characters. Use 15 or more.")
else:
    print("Good length! Use it in only one place.")

print("8 characters, any kind:     ", how_many(94, 8))
print("15 lowercase letters:       ", how_many(26, 15))
