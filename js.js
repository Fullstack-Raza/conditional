let prompt = require("prompt-sync")();
let naam = (prompt("Enter name "));
let age = Number(prompt("Enter Number "));

function findGreatest(age, naam) {
    if(age <= 18) console.log(`${age} ${naam}`);
    else console.log(naam)
    
}

findGreatest(age,naam)
