//character setup

const characterName = 'emelie';
let health = 100;
const hasTorch = false;
console.log(characterName, health, hasTorch )

//2.The first choice 
const choice = 'enter'


// 3.the first if/else block

if(choice === 'enter'){
    console.log(characterName + ` enters the dark cave...`)

    if(hasTorch === true){
        console.log(`the part is lit by the torch`);
    }else{
        console.log(`the part is dark....you lose health`)
        health = health - 90;
        console.log(health);
    }
     console.log(health)
}
else{
    console.log(characterName +`  decides to wait outside`)
}

//4. The second choice and block
 const action = 'fight'; //try 'flee' later
console.log('A Goblin appears');

if (action === 'fight' && health > 20){
    console.log('you fight the goblin and  win!');
}else if(action === 'fight' && health <= 20){
    console.log('you are too weak to fight. The goblin defeats you');
    health = 0;
}else {
    console.log(`you wisely flee back to the cave entrance`);

}

console.log(`End of adventure. Final health:  `  + health);





 