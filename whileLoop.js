/*4. Sum of digits (while loop and %)
Take the number 4827 and add up its digits.
Expected: 21
Hint: number % 10 gives the last digit. Dividing by 10 and dropping the decimal part removes it. */

let number = 4827;
let total = 0;

while (number > 0) {
  const lastNumber = number % 10;
  total += lastNumber;
  number = Math.floor(number / 10);
  console.log(number, total);
}
console.log(`Sum of digits = ${total}`);
