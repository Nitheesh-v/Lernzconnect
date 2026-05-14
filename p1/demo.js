

var btm1=document.getElementById("btn")
btm1.addEventListener("click",function(){
    var namee1=document.getElementById("name1").value
    var namee2=document.getElementById("name2").value
    var resultt= document.getElementById("result")


    if(namee1 === ''| namee2  === ''){
        resultt.textContent="check input"

    }
    else{

        resultt.textContent=`${namee1} ${namee2}`
    }
})