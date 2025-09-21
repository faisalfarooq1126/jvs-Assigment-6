// chap 31-34 start.
// Q1)
// var date = new Date();
// console.log(date);
// //  Q2)

// var DayofMonth = ["january","febraruy","March","Aprai","May","June","July","August","September","october","November","December"];

// var currentmonth = DayofMonth [date.getMonth()];

// console.log(currentmonth);

// // Q3)

// var Dayofweek = ["sun","monday","Tuesday","wenesday","Thursday","Friday","Sat"]
//  console.log(Dayofweek[6]);

// //  Q4)

//  var date = new Date();
// var day = date.getDay();

// if (day === 0 || day === 6) {
//   console.log ("It's Fun day");
// }

// // Q5)

// var date = new Date();
// var todayDate = date.getDate(); 

// if (todayDate < 16) {
//   alert("First fifteen days of the month");
// } else  if(todayDate >= 16) {
//   alert("Last days of the month");
// }

// // Q6)
// var now = new Date();  
// var elapsedMilliseconds = now.getTime();
// var elapsedMinutes = elapsedMilliseconds / (1000 * 60);

// alert("Current Date: " + now + 
//       "\nElapsed milliseconds since Jan 1, 1970: " + elapsedMilliseconds + 
//       "\nElapsed minutes since Jan 1, 1970: " + elapsedMinutes);

// Q7)
// var hour = prompt();
// hour = parseInt(hour);

// if (hour < 12) {
//   alert("It's AM");
// } else {
//   alert("It's PM");
// }

// Q8)
// var laterDate = new Date(2020, 11, 31); 
// alert(laterDate);

//Q9)
// var Ramdanstart = new Date("june ,18 2015"); 

// var today = new Date();

// var diff = today-Ramdanstart;

// var daysPast = Math.floor(diff/ (100 * 60* 60* 24));
// alert(daysPast +  " Days passed since 1st Ramadan (June 18, 2015): ");

// Q10)
// var referenceDate = new Date(" Sat Dec 05 2015 22:50:16 GMT+0500");

// var start2015 = new Date("Thu Jan 01 2015 00:00:00 GMT+0500");

// var diffMs = referenceDate - start2015;

// var diffSec = Math.floor(diffMs / 1000);


// alert(referenceDate.toString() + "\n" +
//       diffSec + " seconds had passed since beginning of 2015");

      
// Q11)
// var currentDate = new Date();

// var oneHourAhead = new Date(currentDate);

// oneHourAhead.setHours(oneHourAhead.getHours() + 1);

// document.write("Current Date & Time: " + currentDate + "<br><br>");

// document.write("One Hour Ahead: " + oneHourAhead);

// Q12)

// var currentDate = new Date();

// var onefullyearAhead = new Date(currentDate);

// onefullyearAhead.setFullYear(onefullyearAhead.getFullYear() - 100);

// document.write("Current Date & Time: " + currentDate + "<br><br>");

// document.write("100 years back it was sun: " + onefullyearAhead);

// Q13)
// var  age = prompt("Enter your age:");

// var  currentYear = new Date().getFullYear();

// var  birthYear = currentYear - age;

// document.write("Your age is " , age ,"<br>");
// document.write("Your birth year is " + birthYear);

// Q14)

// var customerName = prompt("Enter Customer Name:");
// var currentMonth = prompt("Enter Current Month:");

// var numberOfUnits = parseFloat(prompt("Enter Number of Units:"));
// var chargesPerUnit = parseFloat(prompt("Enter Charges per Unit:"));
// var latePaymentSurcharge = parseFloat(prompt("Enter Late Payment Surcharge:"));

// var netAmount = numberOfUnits * chargesPerUnit;

// var grossAmount = netAmount + latePaymentSurcharge;

// netAmount = netAmount.toFixed(2);
// grossAmount = grossAmount.toFixed(2);
// chargesPerUnit = chargesPerUnit.toFixed(2);
// latePaymentSurcharge = latePaymentSurcharge.toFixed(2);

// document.write("<h2>K-Electric Bill</h2>");
// document.write("Customer Name: <b>" + customerName + "</b><br>");
// document.write("Month: <b>" + currentMonth + "</b><br>");
// document.write("Number of Units: <b>" + numberOfUnits + "</b><br>");
// document.write("Charges per Unit: <b>" + chargesPerUnit + "</b><br><br>");
// document.write("Net Amount Payable (within Due Date): <b>" + netAmount + "</b><br>");
// document.write("Late Payment Surcharge: <b>" + latePaymentSurcharge + "</b><br>");
// document.write("Gross Amount Payable (after Due Date): <b>" + grossAmount + "</b><br>");
