//CHAPTER 26-30
// 1. Positive Floating Point Number
var posNum = 3.45214;

document.write("<h3>Positive Number</h3>");
document.write("Number: " + posNum + "<br>");
document.write("Round off value: " + Math.round(posNum) + "<br>");
document.write("Floor value: " + Math.floor(posNum) + "<br>");
document.write("Ceil value: " + Math.ceil(posNum) + "<br><br>");

// 2. Negative Floating Point Number
var negNum = -2.673;

document.write("<h3>Negative Number</h3>");
document.write("Number: " + negNum + "<br>");
document.write("Round off value: " + Math.round(negNum) + "<br>");
document.write("Floor value: " + Math.floor(negNum) + "<br>");
document.write("Ceil value: " + Math.ceil(negNum) + "<br><br>");

// 3. Absolute Value of a Number
var absNum = -4;

document.write("<h3>Absolute Value</h3>");
document.write("The absolute value of " + absNum + " is " + Math.abs(absNum));

// 4. Dice Simulation (1 to 6)

var dice = Math.floor(Math.random() * 6) + 1;
document.write("Random dice value: " + dice + "<br><br>");

// 5. Coin Toss (Heads / Tails)

var coin = Math.floor(Math.random() * 2) + 1;

document.write(coin + "<br>");
if (coin === 1) {
    document.write("Random coin value: Tails<br><br>");
} else {
    document.write("Random coin value: Heads<br><br>");
}

// 6. Random Number Between 1 and 100

var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random number between 1 and 100: " + randomNum + "<br><br>");

// 7. User Weight Input & Parse

var weight = prompt("Enter your weight in kilograms");
var parsedWeight = parseFloat(weight);

document.write("The weight of user is " + parsedWeight + " kilograms");

// 8. Secret Number Guessing Game

// Generate a random secret number between 1 and 10
var secretNumber = Math.floor(Math.random() * 10) + 1;

// Ask user to enter a number
var userInput = prompt("Enter a number between 1 and 10");

// Convert input to number
var userNumber = parseInt(userInput);

// Check if user's input matches the secret number
if (userNumber === secretNumber) {
    alert("Congratulations! You guessed the correct number.");
} else {
    alert("Try again!");
}


//CHAPTER 31-34
// 1. Display current date and time
const now = new Date();
console.log(now.toString());

// 2. Alert current month in words
const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
alert("Current month: " + months[now.getMonth()]);

// 3. Alert first 3 letters of current day
const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
alert("Today is " + days[now.getDay()]);

// 4. Show message if it's Saturday or Sunday
const today = days[now.getDay()];
if (today === "Sat" || today === "Sun") {
  alert("It's Fun day");
}

// 5. First fifteen or last days of the month
const date = now.getDate();
if (date <= 15) {
  alert("First fifteen days of the month");
} else {
  alert("Last days of the month");
}

// 6. Minutes since Jan 1, 1970
const milliseconds = now.getTime();
const minutes = milliseconds / (1000 * 60);
console.log("Elapsed milliseconds since Jan 1, 1970:", milliseconds);
console.log("Elapsed minutes since Jan 1, 1970:", minutes);

// 7. AM or PM
if (now.getHours() < 12) {
  alert("It's AM");
} else {
  alert("It's PM");
}

// 8. Date object for last day of last month of 2020
const laterDate = new Date(2020, 11, 31);
console.log("Later date:", laterDate.toString());

// 9. Days passed since 1st Ramadan 2015 (June 18, 2015)
const ramadan2015 = new Date(2015, 5, 18); // month is 0-based
const day = new Date();
const diffMs = day - ramadan2015;
const daysPassed = Math.floor(diffMs / (1000 * 60 * 60 * 24));
alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// 10. Seconds elapsed since beginning of 2015
const start2015 = new Date(2015, 0, 1);
const secondsElapsed = Math.floor((today - start2015) / 1000);
console.log("On reference date:", today.toString());
console.log(secondsElapsed + " seconds had passed since beginning of 2015");

// 11. Date one hour ago
const currentDate = new Date();
const oneHourAgo = new Date(currentDate.getTime() - (60 * 60 * 1000));
console.log("Current date:", currentDate.toString());
console.log("1 hour ago:", oneHourAgo.toString());

// 12. Date 100 years back
const current = new Date();
const hundredYearsBack = new Date();
hundredYearsBack.setFullYear(current.getFullYear() - 100);
alert("Current date: " + current.toString());
alert("100 years back, it was " + hundredYearsBack.toString());

// 13. Calculate age and birth year
const age = prompt("Enter your age:");
const currentYear = new Date().getFullYear();
const birthYear = currentYear - age;
document.write("Your age is " + age + "<br>");
document.write("Your birth year is " + birthYear);

// 14. K-Electric bill (sample values)
const customerName = "ABC Customer";
const currentMonth = months[new Date().getMonth()];
const units = 410;
const chargesPerUnit = 16;
const netAmount = units * chargesPerUnit;
const latePaymentSurcharge = 350;
const grossAmount = netAmount + latePaymentSurcharge;

document.write("<h3>K-Electric Bill</h3>");
document.write("Customer Name: " + customerName + "<br>");
document.write("Month: " + currentMonth + "<br>");
document.write("Number of units: " + units + "<br>");
document.write("Charges per unit: " + chargesPerUnit + "<br>");
document.write("Net Amount Payable (within Due Date): " + netAmount.toFixed(2) + "<br>");
document.write("Late Payment Surcharge: " + latePaymentSurcharge.toFixed(2) + "<br>");
document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2));
