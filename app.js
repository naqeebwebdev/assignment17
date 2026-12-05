
// ========================================
// JavaScript String Problems Assignment
// ========================================


// 1. Lowercase Name
// Write a function that takes a name as input and returns it all in lowercase.
function lowerName(name) {
    return name.toLowerCase();
}
console.log("1.", lowerName("NAQEEB"));


// 2. Uppercase Shouting
//Convert a given string into uppercase to simulate shouting. Example: "hello" →

function shouting(str) {
    return str.toUpperCase();
}
console.log("2.", shouting("hello"));


// 3. Count Characters
//Given a string, return the number of characters in it.
function countCharacters(str) {
    return str.length;
}
console.log("3.", countCharacters("JavaScript"));


//4. First Character
//Write a function that returns the first character of a string using charAt().

function firstCharacter(str) {
    return str.charAt(0);
}
console.log("4.", firstCharacter("Hello"));


// 5. Last Character
//Return the last character of any string using .charAt() and .length.
function lastCharacter(str) {
    return str.charAt(str.length - 1);
}
console.log("5.", lastCharacter("Hello"));


// 6. Find Position of Word
//Given a sentence, find the position (index) of the word "apple" using indexOf.
let sentence6 = "I like apple and mango";
console.log("6.", sentence6.indexOf("apple"));


//7. Extract First Word
//Use slice() and indexOf() to extract the first word from a sentence.
function firstWord(sentence) {
    let position = sentence.indexOf(" ");
    return position === -1 ? sentence : sentence.slice(0, position);
}
console.log("7.", firstWord("Hello World"));


//8. Replace a Word
//Replace the word "bad" with "good" in a given sentence using replace().
let sentence8 = "This is a bad day";
console.log("8.", sentence8.replace("bad", "good"));


// 9. Replace All Vowels
//Replace all occurrences of vowels in a string with "*" using replaceAll().
let sentence9 = "hello world";
console.log("9.", sentence9.replaceAll(/[aeiou]/gi, "*"));


// 10. Split Sentence into Words
//Convert a sentence into an array of words using split(" ").
let sentence10 = "I am learning JavaScript";
console.log("10.", sentence10.split(" "));


// 11. Capitalize First Letter
//Capitalize only the first letter of a given word.
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
console.log("11.", capitalize("hello"));


// 12. Find Second Word
//Write a function that returns the second word of a sentence using split().
function secondWord(sentence) {
    let words = sentence.split(" ");
    return words[1];
}
console.log("12.", secondWord("I love JavaScript"));


// 13. Censor a Word
//Replace all instances of a bad word like "dumb" in a string with "****".
let sentence13 = "You are dumb";
console.log("13.", sentence13.replaceAll("dumb", "****"));


// 14. Count Words in Sentence
//Use .split() and .length to count how many words are in a sentence.
function countWords(sentence) {
    return sentence.trim().split(/\s+/).length;
}
console.log("14.", countWords("I am learning JavaScript"));


// 15. Check if Word Exists
// Return true if a specific word (e.g., "cat") exists in a string using indexOf.
function checkWord(sentence) {
    if (sentence.indexOf("cat") !== -1) {
        return true;
    } else {
        return false;
    }
}
console.log("15.", checkWord("I have a cat"));


// 16. Extract Domain from Email
// Given an email address, extract and return the domain name (everything after @).
function getDomain(email) {
    let position = email.indexOf("@");
    return email.slice(position + 1);
}
console.log("16.", getDomain("john@gmail.com"));


// 17. Reverse Words in Sentence
// Given a sentence, split it into words, reverse the array, and join it back into a string.
let sentence17 = "I love JavaScript";
let result17 = sentence17.split(" ").reverse().join(" ");
console.log("17.", result17);


// 18. Check Palindrome (Basic)
// Write a function that checks if a word is the same when reversed (ignore case).
function palindrome(word) {
    word = word.toLowerCase();

    let reverse = word.split("").reverse().join("");

    if (word === reverse) {
        return true;
    } else {
        return false;
    }
}
console.log("18.", palindrome("Madam"));


//19. Count Vowels
// Count how many vowels are in a given string using a loop and charAt.
function countVowels(str) {
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        let ch = str.charAt(i).toLowerCase();

        if ("aeiou".indexOf(ch) !== -1) {
            count++;
        }
    }

    return count;
}
console.log("19.", countVowels("JavaScript"));

