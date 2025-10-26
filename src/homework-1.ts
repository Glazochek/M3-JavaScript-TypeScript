/**
 * 1. Exercise - Repeat String
 *
 * Create a function that takes in two parameters, a string and a number.
 * The function should return the string repeated n number of times.
 */

function repeatString(str: string, n: number): string {
    let result: string = "";

    for (let i: number = 0; i < n; i++) {
      result += str;
    }

    return result;
  }

  console.log(1, repeatString("*", 3));


/**
 * 2. Exercise - Car Interface
 *
 * Create an interface for a car object.
 * The car object should have properties for make, model, year, and color.
 */


interface Car {
    make: string;
    model: string;
    year: number;
    color: string;
  }

  const myCar: Car = {
    make: "Toyota",
    model: "Camry",
    year: 2020,
    color: "Blue"
  };


/**
 * 3. Exercise - Book Class
 *
 * Create a class for a book that has properties for title, author, and year published.
 * Add a method to the class that returns the number of years since the book was published.
 */

class Book {
  public title: string;
  public author: string;
  public yearPublished: number;

  constructor(title: string, author: string, yearPublished: number) {
    this.title = title;
    this.author = author;
    this.yearPublished = yearPublished;
  }

  public getYearsSincePublished(): number {
    const currentYear: number = new Date().getFullYear();
    return currentYear - this.yearPublished;
  }
}

const myBook: Book = new Book("Test", "F", 2000);
console.log(3, myBook.getYearsSincePublished());

/**
 * 4. Exercise - Sum of Even Numbers
 *
 * Create a function that takes in an array of numbers and
 * returns the sum of all the even numbers in the array.
 */

function sumEvenNumbers(numbers: number[]): number {
    let sum: number = 0;

    for (let i: number = 0; i < numbers.length; i++) {
      const currentNumber: number = numbers[i];

      if (currentNumber % 2 === 0) {
        sum += currentNumber;
      }
    }

    return sum;
  }

  console.log(4, sumEvenNumbers([1, 2, 3, 4, 5, 6]));

/**
 * 5. Exercise - User Class
 *
 * Create a User class
 * The User class should have properties for username, email, and password
 * The User class should have a validatePassword method that validates password
 * The method should return boolean and the validation should be minimum 6 characters
 */

class User {
  public username: string;
  public email: string;
  public password: string;

  constructor(username: string, email: string, password: string) {
    this.username = username;
    this.email = email;
    this.password = password;
  }

  public validatePassword(): boolean {
    const passwordLength: number = this.password.length;
    return passwordLength >= 6;
    }
  }

  const newUser: User = new User("nikita", "qjswdenfrjg@example.com", "000000000");
  console.log(5, newUser.validatePassword());


  /**
 * Create a TypeScript interface, object type, or class called Person that has the following properties:
 *
 * - `name` (string)
 * - `age` (number)
 * - `gender` (union type 'MALE', 'FEMALE', 'OTHER')
 * - `greet` (a function that takes no arguments and returns a string)
 *
 * Create an object or instance that satisfies the created type. The `greet` method should return "Hello, my name is `[name]` and I am `[age]` years old." where `[name]` and `[age]` is the value of the name and age properties.
 *
 * Call the `greet` method on the value and set the result to the result text.
 */

interface Person {
  name: string;
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  greet: () => string;
}

const person: Person = {
  name: "Nikita",
  age: 20,
  gender: "MALE",
  greet: function(): string {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
};

console.log(person.greet());
