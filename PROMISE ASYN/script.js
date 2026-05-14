// function checkorder() {
//     return new Promise((resolve,reject)=>{
// let oredrid=document.querySelector("#input").value
// if(oredrid=="order123"){
//     resolve ("successful order")
// }
// else{
//     reject("pending")
// }

//     })

//     }
//     let btn=document.getElementById("checkvalue").addEventListener("click",()=>{
//         //let result1=
//         checkorder().then((success)=>{
//             document.getElementById("result").innerHTML=success
            
//         }).catch((failure)=>{
//             document.getElementById("result").innerHTML=failure
//         })
//     })
function checkorder() {
    return new Promise((resolve, reject) => {
        let orderid = document.querySelector("#input").value;
        if (orderid == "order123") {
            resolve("successful order");
        } else {
            reject("pending");
        }
    });
}

let btn = document.getElementById("checkvalue").addEventListener("click", () => {
    checkorder()
        .then((success) => {
            document.getElementById("result").innerText = success;
        })
        .catch((failure) => {
            document.getElementById("result").innerText = failure;
        });
});
