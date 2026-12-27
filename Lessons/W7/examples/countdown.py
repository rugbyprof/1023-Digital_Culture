# Name:        Your Name
# Course:      CMPS 1023
# Description: A function that calls itself. This is called recursion.

def countdown(n):
    if n <= 0:
        print("Blastoff!")      # this is where it stops
    else:
        print(n)
        countdown(n - 1)        # the same job, one smaller

countdown(3)
