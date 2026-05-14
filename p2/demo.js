let btnn=document.getElementById("btn").addEventListener("click",function(){
    let inp=document.getElementById("inp").value 
    let resu=document.getElementById("result")
    let currentlab=1
    while(currentlab<=inp){
        resu.innerHTML +=   `<h1> lap ${currentlab}</h1>`
        currentlab++
    }

})