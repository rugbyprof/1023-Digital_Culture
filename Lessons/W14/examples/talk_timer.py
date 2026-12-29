# Course:      CMPS 1023
# Description: Adds up the time for each of your slides, and tells you
#              if your video will be between 5 and 10 minutes.


# Turn seconds into words, like "6 minutes and 25 seconds".
def in_words(seconds):
    minutes = seconds // 60
    left_over = seconds % 60
    return str(minutes) + " minutes and " + str(left_over) + " seconds"


# Keep asking until we get a whole number that's more than 0.
def ask_number(question):
    answer = input(question).strip()
    while not answer.isdecimal() or int(answer) == 0:
        answer = input("Type a whole number, like 45: ").strip()
    return int(answer)


slides = ask_number("How many slides do you have? ")

total = 0
longest = 0
longest_slide = 0

for slide in range(1, slides + 1):
    seconds = ask_number("Seconds for slide " + str(slide) + ": ")
    total += seconds
    if seconds > longest:
        longest = seconds
        longest_slide = slide

print()
print("Total:", in_words(total))

if total < 300:
    print("You need", in_words(300 - total), "more. Add an example, or say why it matters.")
elif total > 600:
    print("Cut", in_words(total - 600) + ". Take out your weakest point.")
else:
    print("That's between 5 and 10 minutes. You're ready!")

print("Your longest slide is number " + str(longest_slide) + ", at " + str(longest) + " seconds.")

if slides < 8 or slides > 12:
    print("Check your slides, too. You need 8 to 12.")
