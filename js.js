let prompt = require("prompt-sync")();
// let age = Number(prompt("Enter Your age in Number "));
// let naam = (prompt("Enter your Name "));

// function findGreatest(age, naam) {
//     if(isNaN(age)){
//         console.log(`${naam} age number me do `);
//     }else if(age<18) console.log(`${naam} you are invalid for vote`)
//         else{
//             console.log(`${naam} you are valid for vote`);

//         }
// }

// findGreatest(age,naam)

// const btn = document.querySelector("#btn");
// const h2 = document.querySelector("h2");
// const h3 = document.querySelector("h3");
// const inp = document.querySelector("input");

// btn.addEventListener("click", function () {
//   let useramount = Number(inp.value);
//   let dis = 0;
//    if (useramount >= 0 && useramount <= 5000) dis = 0;
//   else if (useramount >= 5001 && useramount <= 7000) {
//     dis = 5;
//   } else if (useramount >= 7001 && useramount <= 9000) dis = 10;
//   else if (useramount >= 9000) dis = 20;

//   h2.textContent = `Your Discount is ${dis}%  `;
//   h3.textContent =
//     Math.trunc(useramount - (useramount / 100) * dis) + " apko pay krny hen";
//   h2.style.display = "block";
//   h3.style.display = "block";
// });

let i = prompt("kitny clm chaea ? ");
let n = prompt("kitny Row chaea ? ");
console.log(i);
console.log(n);
for(let t = 0; t<i;t++){
  for(let z = 0; z<n;z++){
    process.stdout.write("* ")
  }
  console.log();
}

// process.stdout.write("Hello ")
