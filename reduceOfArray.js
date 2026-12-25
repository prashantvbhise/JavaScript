var marks = new Array(35, 45, 56, 76, 87, 100);

let newmarks = marks.reduce((marks, total) => marks + total, 0);
console.log(`newmarks = ${newmarks}`);

let newMultiplicationmarks = marks.reduce((marks, total) => marks * total, 1);
console.log(`Multipication = ${newMultiplicationmarks}`);