// 20. Alternate Case Converter
// Convert a string to alternating case (e.g., "hello" → "HeLlO").
function alternateCase(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) {
            result += str.charAt(i).toUpperCase();
        } else {
            result += str.charAt(i).toLowerCase();
        }
    }

    return result;
}
console.log("20.", alternateCase("hello"));


// 21. Title Casing a Sentence
function titleCase(sentence) {
    let words = sentence.split(" ");

    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() +
                   words[i].slice(1).toLowerCase();
    }

    return words.join(" ");
}
console.log("21.", titleCase("hello world javascript"));


// 21. Title Casing a Sentence
// Convert a full sentence so that the first letter of each word is capitalized.
function removeDuplicates(sentence) {
    let words = sentence.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        if (!result.includes(words[i].toLowerCase())) {
            result.push(words[i]);
        }
    }

    return result.join(" ");
}
console.log("22.", removeDuplicates("Hello world hello JavaScript"));


// 23. Mask Email Address
// Convert an email like john.doe@example.com to j***@example.com.
function maskEmail(email) {
    let position = email.indexOf("@");

    return email.charAt(0) + "***" + email.slice(position);
}
console.log("23.", maskEmail("john.doe@example.com"));


// 24. Find Most Frequent Word
// Return the word that appears most frequently in a paragraph.
function frequentWord(sentence) {
    let words = sentence.toLowerCase().split(" ");
    let maxCount = 0;
    let result = "";

    for (let i = 0; i < words.length; i++) {
        let count = 0;

        for (let j = 0; j < words.length; j++) {
            if (words[i] === words[j]) {
                count++;
            }
        }

        if (count > maxCount) {
            maxCount = count;
            result = words[i];
        }
    }

    return result;
}
console.log("24.", frequentWord("apple mango apple banana apple"));


// 25. Abbreviate a Full Name
// Given John Ronald Reuel Tolkien, return J.R.R.T. using split, charAt, and
// toUpperCase.
function abbreviate(name) {
    let words = name.split(" ");
    let result = "";

    for (let i = 0; i < words.length; i++) {
        result += words[i].charAt(0).toUpperCase() + ".";
    }

    return result;
}
console.log("25.", abbreviate("John Ronald Reuel Tolkien"));


// 26. Check if Anagram
// Write a function that checks whether two strings are anagrams (same letters, different 
function anagram(str1, str2) {
    str1 = str1.toLowerCase();
    str2 = str2.toLowerCase();

    let first = str1.split("").sort().join("");
    let second = str2.split("").sort().join("");

    if (first === second) {
        return true;
    } else {
        return false;
    }
}
console.log("26.", anagram("listen", "silent"));


// 27. Find All Word Positions
// Return all indices where a specific word occurs in a string (case-insensitive).
function findPositions(sentence, word) {
    let result = [];
    let position = 0;

    sentence = sentence.toLowerCase();
    word = word.toLowerCase();

    while (true) {
        let index = sentence.indexOf(word, position);

        if (index === -1) {
            break;
        }

        result.push(index);
        position = index + word.length;
    }

    return result;
}
console.log("27.", findPositions("Cat and cat are cute", "cat"));


// 28. Reverse Each Word
// Given a sentence, reverse each word individually but keep them in the same order.
function reverseWords(sentence) {
    let words = sentence.split(" ");

    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].split("").reverse().join("");
    }

    return words.join(" ");
}
console.log("28.", reverseWords("Hello World"));


// 29. Smart Word Wrap
// Break a sentence into lines of a given character limit, wrapping on spaces (not in the
// middle of a word).
function wordWrap(sentence, limit) {
    let words = sentence.split(" ");
    let result = "";
    let line = "";

    for (let i = 0; i < words.length; i++) {
        if (line.length > 0 && (line + " " + words[i]).length > limit) {
            result += line + "\n";
            line = words[i];
        } else {
            if (line.length === 0) {
                line = words[i];
            } else {
                line += " " + words[i];
            }
        }
    }

    result += line;
    return result;
}
console.log("29.", wordWrap("I am learning JavaScript programming", 10));


// 30. Find Longest Word
// Find and return the longest word in a sentence.
function longestWord(sentence) {
    let words = sentence.split(" ");
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}
console.log("30.", longestWord("I am learning JavaScript programming"));


