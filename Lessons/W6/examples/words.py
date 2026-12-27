# Name:        Your Name
# Course:      CMPS 1023
# Description: Goes through a sentence one word at a time.

sentence = input("Sentence: ")

# split() breaks the sentence into a list of words
for word in sentence.split():
    print(word, len(word))
