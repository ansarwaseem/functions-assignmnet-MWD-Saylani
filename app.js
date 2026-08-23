// =============== LEVEL 1 — Very Basic Functions ===============

// 1. Write a function sayHello() that prints "Hello World".
console.log("\n")
function sayHello() {
  console.log("Hello World");
}

sayHello();

// 2. Write a function showName(name) that prints the given name.
console.log("\n")
function showName(name) {
  return name;
}

console.log(showName("Ansar"));

// 3. Write a function `add(a, b)` that returns the sum of two numbers.
console.log("\n")
function add(a, b) {
  let c = a + b;
  return c;
}
let sum = add(5, 6);
console.log(sum);

// 4. Write a function `subtract(a, b)` that returns the difference between two numbers.
console.log("\n")
function sub(a, b) {
  let c = a - b;
  return c;
}
console.log(sub(6, 4));

// 5. Write a function `multiply(a, b)` that returns the multiplication of two numbers.
console.log("\n")
function mutliply(a, b) {
  let c = a * b;
  return c;
}
console.log(mutliply(6, 4));

// 6. Write a function `square(num)` that returns the square of a number.
console.log("\n")
function square(num) {
  return num ** 2;
}
const result = square(3);
console.log("The square is equal to:", result);

// 7. Write a function `cube(num)` that returns the cube of a number.
console.log("\n")
function cube(num) {
  return num ** 3;
}
const output = cube(3);
console.log("The cube is equal to:", result);

// 8. Write a function `getFullName(firstName, lastName)` that returns the full name.
console.log("\n")
function getFullName(firstName, lastName) {
  return `Full Name = ${firstName} ${lastName}`;
}
let fullName = getFullName("Ansar", "Waseem");
console.log(fullName);

// =============== LEVEL 2 — Functions + Conditions===============

// 1. Write a function `isEven(num)` that returns `true` if the number is even and `false` otherwise.
console.log("\n")
function isEven(num) {
  if (num % 2 === 0) {
    console.log(true);
  } else {
    console.log(false);
  }
}
isEven(8);

// 2. Write a function `isPositive(num)` that checks whether a number is positive, negative, or zero.
console.log("\n")
function isPositive(num) {
  if (num > 0) {
    console.log("The given number is positive");
  } else if (num === 0) {
    console.log("The given number is zero");
  } else {
    console.log(`The given is Negative`);
  }
}
isPositive(8);
isPositive(-5);
isPositive(0);

// 3. Write a function `findGreater(a, b)` that returns the greater number.
console.log("\n")
function findGreater(a, b) {
  if (a > b) {
    console.log(`The number ${a} is greater than ${b}`);
  } else {
    console.log(`The number ${b} is greater than ${a}`);
  }
}
findGreater(5, 6);
findGreater(7, 6);

// 4. Write a function `canVote(age)` that returns `"Eligible"` if age is 18 or above, otherwise `"Not Eligible"`.
console.log("\n")
function canVote(age) {
  if (age >= 18) {
    console.log("Eligible to Vote");
  } else {
    console.log("Not Eligible to Vote due to underage");
  }
}
canVote(21);
canVote(17);

// 5. Write a function `checkNumber(num)` that returns `"Even"` or `"Odd"`.
console.log("\n")
function checkNumber(num) {
  if (num % 2 === 0) {
    console.log(`The given number, ${num} is an even number.`);
  } else {
    console.log(`The given number, ${num} is an odd number.`);
  }
}
checkNumber(57);
checkNumber(20);

// 6. Write a function `getGrade(marks)` using these rules:
// 80+ → A
// 70+ → B
// 60+ → C
// 50+ → D
// Below 50 → Fail
console.log("\n")
function getGrade(marks) {
  if (marks > 80) {
    console.log("A Grade");
  } else if (marks > 70) {
    console.log("B Grade");
  } else if (marks > 60) {
    console.log("C Grade");
  } else if (marks > 50) {
    console.log("D Grade");
  } else if (marks > 0) {
    console.log("F Grade");
  }
}
getGrade(49);
getGrade(75);
getGrade(95);
getGrade(65);
getGrade(56);

// 1. Write a function isDivisibleBy5(num) that returns true if the number is divisible by 5.
console.log("\n")
function isDivisibleBy5(num) {
  if (num % 5 === 0) {
    console.log(true);
  } else {
    console.log(false);
  }
}
isDivisibleBy5(45);
isDivisibleBy5(41);

// =============== LEVEL 3 — Functions + Strings ===============

// 1. Write a function `getLength(str)` that returns the length of a string.
console.log("\n")
function getLength(str) {
  return str.length;
}
console.log(getLength("Ansar"));

// 2. Write a function `toUpperCase(str)` that returns the string in uppercase.
console.log("\n")
function toUpperCase(str) {
  let upperCase = str.toUpperCase();
  return upperCase;
}
console.log(toUpperCase("Ansar"));