// 31. Censor Multiple Bad Words
// Given a list of bad words, replace each with "***" in a paragraph using replaceAll
// and a loop.
function censorWords(sentence, badWords) {
    for (let i = 0; i < badWords.length; i++) {
        sentence = sentence.replaceAll(badWords[i], "***");
    }

    return sentence;
}
console.log("31.", censorWords("You are dumb and stupid", ["dumb", "stupid"]));


// 32. Detect Repeated Characters
// Return all characters that appear more than once in a string.
function repeatedCharacters(str) {
    let result = [];

    for (let i = 0; i < str.length; i++) {
        let ch = str.charAt(i);

        if (str.indexOf(ch) !== str.lastIndexOf(ch)) {
            if (!result.includes(ch)) {
                result.push(ch);
            }
        }
    }

    return result;
}
console.log("32.", repeatedCharacters("programming"));


// 33. Compress Repeating Characters
// Convert "aaabbbcc" to "a3b3c2".
function compressString(str) {
    let result = "";
    let count = 1;

    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) === str.charAt(i + 1)) {
            count++;
        } else {
            result += str.charAt(i) + count;
            count = 1;
        }
    }

    return result;
}
console.log("33.", compressString("aaabbbcc"));


// 34. Check Password Strength
// Create a function that checks if a password string meets criteria (min 8 chars, contains
// number, uppercase, lowercase).
function checkPassword(password) {
    let hasNumber = false;
    let hasUppercase = false;
    let hasLowercase = false;

    for (let i = 0; i < password.length; i++) {
        let ch = password.charAt(i);

        if (ch >= "0" && ch <= "9") {
            hasNumber = true;
        }

        if (ch >= "A" && ch <= "Z") {
            hasUppercase = true;
        }

        if (ch >= "a" && ch <= "z") {
            hasLowercase = true;
        }
    }

    if (password.length >= 8 && hasNumber && hasUppercase && hasLowercase) {
        return "Strong Password";
    } else {
        return "Weak Password";
    }
}
console.log("34.", checkPassword("Hello123"));


// 35. Extract Hashtags
// From a social media post, extract all words starting with #.
function extractHashtags(post) {
    let words = post.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        if (words[i].charAt(0) === "#") {
            result.push(words[i]);
        }
    }

    return result;
}
console.log("35.", extractHashtags("Learning #JavaScript #Coding"));


//36. CamelCase Converter
// Convert a sentence like "make this camel case" to "makeThisCamelCase".
function camelCase(sentence) {
    let words = sentence.toLowerCase().split(" ");
    let result = words[0];

    for (let i = 1; i < words.length; i++) {
        result += words[i].charAt(0).toUpperCase() +
                  words[i].slice(1);
    }

    return result;
}
console.log("36.", camelCase("make this camel case"));


//37. Parse CSV Line
// Given a CSV string like "name,age,email", return an array of values.
function parseCSV(str) {
    return str.split(",");
}
console.log("37.", parseCSV("name,age,email"));


// 38. Custom Split Without Using split()
// Write a function that splits a string by a space character without using .split().
function customSplit(str) {
    let result = [];
    let word = "";

    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) === " ") {
            if (word !== "") {
                result.push(word);
                word = "";
            }
        } else {
            word += str.charAt(i);
        }
    }

    if (word !== "") {
        result.push(word);
    }

    return result;
}
console.log("38.", customSplit("I love JavaScript"));


// 39. Format Phone Number
// Given a 10-digit string like "1234567890", return it in the format (123) 456-7890.
function formatPhone(number) {
    return "(" + number.slice(0, 3) + ") " +
           number.slice(3, 6) + "-" +
           number.slice(6);
}
console.log("39.", formatPhone("1234567890"));


// 40. Detect Palindromes in Sentence
// Return all palindromic words in a sentence (e.g., "madam is at civic center" →
// ["madam", "civic"]).
function findPalindromes(sentence) {
    let words = sentence.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        let word = words[i].toLowerCase();
        let reverse = word.split("").reverse().join("");

        if (word.length > 1 && word === reverse) {
            result.push(words[i]);
        }
    }

    return result;
}
console.log("40.", findPalindromes("madam is at civic center"));





















































// ========================================
// JavaScript Number Problems Assignment
// ========================================


