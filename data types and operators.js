/*1. Test run summary (data types and operators)
Store a project name, total tests (50), passed tests (42) and whether the run is complete (true/false) in variables. Calculate the failed tests and the pass percentage, then print everything.
Expected: Failed = 8, Pass % = 84*/

const projectName= 'javascriptLearning'
const totalCases = 45;
const passCases = 37;
const isRunComplete = true;

const failedCases =totalCases-passCases;
const passPercentage = (passCases/totalCases)*100;

console.log("Project Name : "+projectName);
console.log("Run complete: "+isRunComplete);
console.log("Total Cases = "+totalCases+", "+"Failed = "+failedCases+", "+ "Pass = "+passCases);
console.log("Pass % : "+passPercentage.toFixed(2));
console.log(typeof passPercentage);

