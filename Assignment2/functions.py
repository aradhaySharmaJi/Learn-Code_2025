# Assignment 1: The below program is to guess the correct number between 1 to 100
def isCorrectGuess(guessedNumber):
    if guessedNumber.isdigit() and 1<= int(guessedNumber) <=100:
        return True
    else:
        return False

def main():
    randomNumber=random.randint(1,100)
    guessedCorrectNumber=False
    guessedNumber=input("Guess a number between 1 and 100:")
    guessChances=0
    while not guessedCorrectNumber:
        if not isCorrectGuess(guessedNumber):
            guessedNumber=input("I wont count this one Please enter a number between 1 to 100")
            continue
        else:
            guessChances+=1
            guessedNumber=int(guessedNumber)

        if guessedNumber<randomNumber:
            guessedNumber=input("Too low. Guess again")
        elif guessedNumber>randomNumber:
            guessedNumber=input("Too High. Guess again")
        else:
            print("You guessed it in",guessChances,"guesses!")
            guessedCorrectNumber=True


main()
