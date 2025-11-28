// Just fotvlearning, not part of lab


const date = new Date(2025, 11, 26); // December 26th, 2025. Note: December is 11 as for months...
// because JS uses zero-based indexing

// Default usage (browser locale)
console.log(date.toLocaleDateString('en-US')); // Output might be "12/26/2025" (in US locale)

// Specifying a specific locale
console.log(date.toLocaleDateString('en-GB')); // Output: "26/12/2025"

// Customizing the output with options
const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
console.log(date.toLocaleDateString('de-DE', options)); // Output: "Freitag, 26. Dezember 2025"
console.log(date.toLocaleDateString('en-US', options)); // Output: "Friday, December 26, 2025"
console.log(date.toLocaleDateString('ar-SA', options)); //output: next line...
// الجمعة، ٦ رجب ١٤٤٧ هـ 

alert(date.toLocaleDateString('ar-SA', options)); //displays date variable in alert window, ...
// with specification of arabic language, and Saudi Arabia (SA) zone

// Timeout - Sets a timer and activates the command ofter time out. Note: Time is in milliseconds
var alertCmdID = setTimeout('alert("Test")', 5000);
