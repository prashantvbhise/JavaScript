var scores = [23, 24, 25, 26, 27, 28, 29, 30, 1, 2, 4];
var evenscores = [];
//Using nested loop to filtering the even number
for (let i = 0; i < scores.length; i++) {
  if (scores[i] % 2 == 0) {
    evenscores.push(scores[i]);
  }
}
console.log(evenscores);
//Using Filter option, filtering the even number
let evenscoresfilter = scores.filter((scores) => scores % 2 == 0);
console.log(evenscoresfilter);
