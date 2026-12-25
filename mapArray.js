var scores = [11, 12, 13, 14, 15, 16];
var evenscores = [];
//Using nested loop to filtering the even number and creating new array and multipy with 3
for (let i = 0; i < scores.length; i++) {
  if (scores[i] % 2 == 0) {
    evenscores.push(scores[i] * 3);
  }
}
console.log(evenscores);
let evenscoresfilter = scores.filter((scores) => scores % 2 == 0);
let mappedArray = evenscoresfilter.map((scores) => scores * 3);
console.log(`mappedArray = ${mappedArray}`);
console.log(mappedArray);

//Operation chaining filter, map and reduce in 1 statment
let sumVal = scores
  .filter((scores) => scores % 2 == 0)
  .map((scores) => scores * 3)
  .reduce((scores, total) => scores + total, 0);

console.log(sumVal);
