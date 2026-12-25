//2.12 Challenge: test report. Each item below is an object, which groups related values under names. Read a value with a dot, such as result.status.

const results = [
  { name: "Login", status: "passed", duration: 12 },
  { name: "Payment", status: "failed", duration: 20 },
  { name: "Search", status: "passed", duration: 8 },
  { name: "Logout", status: "passed", duration: 5 },
  { name: "Refund", status: "failed", duration: 15 },
];
//Names of the failed tests.
const filteredName = results
  .filter((result) => result.status.includes("failed"))
  .map((result) => result.name);
console.log(filteredName);

//Total duration.
const nDuration = results
  .map((results) => results.duration)
  .reduce((total, duration) => total + duration, 0);
console.log(nDuration);

//Number of passed tests
const passedName = results.filter((results) =>
  results.status.includes("passed"),
);
console.log(passedName.length);

//Pass percentage
const passedcount = results.filter((result) => result.status === "passed");
console.log((passedcount.length / results.length) * 100);
