                                                     // find method


// let emails=["a@gmail.com","b@gmail.com","c@gmail.com"]
// let btn1=document.getElementById("btn").addEventListener("click",()=>{
// let inpt=document.getElementById("inp").value
// debugger
//      let email=emails.find((item)=>{
//         return  inpt===item
//      })
//      if(email===undefined){
//         document.getElementById("result").innerHTML="email not found"
//      }
//      else{
//         document.getElementById("result").innerHTML="email  found"
//      }
// })





                                                            // map
let num=[1,2,3,4]
let processednumber=num.map((items)=>{
    //return items*2
    document.getElementById("res").innerHTML+=`<h1>${item*2}</h1>`

})
console.log(processednumber)