//2.5 Slow tests. Keep only the durations above 10 seconds.
const durations = [12, 8, 20, 15, 5];
const nDuration = durations.filter((durations) => durations > 10);
console.log(nDuration);

//2.6 Even numbers. Keep only the even numbers from an array of 1 to 10.
const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumber = number.filter((number) => number % 2 == 0);
console.log(evenNumber);

//2.7 Find the login tests. Keep only the names that contain “login”.

const testNames = [
  "login valid user",
  "payment by card",
  "login wrong password",
  "logout",
];
const filteredName = testNames.filter((testNames) =>
  testNames.includes("login"),
);
console.log(filteredName);

//2.8 Total and average duration. Find the total with reduce, then calculate the average.

//const durations = [12, 8, 20, 15, 5];

let newDuration = durations.reduce((durations, total) => durations + total, 0);
console.log(
  `Total = ${newDuration}, Average = ${newDuration / durations.length}`,
);

//2.9 Slowest test. Find the largest duration with reduce.

//const durations = [12, 8, 20, 15, 5];
let slowest = durations.reduce((slowestSoFar, duration) =>
  Math.max(slowestSoFar, duration),
);
console.log(slowest);

//2.10 Chain all three. Take the durations above 10 seconds, convert them to milliseconds, and find their total in one chain.
//const durations = [12, 8, 20, 15, 5];
const newDuration1 = durations
  .filter((durations) => durations > 10)
  .map((durations) => durations * 1000)
  .reduce((durations, total) => durations + total, 0);
console.log(newDuration1);

//2.11 Find the bug.
let numbers = [1, 2, 3];
let doubled = numbers.map((number) => number * 2);
console.log(doubled);