// 3. Write a function `getFirstCharacter(str)` that returns the first character.
console.log("\n")
function getFirstCharacter(str) {
  f_char = str.charAt(0);
  return f_char;
}
console.log(getFirstCharacter("Shaikh"));

// 4. Write a function `getLastCharacter(str)` that returns the last character.
console.log("\n")
function getLastCharacter(str) {
  let last_char = str[str.length - 1];
  return last_char;
}
console.log(getLastCharacter("Shaikh"));

// 5. Write a function `isLongWord(word)` that returns `true` if the word contains more than 5 characters.
console.log("\n")
function isLongWord(word) {
  if (word.length > 5) {
    console.log(`${word} is a long word: ${true}`);
  } else {
    console.log(`${word} is not a long word: ${false}`);
  }
}
isLongWord("Muhammad");
isLongWord("Anas");

// =============== Level 4 — Small Problem Solving ===============

// 1. Write a function calculateDiscount(price, discount) that returns the final price after applying the discount percentage.
// calculateDiscount(1000, 20);
// 800
console.log("\n")
function calculateDiscount(price, discount) {
  // let discounteddeduction = price * (discount/100);
  // let discountedPrice = price - discounteddeduction;
  // return discountedPrice;
  return price * (1 - discount / 100);
}
console.log(calculateDiscount(2500, 15));

// 1. Write a function `calculateAge(birthYear, currentYear)` that returns the person's age.
console.log("\n")
function calculateAge(birthYear, currentYear) {
  age = currentYear - birthYear;
  return `age = ${age}`;
}
console.log(calculateAge(1999, 2026));

// 2. Write a function `convertToMinutes(hours)` that converts hours into minutes.
console.log("\n")
function convertToMinutes(hours) {
  return hours * 60;
}
console.log(convertToMinutes(2));

// 3. Write a function `getLargest(a, b, c)` that returns the largest of three numbers.
console.log("\n")
function getLargest(a, b, c) {
  // if(a >= b && a >= c){
  //     // console.log(`a = ${a} is the largest number amongst ${a}, ${b}, ${c} `)
  //     return a;
  // }
  // else if(b >= a && b >= c){
  //     // console.log(`b = ${b} is the largest number amongst ${a}, ${b}, ${c} `)
  //     // return b;
  // }
  // else{
  //     // console.log(`c = ${c} is the largest number amongst ${a}, ${b}, ${c} `)
  //     // return c;
  // }
  return Math.max(a, b, c);
}
console.log(getLargest(5, 6, 7));
console.log(getLargest(7, 6, 5));
console.log(getLargest(6, 7, 5));

// 4. Write a function calculator(a, b, operator).
console.log("\n")
function calculator(a, b, op) {
  if (op === "+") {
    return a + b;
  } else if (op === "-") {
    return a - b;
  } else if (op === "*") {
    return a * b;
  } else if (op === "/") {
    return a / b;
  }
}
console.log(calculator(2, 5, "-"));
console.log(calculator(2, 5, "+"));
console.log(calculator(2, 5, "/"));
console.log(calculator(2, 5, "*"));

// =============== Bonus Challenges ===============


// 1. Create `countCharacters(str)` without using `.length`.
console.log("\n")
function countCharacters(str) {
    let count = 0;
    
    // for(let i =0; i < str.length; i++){
    for (let char of str) {
        count++; 
    }
    
    return count;
}

console.log(countCharacters("My Name is Ansar Waseem")); 



// 2. Create `reverseString(str)` that returns the reversed string.
// reverseString("hello");
// // "olleh"
console.log("\n")
function reverseString(str){
    return str.split('').reverse().join('');
}
console.log(reverseString("ansar"))


// 1. Create `countVowels(str)` that returns the number of vowels.
console.log("\n")
function countVowels(str) {
    const vowels = "aeiouAEIOU";
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("Ansar Waseem")); 
console.log(countVowels("JavaScript"));  


// 2. Create `factorial(num)`.
// factorial(5);
// // 120
console.log("\n");
function factorial(num){
    let factorials = 1;

    for(let i = num; i > 0; i--){
        factorials = factorials * i;
    }
    return factorials;
}
console.log(factorial(4));
console.log(factorial(6));

// 1. Create `isPalindrome(word)` that checks whether a word reads the same backward.
// isPalindrome("madam"); // true
// isPalindrome("hello"); // false
console.log("\n");
function isPalindrome(str){
    const cleanStr = str.toLowerCase();

    const reversedStr = cleanStr.split('').reverse().join('');

    if(cleanStr === reversedStr){
        console.log(`${str} is a palindrome hence, ${true}`);
    }
    else{
        console.log(`${str} is not a palindrome hence, ${false}`);
    }
}
isPalindrome("Maham");
isPalindrome("Maria");