"use strict";
/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 9
   Tutorial Case

   Countdown Clock
   Author: Muhammad Usman
   Date:   2025-11-24

*/
// Exectue the function to run and display the clock
runClock();
setInterval("runClock()", 1000);

// function to create and run the contdown clock
function runClock()
{
   // store the current date and time
   var currentDay = new Date();
   var dateStr = currentDay.toLocaleDateString();
   var timeStr = currentDay.toLocaleTimeString();

   // Display the current date and time
   document.getElementById("dateNow").innerHTML = 
   dateStr + "<br>" + timeStr;

   //Calculate the days untl januray 1st
   var newYear = new Date("January 1, 2021");
   var nextYear = currentDay.getFullYear() + 1;
   newYear.setFullYear(nextYear);
   var daysLeft = (newYear - currentDay)/(1000*60*60*24);

   //calculate the hours left in the day
   var hrsLeft = (daysLeft - Math.floor(daysLeft))*24;

   // Calculate the mins & seconds left in the current hour
   var minsLeft = (hrsLeft - Math.floor(hrsLeft))*60;
   var secsLeft = (minsLeft - Math.floor(minsLeft))*60;

   //Display the time left until new years eve
   document.getElementById("days").textContent = Math.floor(daysLeft);
   document.getElementById("hrs").textContent = Math.floor(hrsLeft);
   document.getElementById("mins").textContent = Math.floor(minsLeft);
   document.getElementById("secs").textContent = Math.floor(secsLeft);
}
//Note: If you were to say just "alert("Whatever text")" it would still work as JS defaults to the window object
window.alert("welcome to Tulsa");





