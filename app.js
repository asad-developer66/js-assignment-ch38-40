// // Question 1:


// Write a custom function power(a, b), to calculate the value of a raised to b.

// // Answer 

// function power(a, b) {
//     let result = 1;
//     for (let i = 1; i <= b; i++) {
//         result *= a;
//     }
//     return result;
// }



// // Question 2:


// Any year is entered through the keyboard. Write a function to determine whether the year is a leap year or not.


// // Answer 

// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         return true;
//     } else {
//         return false;
//     }
// }



// // Question 3:

// Calculate the area of a triangle using two functions, with area = √(S(S−a)(S−b)(S−c)) and S = (a+b+c)/2.

// // Answer 

// function semiPerimeter(a, b, c) {
//     return (a + b + c) / 2;
// }

// function triangleArea(a, b, c) {
//     let S = semiPerimeter(a, b, c);
//     return Math.sqrt(S * (S - a) * (S - b) * (S - c));
// }





// // Question 4:


// Function that receives marks in 3 subjects and returns average and percentage.

// // Answer 

// function average(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// function percentage(m1, m2, m3) {
//     return ((m1 + m2 + m3) / 300) * 100;
// }

// function mainFunction(m1, m2, m3) {
//     console.log("Average: " + average(m1, m2, m3));
//     console.log("Percentage: " + percentage(m1, m2, m3) + "%");
// }






// // Question 5:



// Distance between two cities (km) to meters, feet, inches, cm.


// // Answer 


// function toMeters(km) { return km * 1000; }
// function toFeet(km) { return km * 3280.84; }
// function toInches(km) { return km * 39370.1; }
// function toCentimeters(km) { return km * 100000; }


// // Question 6:



// Custom function to find index of a character.


// // Answer 



// function customIndexOf(str, char) {
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === char) return i;
//     }
//     return -1;
// }








// // Question 7:



// Function to delete all vowels from a sentence.


// // Answer 




// function removeVowels(str) {
//     return str.replace(/[aeiouAEIOU]/g, '');
// }


// // Question 8:



// Function with switch to count occurrences of two vowels in succession.


// // Answer 




// function countDoubleVowels(str) {
//     let count = 0;
//     for (let i = 0; i < str.length - 1; i++) {
//         let pair = str[i] + str[i + 1];
//         switch(pair) {
//             case 'aa': case 'ae': case 'ai': case 'ao': case 'au':
//             case 'ea': case 'ee': case 'ei': case 'eo': case 'eu':
//             case 'ia': case 'ie': case 'ii': case 'io': case 'iu':
//             case 'oa': case 'oe': case 'oi': case 'oo': case 'ou':
//             case 'ua': case 'ue': case 'ui': case 'uo': case 'uu':
//                 count++;
//         }
//     }
//     return count;
// }




// // Question 9:


// Calculate overtime pay (Rs. 12 per hour for >40 hours).



// // Answer 





// function overtimePay(hours) {
//     if (hours > 40) return (hours - 40) * 12;
//     else return 0;
// }


// // Question 10:

// Find number of 100, 50, 10 notes for a given amount.


// // Answer 


// function currencyNotes(amount) {
//     let hundreds = Math.floor(amount / 100);
//     amount %= 100;
//     let fifties = Math.floor(amount / 50);
//     amount %= 50;
//     let tens = Math.floor(amount / 10);
//     return {hundreds, fifties, tens};
// }










