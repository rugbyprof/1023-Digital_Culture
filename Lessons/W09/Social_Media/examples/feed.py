# A tiny social media feed. It shows one post first. Which one?
# Change these three numbers, and run it again.

LIKE = 1        # points for each like
COMMENT = 5     # points for each comment
FRIEND = 0      # extra points if it's from a friend

posts = ["A friend's photo", "A news story", "An angry rant", "A cat video"]
likes = [12, 90, 300, 800]
comments = [4, 10, 250, 40]
from_friend = [True, False, False, False]


def score(i):
    total = likes[i] * LIKE + comments[i] * COMMENT
    if from_friend[i]:
        total = total + FRIEND
    return total


best = 0
for i in range(len(posts)):
    print(score(i), posts[i])
    if score(i) > score(best):
        best = i

print("Shown first:", posts[best])
