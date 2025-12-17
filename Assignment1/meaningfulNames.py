# Assignment 1: The below program is to Roll the Dice
import random
def getRandomDiceRoll(s):
    randomDiceOutput=random.randint(1, s)
    return randomDiceOutput


def main():
    totalDiceSides=6
    canRollDice=True

    while canRollDice:
        diceRollingChance=input("Ready to roll? Enter Q to Quit")
        if diceRollingChance.lower() !="q":
            randomDiceOutput=getRandomDiceRoll(totalDiceSides)
            print("You have rolled a",randomDiceOutput)
        else:
            canRollDice=False





# Assignment 2: The below program is to guess the correct number between 1 to 100
def correctGuess(guessedNumber):
    if guessedNumber.isdigit() and 1<= int(guessedNumber) <=100:
        return True
    else:
        return False

def main():
    randomNumber=random.randint(1,100)
    guessedRightNumber=False
    guessedNumber=input("Guess a number between 1 and 100:")
    guessingChances=0
    while not guessedRightNumber:
        if not correctGuess(guessedNumber):
            guessedNumber=input("I wont count this one Please enter a number between 1 to 100")
            continue
        else:
            guessingChances+=1
            guessedNumber=int(guessedNumber)

        if guessedNumber<randomNumber:
            guessedNumber=input("Too low. Guess again")
        elif guessedNumber>randomNumber:
            guessedNumber=input("Too High. Guess again")
        else:
            print("You guessed it in",guessingChances,"guesses!")
            guessedRightNumber=True


main()

# Assignment 3: The below program is to check whether the number is Armstrong number or not


def isValidArmstrong(inputNumber):
    sumOfNumbers = 0
    numberOfDigits = 0

    remainingNumber = inputNumber
    while remainingNumber > 0:
        numberOfDigits = numberOfDigits + 1
        remainingNumber = remainingNumber // 10

    remainingNumber = inputNumber
    for digit in range(1, tempNumber + 1):
        digitRemained = remainingNumber % 10
        sumOfNumbers = sumOfNumbers + (digitRemained ** numberOfDigits)
        remainingNumber //= 10
    return sumOfNumbers

inputNumber = int(input("\nPlease Enter the Number to Check for Armstrong: "))

if (inputNumber == isValidArmstrong(inputNumber)):
    print("\n %d is Armstrong Number.\n" % inputNumber)
else:
    print("\n %d is Not a Armstrong Number.\n" % inputNumber)