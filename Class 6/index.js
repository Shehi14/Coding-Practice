// Function is a BLOCK OF CODE
// Function declare:

function sub() //parameter
{console.log (`GOOD Morning Hira`)} 

sub() //Argument
sub()

// Parameter: A parameter is a named variable listed inside the parantheses of a function's definition.
// Argument: An argument is the actual value you pass into the function when you call.

function greet(UserName){console.log(`Welcome back, ${UserName}!`)}
greet('Kanwal')

function div(x,y){
    console.log(x/y);
}
div(2,2)
div(3,5)

// The return statement in JavaScript stops the execution of a function and specifies a value to be passed back to the function caller. If a function does not include an explicit return statement, or if the keyword is used without a value, it implicitly returns undefined

function multi(a,b){ return 5*b}
console.log(multi(6,5)); //25


function xyz(a,b){return a}
console.log(xyz(6,2));


function mult(a,b){
    console.log(a*b);
}
mult(24,2)
mult(32,5)

let fucnReturn = div(10,2);
alert(fucnReturn);


// var, let, const

// var -> global scope (a variable output can be displayed BOTH inside and outside the function or block of code whether a variable is initialized inside or outside the code)

if (5>3) {
    console.log("Hi");
    var a=10
} else {
    console.log("Byee");
    // console.log(b) //undefine
}

console.log(a)


var b=2
console.log(b)

if (5<3) {
    console.log("Hi");
} else {
    console.log("Byee");
    console.log(b)
}


for(var i=3; i<30;i++)
{console.log(i);} //3-29

console.log(i); //30

// let, const are block scope.
// let, const value cannot be displayed outside the code

if (6>3) {
    console.log('hi')
    let d=5
    console.log(d)
} else {
    console.log('hello')
}

// console.log(d) //d is not defined (is not defined: means variable is declared)
// undefined: means value is not assigned to a declared variable
 


if(6<8){
console.log('hi');
const a = 10
console.log(a)
}else{
console.log('hello');
}

// for (const i= 3; i<7 ;i++){
//   console.log(i);  //3 TypeError: Assignment to constant variable.
// }
// console.log(i); var is displaying for 'i', not const; const is block code




// var, let const -> functional scope 

function greet(){
    const hello='hi user'
}

// console.log(hello) //is not defined

// Fat Arrow Function: Introduced in ES6, a fat arrow function (or simply arrow function) is a compact alternative to a traditional JavaScript function expression.
// SYNTAX:
let any = () => {  }

function hi(a){return a} //ES5
let letter = a=>a            //ES6

console.log(letter(10))


let fruits=['apple', 'mango', 'orange', 'pineapple', 'pomegranet']
console.log(fruits);
console.log(fruits[3]);
fruits[3] = 'grapes' //updation
console.log(fruits);

let nums=[28,17,65,97,83,54,66,99];

for (var i=0; i<nums.length; i++){
    if (nums[i] %2 == 0) {
        console.log(`This number is even ${nums[i]}`);
    } else {
         console.log(`This number is odd ${nums[i]}`);
    }
}

let aNum=[10]
console.log(aNum.length); //1

let bNum=[]
console.log(bNum.length); //0
bNum[0]=10
console.log(bNum);

bNum[1]='sana'
console.log(bNum);
console.log(bNum.length);

//Error Handling 
//try, catch

let cNum=[5]
console.log(cNum);

cNum[1]='asia'

try {
    console.log(cn)
} catch (a) {
    console.log(a)
}

console.log(cNum);


