/* 3. Sum and average (loop and running total)
Add all the numbers from 1 to 10 using a loop, then print the sum and average.
Expected: Sum = 55, Average = 5.5 */

const lastNumber = 10;
let totalNumber = 0;
for (let i = 1; i <= lastNumber; i++) {
  totalNumber += i;
  //console.log(totalNumber);
}
const avgNumber = totalNumber / lastNumber;
//console.log(avgNumber);
console.log(`Sum = ${totalNumber}, Average = ${avgNumber}`);
