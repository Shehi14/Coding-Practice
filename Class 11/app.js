let box = document.getElementById("box1")
console.log(box.innerHTML);
console.log(box.innerText);


const dataCall= async ()=>{

  let response =await fetch('https://fakestoreapi.com/products');
  let myData= await response.json()
  console.log(myData);
  myData.forEach((e,i) => {
  console.log(e);

  box.innerHTML += `<div class='card'>
<img src=${e.image} class='pic' />
<h1>${e.category}</h1>
 <h2>${e.price}</h2>  <p>${e.id}</p>
 <button class='button'>Add to Cart</button>
  </div>
  `

  });

};
dataCall();
