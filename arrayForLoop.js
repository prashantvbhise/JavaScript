var marks = new Array(35, 45, 56, 76, 87, 100);
let sum=0;
for (i=0; i<marks.length; i++){
 // console.log(marks[i]);
  //another way --> sum += marks[i];
  sum = sum + marks[i];
}
console.log(sum);