let myPromise = new Promise((resolve, reject) =>{
    let success=true  //true or false

    if (success) {
        resolve("Operation successful!");
    } else {
        reject("Operation failed!");
    }
});

console.log(myPromise);


let myyPromise = new Promise((resolve, reject) =>{
    let success=false  //true or false

    if (success) {
        resolve("Pizza is ready!");
    } else {
         reject("Out of stock!");
    }
});

myyPromise.then((result)=>{
console.log(result)
});

myyPromise.catch((error)=>{
    console.log(error)
});

myyPromise.finally(()=>{
    console.log("Process completed")
});




const jsonString= '{"name":"shehi","age":16}';
const obj= JSON.parse(jsonString)
console.log(obj.name)

name