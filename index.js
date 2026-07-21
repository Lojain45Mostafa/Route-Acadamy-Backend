//Question 1
let string1 = "123";
let convert1 = Number(string1);
console.log(typeof convert1);
let sum = convert1 + 7;
console.log(sum);

// Question2
let x = 0;

console.log(typeof x);
console.log(Boolean(x));

if (!x) {
  console.log("Invalid");
} else {
  console.log("Not Falsy");
}

// Question 3
let i = 1;
for (i > 0; i <= 10; i++) {
  if (i % 2 == 0) {
    continue;
  } else {
    console.log(i);
  }
}

// Question 4

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let evenNumbers = numbers.filter(function (number) {
  return number % 2 == 0;
});

console.log(evenNumbers);

// Question 5

const List1 = [1, 2, 3, 4, 5];
const List2 = [6, 7, 8, 9, 10];

const Concatination = [...List1, ...List2];
console.log(Concatination);

// Question 6

const input = require("prompt-sync")();
let day = Number(input("Enter a number: "));

switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day");
}

// Question 7
const Names = ["Lojain", "Amr", "Esraa", "Youssef", "Omar"];

const lengthNames = Names.map((name) => name.length);
console.log(lengthNames);

// Question 8
let number = 15;

function checkDivisability(number) {
  if (number % 3 == 0 && number % 5 == 0) {
    return "Divisible by both";
  } else {
    return "Not divisible";
  }
}

console.log(checkDivisability(number));

// Question 9

const squareRoot = (number) => {
  let guess = number / 2;

  for (let i = 0; i < 10; i++) {
    guess = (guess + number / guess) / 2;
  }

  return guess;
};

console.log(squareRoot(25));

// Question 10
const person = {
  name: "Lojain",
  age: 24,
  job: "Frontend Developer",
};

const showPerson = ({ name, age, job }) => {
  return `My name is ${name}, I am ${age} years old, and I work as a ${job}`;
};

console.log(showPerson(person));

// Question 11

function sumNum(number1, number2) {
  let sumNumbers = number1 + number2;
  return sumNumbers;
}

console.log(sumNum(45, 100));

// Question 12

// Question 13
function findLargest(numbers) {
  let largest = numbers[0];
  for (let r = 1; r < numbers.length; r++) {
    if (numbers[r] > largest) {
      largest = numbers[r];
    }
  }
  return largest;
}

console.log(findLargest([10, 5, 20, 8, 15]));
