/* //2.1 Browser list.
var browserListArray = ["Chrome", "Firefox", "Safari"];
console.log(browserListArray[0]);
console.log(browserListArray[browserListArray.length - 1]);
browserListArray.push("Edge");
console.log(browserListArray); */

/* //2.2 Print each duration.
const durations = [12, 8, 20, 15, 5];
for (let i = 0; i < durations.length; i++) {
  console.log(`Test ${i + 1}: ${durations[i]} Sec `);
} */

/* //2.3 Seconds to milliseconds. Convert every duration to milliseconds.
const durations = [12, 8, 20, 15, 5];
var mDuration = durations.map(durations => durations*1000);
console.log(mDuration)
 */

//2.4 Format test names.
const labels = ["login", "payment", "logout"];
const cLabels = labels.map((labels) => `TEST: ${labels.toUpperCase()}`);
console.log(cLabels);
