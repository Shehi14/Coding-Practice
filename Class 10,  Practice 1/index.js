console.log("hello world")

let student1={
    name:"ali",
    rollNo: 5,
    class: 12
}

// Two common methods to access object properties(identifier)

//1. Dot notation method:
console.log(student1.name);
console.log(student1.class);

//2. Bracket notation:
console.log(student1["name"]);
console.log(student1["rollNo"]);

// "Go inside the object named obj and retrieve the value of its rollNo property."
// It doesn't change anything. It simply accesses the value.


//DOM = Document Object Model

// - Document: Your HTML webpage.
// - Object: JavaScript represents HTML elements as objects.
// - Model: A structured representation of the webpage.

// DOM allows JavaScript to access, change, add, and remove HTML elements.

console.log(document);
//document is a built-in object provided by the browser.
// It represents the currently loaded HTML document.
// You don't need to create it yourself.
// JavaScript can use this object to access your webpage.

// let document={
//     getElementById: 'WERT',
//     addEventListener: ADD
// }



// SETTING when disable function should work and when not
let btn= document.getElementById('myButton');
// btn.innerText="Welcome Back";
let newbtn=document.getElementById('newBtn');
let num=document.getElementById('myNum');

let myNum=0

const myFunct=()=>{

    num.innerText= myNum;
    myNum++;

    newbtn.disabled=false
};

btn.addEventListener('dblclick', myFunct);


newbtn.addEventListener('click',()=>{
num.innerText = myNum

if (myNum==0) {
    
myNum=0;
newbtn.disabled=true;

} else {
    myNum--
}
});

// newbtn.addEventListener('click', () => {

//     if (myNum > 0) {
//         myNum--;
//     }

//     num.innerText = myNum;

//     newbtn.disabled = myNum === 0;

// });





// API --> Application Programming Interface
// An API allows two different software applications to communicate and exchange information.

// Example: https://fakestoreapi.com/products
// An endpoint is a specific URL or API route through which you access a particular resource or functionality.

// Request Methods (Verbs): Common actions include
// GET (retrieve data),
// POST (submit new data),
// PUT / PATCH (update data),
// DELETE (remove data).