let fruits=["apple","banana","orange","grapes"]
//fruits.forEach(function(item){
  //  document.getElementById("result").innerHTML+=`<h1>${item}</h1>`
//})
  let filfruits=fruits.filter((items)=>{
      return fruits.includes("a")
      
})
 filfruits=fruits.forEach((items)=>{
    document.getElementById("result").innerHTML+=`<h1>${items}</h1>`
})
