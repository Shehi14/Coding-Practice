// Arthematic Operators (+,  - , / , * , %)

let num1= 7
let num2= 5

let divi= num1/num2
let multi= num1*num2
let add= num1+num2
let sub= num1-num2
let mod= num1 % num2

console.log(divi);
console.log(multi);
console.log(add);
console.log(sub);
console.log(mod);

// Comparision Operators

// Greater than sign >
console.log(9>5);  
console.log(55>48);

// Less than sign <
console.log(77<88);
console.log(24<48);

// ____________>= greater than or equal to
console.log(55>=88);
console.log(55>=55);

// ____________< less than or equal to
console.log(35<=66);
console.log(48<=48);

// _____________ == (double equality)
console.log(5==5);
console.log(10=='10');   /* true */

// _____________=== (Strict Equality)
console.log(7===7);
console.log("rose"==='rose');
// console.log("Cat"===Cat); /*  Data type should be string for text */
console.log("Food"==="food");  /* JS is case sensitive, ie both sides of equality should have first letter camel case or lower case */
console.log("7"===7); /* Data type matters in strict equality */

// // Logic Operators
// //  && -> and operator (both conditions allowed)
// // || -> or operator (one condition allowed)

console.log(5==5 && "rose"=="rose");
console.log(7==="7" || 82<83);

// Condition
// Syntax

// ________ if statement

// if(56>55)
//     { console.log("true statement"); }

//     if ("sara24@gmail.com"=="sara24@gmail.com") {console.log("You are logged in");
    
// } else {console.log("Wrong email, re-enter the email");
    
// }

let userInp= +prompt("Enter your number");
console.log(userInp);

// increment 

let number=2
number++
console.log(number);

let count=5
count++
console.log(count);

// loop
for(var i=5; i<=50; i++)
    {console.log(i);}



