// chapter-21-25




// question 1;

let firstName1 = prompt("Enter your first name:");
let lastName1 = prompt("Enter your last name:");

let fullName1 = firstName1 + " " + lastName1;
console.log("Hello, " + fullName1 + "!");

// question 2

let favoritePhone = prompt("Enter your favorite mobile phone model:");
let phoneLength = favoritePhone.length;

console.log("My favorite phone is: " + favoritePhone);
console.log("Length of string: " + phoneLength);

// question 3

let word1 = "Pakistani";
let indexOfN = word1.indexOf("n");

console.log("String: " + word1);
console.log("Index of 'n': " + indexOfN);

// question 4

let greeting = "Hello World";
let lastIndexOfL = greeting.lastIndexOf("l");

console.log("String: " + greeting);
console.log("Last index of 'l': " + lastIndexOfL);

// question 5

let word = "Pakistani";
let charAtIndex3 = word.charAt(3);

console.log("String: " + word);
console.log("Character at index 3: " + charAtIndex3);

// question 6

let firstName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");

let fullName = firstName.concat(" ", lastName);
console.log("Hello, " + fullName + "!");

// question 7

let city = "Hyderabad";
let replacedCity = city.replace("Hyder", "Islam");

console.log("City: " + city);
console.log("After replacement: " + replacedCity);

// question 8

let message =
  "Ali and Sami are best friends. They play cricket and football together.";
let updatedMessage = message.replaceAll("and", "&");

console.log("Original: " + message);
console.log("After replacement: " + updatedMessage);

// question 9

let strNum1 = "472";
let realNum = Number(strNum1);

console.log("Value: " + strNum1);
console.log("Type: " + typeof strNum1);

console.log("Value: " + realNum);
console.log("Type: " + typeof realNum);

// question 10

let userInput1 = prompt("Enter something:");
let upperCaseInput = userInput1.toUpperCase();

console.log("User input: " + userInput1);
console.log("Upper case: " + upperCaseInput);

// question 11

let userInput = prompt("Enter something:");
let titleCase =
  userInput.slice(0, 1).toUpperCase() + userInput.slice(1).toLowerCase();

console.log("User input: " + userInput);
console.log("Title case: " + titleCase);

// question 12

let num = 35.36;
let strNum = num.toString().replace(".", "");

console.log("Number: " + num);
console.log("Result: " + strNum);

// question 13

let username = prompt("Enter your username");

let isValid = true;

for (let i = 0; i, username.length; i++) {
  let code = username.charCodeAt(i);

  if (code === 33 || code === 44 || code === 46 || code === 64) {
    isValid = false;
    break;
  }
}

if (!isValid) {
  console.log("please enter a valid username");
} else {
  console.log("username stored:" + username);
}

// question 14

let items = ["cake", "apple pie", "cookie", "chips", "patties"];
let searchItem = prompt(
  "Welcome to ABC Bakery. What do you want to order sir/ma'am?",
);
let foundIndex = -1;

for (let i = 0; i < items.length; i++) {
  if (items[i].toLowerCase() === searchItem.toLowerCase()) {
    foundIndex = i;
    break;
  }
}

if (foundIndex !== -1) {
  console.log(
    searchItem + " is available at index " + foundIndex + " in our bakery",
  );
} else {
  console.log(
    "We are sorry. " + searchItem + " is not available in our bakery",
  );
}

// question 15

let password = prompt("Enter your password:");
let hasAlphabet = false;
let hasNumber = false;
let startsWithNumber = false;

let firstCode = password.charCodeAt(0);
if (firstCode >= 48 && firstCode <= 57) {
  startsWithNumber = true;
}

for (let i = 0; i < password.length; i++) {
  let code = password.charCodeAt(i);
  if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
    hasAlphabet = true;
  } else if (code >= 48 && code <= 57) {
    hasNumber = true;
  }
}

if (password.length < 6) {
  console.log(
    "Password must be at least 6 characters long. Please enter a valid password",
  );
} else if (startsWithNumber) {
  console.log(
    "Password can not begin with a number. Please enter a valid password",
  );
} else if (!hasAlphabet || !hasNumber) {
  console.log(
    "Password must contain both alphabets and numbers. Please enter a valid password",
  );
} else {
  console.log("Valid password entered: " + password);
}

// question 16

let university = "University of Karachi";
let arr = university.split("");

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

// question 17

let inputStr = prompt("Enter any text:");
let lastChar = inputStr.charAt(inputStr.length - 1);

console.log("User input: " + inputStr);
console.log("Last character of input: " + lastChar);

// question 18

let sentence = "The quick brown fox jumps over the lazy dog";
let words = sentence.toLowerCase().split(" ");
let count = 0;

for (let i = 0; i < words.length; i++) {
  if (words[i] === "the") {
    count++;
  }
}

console.log("Text: " + sentence);
console.log("There are " + count + " occurrence(s) of word 'the'");
