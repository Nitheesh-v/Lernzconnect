
// let addbutton=document.getElementById("addbtn")
// let result1=document.getElementById("result")
// let task=[]
// addbutton.addEventListener("click",()=>{
//     let inputbox=document.getElementById("input").value
//     result1.innerHTML=''
   
//       task.push(inputbox)
//       task.forEach((item,index)=>{

//         result1.innerHTML+=`<div>
//                             <h1>${item}</h1>
//                             <button onclick="deteletask(${index})">delete</button>
//                             </div>`
//     })
// })
// function deteletask(indexxx) {

//     task.splice(indexxx,1)
//     result1.innerHTML=''
//     task.forEach((item,index)=>{

//         result1.innerHTML+=`<div>
//                             <h1>${item}</h1>
//                             <button onclick="deteletask(${index})">delete</button>
//                             </div>`
//     })
    
// }                               explain indexxx and for each in delete task function    and why foreach again in deletetask function
let addbutton=document.getElementById("addbtn")
let result1=document.getElementById("result")

let task=JSON.parse( localStorage.getItem("tasks")) || []

function rendertask(array){
    result1.innerHTML=''

    array.forEach((item)=>{
        let divelement=document.createElement("div")
        divelement.innerHTML+=`
    <h1> <input type="checkbox"  ${item.iscompleted ?"checked" : ""}>${item.name} ${item.iscompleted ? "completed":""}</h1>
    <button >delete</button> `
    divelement.querySelector("input").addEventListener("change",()=>{
        tooglecomplete(item.id)
    })
    divelement.querySelector("button").addEventListener("click",()=>{
        deteletask(item.id)
})
result1.appendChild(divelement)
    })
}
rendertask(task)
addbutton.addEventListener("click",()=>{
    let inputbox=document.getElementById("input").value
    
   let obj={ id:Date.now(), name:inputbox,iscompleted:false}

      task.push(obj)
      localStorage.setItem("tasks",JSON.stringify(task))
      rendertask(task)
        
    
})
function deteletask(taskid) {

    task=task.filter((item)=>{
        console.log(item.id);
        return item.id !=taskid
    })
    localStorage.setItem("tasks",JSON.stringify(task))
    rendertask(task)
    
}

//search
let searchbox=document.getElementById("searchbox")
searchbox.addEventListener("keyup",()=>{
    let searchelement=searchbox.value
    let searchedtask=task.filter((item)=>{
        return item.name.includes(searchelement)
    })
    rendertask(searchedtask)

    })
    //checkbox
function tooglecomplete(taskid){
task=task.map((item)=>{
    if (item.id==taskid){
        item.iscompleted=!item.iscompleted
        return item


    }
    else{
        return item
    }
  
})
localStorage.setItem("tasks",JSON.stringify(task))

rendertask(task)
}