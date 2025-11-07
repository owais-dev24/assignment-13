// ==================== Chapter 1 (Alerts) ====================

alert("First Name: Owais");
alert("Last Name: Uddin");
alert("Email: owais@example.com");
alert("Phone Number: 03700-146795");
alert("Password: ********");

alert("You're learning JavaScript!");
alert("Welcome to my JavaScript world! Let's begin the journey 🚀");


// ==================== Chapter 2 (Variables for Strings) ====================

var favoriteMovie = "Inception";
var bestSinger;
bestSinger = "Atif Aslam";

var teamName = "CodeMasters";
alert("Our team name is: " + teamName);

var bestMan = "Charlie";
bestMan = "John";
alert("The new best man is: " + bestMan);


// ==================== Chapter 3 (Variables for Numbers) ====================

var caseQty = 144;
alert("The case quantity is: " + caseQty);

var num = 9;
var total = num + 11;
alert("The total after adding 11 is: " + total);


// ==================== Chapter 4 (Variable Names) ====================

var city = "Karachi", country = "Pakistan", population = 20000000;
alert("City: " + city + "\nCountry: " + country + "\nPopulation: " + population);

document.write("<h1>Rules for Naming JS Variables</h1>");
document.write("Variable names can only contain letters, numbers, $ and _.<br>");
document.write("Variable names must begin with a letter, $ or _.<br>");
document.write("Variable names are case sensitive.<br>");
document.write("Variable names should not be JS reserved keywords.<br><br>");


// ==================== Chapter 5 (Math Expressions) ====================

var a = 3, b = 5;
var sum = a + b;
document.write("Sum of " + a + " and " + b + " is " + sum + "<br>");
document.write("Subtraction is: " + (a - b) + "<br>");
document.write("Multiplication is: " + (a * b) + "<br>");
document.write("Division is: " + (a / b) + "<br>");
document.write("Modulus is: " + (a % b) + "<br><br>");


// ==================== Variable Operations ====================

var number;
document.write("Value after variable declaration is: " + number + "<br>");
number = 5;
document.write("Initial value: " + number + "<br>");
number++;
document.write("Value after increment is: " + number + "<br>");
number = number + 7;
document.write("Value after addition is: " + number + "<br>");
number--;
document.write("Value after decrement is: " + number + "<br>");
var remainder = number % 3;
document.write("The remainder is: " + remainder + "<br><br>");


// ==================== Movie Ticket ====================

var ticketPrice = 600;
var totalCost = ticketPrice * 5;
document.write("Total cost to buy 5 tickets is " + totalCost + " PKR<br><br>");


// ==================== Table of 9 ====================

document.write("<h3>Table of 9</h3>");
for (var i = 1; i <= 10; i++) {
  document.write("9 x " + i + " = " + (9 * i) + "<br>");
}
document.write("<br>");


// ==================== Temperature Converter ====================

var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F<br>");
var f = 70;
var c = (f - 32) * 5/9;
document.write(f + "°F is " + c + "°C<br><br>");


// ==================== Shopping Cart ====================

document.write("<h2>Shopping Cart</h2>");
var priceItem1 = 650, priceItem2 = 100;
var qty1 = 3, qty2 = 7, shipping = 100;
var total = (priceItem1 * qty1) + (priceItem2 * qty2) + shipping;
document.write("Price of item 1: " + priceItem1 + "<br>");
document.write("Quantity of item 1: " + qty1 + "<br>");
document.write("Price of item 2: " + priceItem2 + "<br>");
document.write("Quantity of item 2: " + qty2 + "<br>");
document.write("Shipping Charges: " + shipping + "<br>");
document.write("Total Cost: " + total + "<br><br>");


// ==================== Currency in PKR ====================

document.write("<h2>Currency in PKR</h2>");
var usd = 10, riyal = 25;
var pkr = (usd * 104.80) + (riyal * 28);
document.write("Total Currency in PKR: " + pkr + "<br><br>");


// ==================== Age Calculator ====================

document.write("<h2>Age Calculator</h2>");
var currentYear = 2016;
var birthYear = 1992;
var age = currentYear - birthYear;
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("Your Age is: " + age + "<br><br>");


// ==================== The Geometrizer ====================

document.write("<h2>The Geometrizer</h2>");
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br><br>");


// ==================== The Lifetime Supply Calculator ====================

document.write("<h2>The Lifetime Supply Calculator</h2>");
var snack = "Chocolate Chip Cookies";
var currentAge = 15;
var maxAge = 65;
var perDay = 3;
var totalSnacks = (maxAge - currentAge) * 365 * perDay;
document.write("Favorite Snack: " + snack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write("You will need " + totalSnacks + " " + snack + " to last you until the ripe old age of " + maxAge + ".<br><br>");


// ==================== Chapter 9 (Math Expressions Continued) ====================

// Question 1
var number;
document.write("Value after variable declaration is: " + number + "<br>");
number = 5;
document.write("Initial value: " + number + "<br>");
number++;
document.write("Value after increment is: " + number + "<br>");
number = number + 7;
document.write("Value after addition is: " + number + "<br>");
number--;
document.write("Value after decrement is: " + number + "<br>");
document.write("The remainder is: " + (number % 3) + "<br><br>");

// Question 2
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
document.write("<h3>Question 2</h3>");
document.write("a = 2, b = 1<br>");
document.write("Result = " + result + "<br>");
document.write("Step 1: --a → 1<br>");
document.write("Step 2: --a - --b → 1 - 0 = 1<br>");
document.write("Step 3: --a - --b + ++b → 1 - 0 + 1 = 2<br>");
document.write("Step 4: --a - --b + ++b + b-- → 2 + 1 = 3<br><br>");

// Question 3
var userName = prompt("Enter your name:");
document.write("<h3>Question 3</h3>");
document.write("Hello " + userName + "! Welcome <br><br>");


// Question 4 nahi hai pdf me


// Question 5
var tableNum = prompt("Enter a number for table:", 5);
document.write("<h3>Table of " + tableNum + "</h3>");
for (var i = 1; i <= 10; i++) {
  document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
document.write("<br>");

// Question 6: Marks Sheet

// Subjects
var subject1 = "English";
var subject2 = "Maths";
var subject3 = "Urdu";

// Total marks for each subject
var totalMarksEach = 100;

// Obtained marks
var obtained1 = 54;
var obtained2 = 54;
var obtained3 = 48;

// Calculations
var totalMarks = totalMarksEach * 3;
var totalObtained = obtained1 + obtained2 + obtained3;
var percentage = (totalObtained / totalMarks) * 100;

// Display Result
document.write("<h2>Marks Sheet</h2>");
document.write("<table border='1' cellpadding='8' cellspacing='0'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarksEach + "</td><td>" + obtained1 + "</td><td>" + (obtained1 / totalMarksEach * 100).toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarksEach + "</td><td>" + obtained2 + "</td><td>" + (obtained2 / totalMarksEach * 100).toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarksEach + "</td><td>" + obtained3 + "</td><td>" + (obtained3 / totalMarksEach * 100).toFixed(2) + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th><th>" + percentage.toFixed(2) + "%</th></tr>");
document.write("</table>");
