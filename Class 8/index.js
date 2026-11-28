// Revision of some topics before starting object

let fruits=['apple', 'banana', 'orange', 'grapes', 'cheeko']
console.log(fruits);

fruits.splice(2, 3, 'strawberry', 'pineapple', 'pomegranet')
console.log(fruits); 

let newFruitslist= fruits.slice(0,4)


function add(a,b){
    console.log(a*b);
}
add(24,8)

// unknown ==> fat arrow function

// SYNTAX
// ()=>{
//     alert(hello)
// }

// let greet=()=>{
//     alert("Hello User!")
// }

// greet()

// Normal Function

// function welcome(){
//     console.log("Welcome back to our app!")
// }

// let greetWithName=(a)=>{
//     alert(`hello user ${a}`)
// }

// greetWithName('shehi')

// OBJECT:

//SYNTAX

let car={
    //key: value
    style: "premium",
    color : 'red',
    doors : 2,
    isActive: true
}

console.log(car);
console.log(car.style);
console.log(car.isActive);
console.log(car.color);

let student1={
    name: "Shehi",
    class: 11,
    section:'abc',
    rollNo: 25,
    contact: "038465738",
    isActive: true,
    subjects:["english", "urdu", "islamiat", "geography", "history"]
}

console.log(student1);

console.log(typeof student1); //object
console.log(typeof student1.class); //number
console.log(typeof student1.name); //string
console.log(typeof student1.rollNo); //number
console.log(typeof student1.isActive); //boolean
console.log(typeof student1.subjects); //object

// updation of object "student1"
student1.contact="0847567833"
console.log(student1);
console.log(typeof student1.contact)

//2 methods to convert string into number
parseFloat, parseFloat

student1.contact=parseInt(student1.contact)
console.log(typeof student1.contact);


console.log(parseInt("abc")); //NaN --> not a number
console.log(parseInt('38948'));

let student2={
    name: "Ali",
    class: 10,
    section:'abc',
    rollNo: 14,
    contact: "038474932",
    isActive: true,
    subjects:["english", "biology" ,"math", "pst", "physics", "history"]
}

let student3={
    name: "Sana",
    class: 9,
    section:'abc',
    rollNo: 29,
    contact: "024786562",
    isActive: false,
    subjects:["english", "urdu", "islamiat", "geography", "history"]
}

// Object in array is called -> ARRAY OF OBEJCT

let stuData=[student1, student2, student3]
console.log(stuData);
console.log(stuData[0].name, stuData[1].name, stuData[2].name);

for(var i=0; i<stuData.length; i++){
    console.log(stuData[i].name);
}

//Es6 --> Ecma script
// Advanced method of JavaScript

stuData.forEach((value, index)=>{
    console.log(value.name)}
)  //if we make a function inside another function it becomes call back function

console.log(student1.subjects[2]);