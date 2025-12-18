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

# Assignment 2:

# Find the floor of the expected value(mean) of the subarray from Left to Right.
# 1
# 2
# 3
# 4
# 5
# 6
# 7
# 8
# 9
# 10
# 11
# 12
# 13
# 14
# 15
# 16
# 17
# 18
# 19
# 20
# 21
# 22
# 23
# 24
# 25
# 26
# 27
# 28
# 29
# 30
# 31
# 32
# 33
# 34
# 35
# 36
# 37
# 38
# 39

# You are given an array of n numbers and q queries. For each query you have to print the floor of the expected value(mean) of the subarray from L to R.
# Inputs
# First line contains two integers N and Q denoting number of array elements and number of queries.
# Next line contains N space seperated integers denoting array elements.
# Next Q lines contain two integers L and R(indices of the array).
# Output
# print a single integer denoting the answer.

using System;
using System.Numerics;
class MyClass {
    static void Main(string[] args) {
       var NQ = Array.ConvertAll(Console.ReadLine().Split(' '), int.Parse);
            var arr = Array.ConvertAll(Console.ReadLine().Split(' '), long.Parse);
            long[] sumarr = new long[NQ[0] + 1];
            sumarr[0] = 0;
            for (int i = 1; i <= NQ[0]; i++)
            {
                sumarr[i] = sumarr[i - 1] + arr[i - 1];
            }
            for (var x = 0; x < NQ[1]; x++)
            {
                var RL = Array.ConvertAll(Console.ReadLine().Split(' '), int.
                Console.WriteLine((long)((long)(sumarr[RL[1]] - sumarr[RL[0] - 1]) / (RL[1] - RL[0] + 1)));
            }
    }
}
 
# Example 
# Input
# 5 3
# 1 2 3 4 5
# 1 3
# 2 4
# 2 5
# Output2
# 3
# 3


# Assignment 3: 


public


class CustomerSearch
    {

    // Search
    customer
    by
    Country
    public
    List < Customer > SearchByCountry(string
    country)
    {

        var
    query =
    from c in db.customers
    where
    c.Country.Contains(country)
    orderby
    c.CustomerID
    ascending
    select
    c;


return query.ToList();

}

// Search
customer
by
companyname
public
List < Customer > SearchByCompanyName(string
company)
{

var
query =
from c in db.customers
where
c.Country.Contains(company)
orderby
c.CustomerID
ascending
select
c;

return query.ToList();

}

// Search
customer
by
contact
person
public
List < Customer > SearchByContact(string
contact)
{

var
query =
from c in db.customers
where
c.Country.Contains(contact)
orderby
c.CustomerID
ascending
select
c;

return query.ToList();

}

public
string
ExportToCSV(List < Customer > data)
{

StringBuilder
sb = new
StringBuilder();

foreach(var
item in data)
{
    sb.AppendFormat("{0},{1}, {2}, {3}", item.CustomerID, item.CompanyName, item.ContactName, item.Country);
sb.AppendLine();
}

return sb.ToString();

}

} 


# Assignment 4: 

#  Does this Book class follow SRP?  

# class Book {
 
#     function getTitle() {
#         return "A Great Book";
#     }
 
#     function getAuthor() {
#         return "John Doe";
#     }
 
#     function turnPage() {
#         // pointer to next page
#     }
 
#     function getCurrentPage() {
#         return "current page content";
#     }
 
#     function getLocation() {
#         // returns the position in the library
#         // ie. shelf number & room number
#     }

#     function save() {
#         $filename = '/documents/'. $this->getTitle(). ' - ' . $this->getAuthor();
#         file_put_contents($filename, serialize($this));
#     }
# }

class Book {

    function getTitle() {
        return "A Great Book";
    }

    function getAuthor() {
        return "John Doe";
    }

    function turnPage() {
        // pointer to next page
    }

    function getCurrentPage() {
        return "current page content";
    }

    function save() {
        $filename = '/documents/'. $this->getTitle(). ' - ' . $this->getAuthor();
        file_put_contents($filename, serialize($this));
    }
}

class LibraryLocator {

    function getLocation(Book $book) {
        // returns the position in the library
        // ie. shelf number & room number
        return "Shelf 3, Room 1";
    }
}

interface Printer {
 
    function printPage($page);
}
 
class PlainTextPrinter implements Printer {
 
    function printPage($page) {
        echo $page;
    }
 
}
 
class HtmlPrinter implements Printer {
 
    function printPage($page) {
        echo '<div style="single-page">' . $page . '</div>';
    }
}


# Assignment 5:


Class
Employee
{
    int
id;
string
name;
string
department;
bool: working

public:
saveEmployeeTODatabase()
printEmployeeDetailReportXML()
printEmployeeDetailReportCSV()
terminateEmployee()
bool
isWorking()
}; 