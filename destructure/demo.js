//destructure
//arrray


let arr=[1,2,3,4,5[65,76 ]]
console.log(arr[2]);4//normal

let [onnu,rendu,moonu]=arr
console.log(onnu);
console.log(rendu);
console.log(moonu);

//pbject
let obj={name:"nithee",
          age :23,
          city:"pollachi",
          country:{
            name:"india",
            isd_code:+91
          }

         }
console.log(obj.country);
let {name,city,country:{name:country_name}}=obj
console.log(name);
console.log(country_name)


