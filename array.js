var marks = Array[6];
var marks = new Array(35, 45, 56, 76, 87, 100);
var marks = [35, 45, 56, 76, 87, 100];
console.log(marks[2]);
marks[1] = 88;
console.log(marks[1]);
console.log(`Add new value to array at last place`);// Add new value to array at last place
console.log(marks.push(65));
console.log(`Delete last value from array`);// Delete last value from array
marks.pop();
console.log(`Add value to array in the beginning at 0th index`);// Add value to arre in the beginning at 0th index
marks.unshift(78);
console.log(marks);
console.log(`Length always start from 1`);//Length always start from 1
console.log(marks.length);
console.log(`Index always start from 0`)
console.log(marks.indexOf(100));
console.log(marks.includes(120))
submarks=marks.slice(2,4)
console.log(submarks);