const numbers=[1,4,9,16,25];
const roots=numbers.map((num)=> Math.sqrt(num));
console.log(roots);

const num=[6,7, 3, 5];
const multi=num.map((e,i) => e);
console.log(multi);

const array=[2, 42, 20, 26, 18, 6];
let check=array.every((ele, index) => ele%2 == 0);
console.log(check);

const arr=[40, 70, 60, 50, 78];
let pass=arr.some((ele, ind) => ele<40);
console.log(pass);

const arrnum=[1,4,3,5,6,7];
const even= (ement) => ement%2 === 0;
console.log(arrnum.some(even)); //output is true


//sync, async

console.log("Sana")
setTimeout(()=>{
    console.log("Hey,");
}, 2000) //ns

setTimeout(()=>{
    console.log("Whats up?");
}, 3000)

setTimeout(()=>{
    console.log("You seem to be happy today.");
}, 4000)

setTimeout(()=>{
    console.log('How is you day going?');
}, 5000)

setTimeout(()=>{
    console.log('Are you ready for picnic?');
}, 6000)

// setInterval(()=>{
//     var num= 0

//     for(num; num<5; num++){
//         console.log(num);
//     }

// },1000)

//PROMISE
//pending
//fulfill
//rejected

