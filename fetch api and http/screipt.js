let postelement=document.querySelector("#result")
fetch('https://jsonplaceholder.typicode.com/posts').then((Response)=>{
    return Response.json()
}).then((data)=>{
    console.log(data);
   data.forEach((item)=> {
    postelement.innerHTML+=`<div>
                                 <h1> ${item.id} - ${item.body}
                        </h1>
                                 <p>${item.title}</p>
                             </div>
    `
    
   });
})