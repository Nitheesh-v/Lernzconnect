 async function checkorder() {
    
        let orderid = document.querySelector("#input").value;
        if (orderid == "order123") {
            return "successful order";
        } else {
           throw "pending";
        }
    
}
let btn = document.getElementById("checkvalue").addEventListener("click",async ()=>{
    try{
        let success=await checkorder()
        document.getElementById("result").innerHTML=success

    }catch(error){
        document.getElementById("result").innerHTML=error

    }
})