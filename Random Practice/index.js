
function div(a,b){
return 8 * b
}

console.log(div(2,6))

let fucnReturn = div(10,15)
alert(fucnReturn)

for (let i= 3; i<7 ;i++){
    console.log(i);
}
// console.log(i);

function sub (a){
 return a
}

    
let add = a => a
console.log(add(10)); 



let nums = [10,12 ,16 ,32,88,55] 
for(var i = 0; i < nums.length;i++){

   if(nums[i] %2 == 0){
    console.log(`this number is even ${nums[i]}`);
   }else{
    console.log(`this number is odd ${nums[i]}`);
   }

}



let fruits =[1,'hira',true,'purple']
fruits.splice(2,1,false)
console.log(fruits); //

fruits.splice(1,2, 'watermelon')
console.log(fruits);



// / slice


 let animals = ["monkey","cow","goat","elephant"] 
 animals[1] = "cat"
let copy=  animals.slice(0,4)
console.log(copy);   // ["monkey","cat","goat","elephant"] 
console.log(animals);


copy[2] = "dog"
console.log(copy);  
console.log(animals);


//stuData.foreach((value.index)={ console.log(value.name);})

const array = [1, 2, 3, 7, 5];

// // Checks whether an element is even
const even = (ement) => ement % 2 === 0;
console.log(array.some(even));

setTimeout(() => {
    console.log("test kesa howa?");
}, 5000);