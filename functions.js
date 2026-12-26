const greet = "Morning";
if (1 == 1) {
  let greet = "Afternoon";
}
console.log(greet);

function add(a, b) {
  let greet = "Afternoon";
  return a + b;
}

let sum = add(2, 3);
console.log(sum);

let sumofNum = (c, d) => c + d;
console.log(sumofNum(3, 5));
