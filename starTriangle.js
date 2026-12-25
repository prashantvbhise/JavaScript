/* 5. Star triangle (nested loops)
Print this pattern using one loop inside another:
*
**
***
****
***** 
*/

const totalRows = 5;

for (let row = 1; row <= totalRows; row++) {
  let line = "";
  //line += "";
  //console.log(line);
  for (let count = 1; count <= row; count++) {
    //line += row;
    line += "*";
  }
  console.log(line);
}
