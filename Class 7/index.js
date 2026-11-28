
// Methods: pop, push, shift, unshift

//pop --> delete last element from an array

let arr=[12, 'hira', true, "purple"]
console.log(arr[2]);
console.log(arr);
arr.pop()
arr.pop()
console.log(arr);

// push --> add element in the end of an array

let item=['cup', 'bowl', 'bed', 'table']
console.log(item);
item.push('oven', 'bookshelf')
console.log(item);

//shift --> remove element from starting of an array
let fruits=['strawberry', 'cherry', 'banana', 'grapes']
console.log(fruits);
fruits.shift()
console.log(fruits);

//unshift --> add element in the starting of an array

let game=['cricket', 'football', 'valley ball']
console.log(game);
game.unshift('hockey', 'basketball')
console.log(game);

//splice method
// Removes elementt from an array, and if necessary add new elements also

let apps=['js', 'css', 'python']
console.log(apps); // ['js', 'css', 'python']
apps.splice(1, 1, 'html') //(index no. of element to remove, number of element to remove, name of element to add)
console.log(apps); // ['js', 'html', 'python']

let ocean=['pacific', 'indian']
console.log(ocean);
ocean.splice(0, 1, 'atlantic')
console.log(ocean);

// Data types

// 2 types
// primitive built in jo chezen thin (primitve) -- number ,string , boolean undfined , null , bigint

// non-primitive (mutable->changeable) construct jo chezen ki  array,                   

let customer1= "Hira"

let newCustomer= customer1

customer1= "anum"
console.log(customer1);
console.log(newCustomer);

//Slice

let animals=['elephant', 'rabbit', 'cat', 'cow', 'goat']
animals[3]="camel"
console.log(animals);

let copy=animals.slice(0,5)
console.log(copy);

copy[2]='horse'
console.log(copy);

//New topic intro
//Object --> a object in javascript is a variable that can store multiple values in key-value pairs

let myObj = {

}      