# Name:        Your Name
# Course:      CMPS 1023
# Description: Functions that print, and a function that calls another one.

def print_lyrics():
    print("Twinkle, twinkle, little star,")
    print("How I wonder what you are.")

def repeat_lyrics(times):
    for i in range(times):
        print_lyrics()

repeat_lyrics(2)