// 1. Round a Number
// Round the number 4.7 using Math.round().
let num1 = 4.7;
console.log("1.", Math.round(num1));


// 2. Ceil a Decimal
// Use Math.ceil() to round 5.3 up to the next whole number.
let num2 = 5.3;
console.log("2.", Math.ceil(num2));


// 3. Floor a Decimal
// Use Math.floor() to round 8.9 down to the previous whole number.
let num3 = 8.9;
console.log("3.", Math.floor(num3));


// 4. Generate a Random Number (0–1)
// Create a function that returns a random number between 0 and 1 using
// Math.random().
function randomNumber() {
    return Math.random();
}
console.log("4.", randomNumber());


// 5. Random Integer (0–9)
// Generate a random whole number between 0 and 9.
let num5 = Math.floor(Math.random() * 10);
console.log("5.", num5);


// 6. Random Integer (1–100)
// Generate a random integer between 1 and 100.
let num6 = Math.floor(Math.random() * 100) + 1;
console.log("6.", num6);


//7. Convert String to Integer
// Use parseInt() to convert the string "42" into a number.
let num7 = "42";
let result7 = parseInt(num7);
console.log("7.", result7);


//8. Convert String to Float
// Use parseFloat() to convert "3.14159" into a floating point number.
let num8 = "3.14159";
let result8 = parseFloat(num8);
console.log("8.", result8);


// 9. Round User Input
// Take a number from a form input, round it, and display the result on the page.
function roundInput() {
    let num = document.getElementById("number").value;
    let result = Math.round(num);

    document.getElementById("output").innerHTML = result;
}


// 10. Dice Simulator
// Simulate a 6-sided dice roll (returns a number between 1 and 6).
function diceRoll() {
    return Math.floor(Math.random() * 6) + 1;
}
console.log("10.", diceRoll());


// 11. Temperature Rounding
// Round a temperature value (e.g., 36.6) to the nearest integer using Math.round().
let temperature = 36.6;
console.log("11.", Math.round(temperature));


// 12. Ceil Shopping Price
// If the product price is $9.25, use Math.ceil() to charge the user $10.
let price = 9.25;
let result12 = Math.ceil(price);
console.log("12.", result12);


//13. Parse and Add
// Convert two string numbers like "10" and "5.5" using parseInt() and
// parseFloat() and add them.
let num13a = "10";
let num13b = "5.5";

let result13 = parseInt(num13a) + parseFloat(num13b);
console.log("13.", result13);


// 14. Random Even Number (2–20)
// Generate a random even number between 2 and 20.
let num14 = Math.floor(Math.random() * 10) * 2 + 2;
console.log("14.", num14);


// 15. Check if Parsed Value is a Number
// Write a function that checks if parseInt(input) is a valid number (not NaN).
function checkNumber(input) {
    let num = parseInt(input);

    if (!isNaN(num)) {
        return true;
    } else {
        return false;
    }
}
console.log("15.", checkNumber("123"));


// 16. Round All Prices in Array
// Given an array of prices with decimals, return a new array with all prices rounded.
let prices = [10.5, 20.7, 30.2, 45.8];
let result16 = [];

for (let i = 0; i < prices.length; i++) {
    result16.push(Math.round(prices[i]));
}
console.log("16.", result16);


// 17. Simulate Coin Toss
// Use Math.random() to simulate a coin toss that returns "Heads" or "Tails".
function coinToss() {
    let random = Math.random();

    if (random < 0.5) {
        return "Heads";
    } else {
        return "Tails";
    }
}
console.log("17.", coinToss());


//18. Random Integer within Range (Min–Max)
// Create a function that returns a random integer between any two numbers (inclusive).
function randomRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("18.", randomRange(1, 50));


// 19. Extract Number from Text19. Extract Number from Text
// Use parseFloat() to extract the number from "Total: 45.90 USD".
let text = "Total: 45.90 USD";
let result19 = parseFloat(text.slice(7));
console.log("19.", result19);


//20. Round to Nearest 0.5
// Given a decimal number, round it to the nearest 0.5 (e.g., 4.3 → 4.5, 4.1 → 4.0).
function roundHalf(num) {
    return Math.round(num * 2) / 2;
}
console.log("20.", roundHalf(4.3));
console.log("20.", roundHalf(4.1));







