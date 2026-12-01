console.log ("Hello World!");

const drpdn = document.querySelector("#drpdn");
const open = document.querySelector("#opp");
const clear = document.querySelector("#clb");
const cards = document.querySelector("#cards");
const mine = document.querySelector("#mine");
const wrapper = document.querySelector("#wrapper");
const msg = document.querySelector("#msg")

const pokemon = [
    {
        name: "Piplup",
        type: "water",
        rarity: "common",
        msg: "It's Piplup!",
        cost: 5
    },
    {
        name: "Ho-oh",
        type: "fire",
        rarity: "legendary",
        msg: "LEGENDARY! It's Ho-Oh!",
        cost: 80
    },
    {
        name: "Oshawott",
        type: "water",
        rarity: "common",
        msg: "It's Oshawott!",
        cost: 5
    },
]

function clearBinder(){
    mine.innerHTML = "";
};

function loadAll(){

    cards.innerHTML = "";

    pokemon.forEach(itm => {
        const ele = document.createElement("div");
        const nameEle = document.createElement("h2");
        const typeEle = document.createElement("p");
        const rarityEle = document.createElement("h3");
        const costEle = document.createElement("p");
        nameEle.innerHTML = itm.name;
        typeEle.innerHTML = itm.type;
        rarityEle.innerHTML = itm.rarity;
        costEle.innerHTML = itm.cost;

        ele.appendChild(nameEle);
        ele.appendChild(typeEle);
        ele.appendChild(rarityEle);
        ele.appendChild(costEle);
        cards.appendChild(ele);
        // ele.style.backgroundColor = "red" <-- use instead for individual types
    })
}

loadAll();

function loadMine(){
    mine.innerHTML ="";
    
    pokemon.forEach(itm => {
        const ele = document.createElement("div");
        const nameEle = document.createElement("h2");
        const typeEle = document.createElement("p");
        const rarityEle = document.createElement("h3");
        const costEle = document.createElement("p");
        nameEle.innerHTML = itm.name;
        typeEle.innerHTML = itm.type;
        rarityEle.innerHTML = itm.rarity;
        costEle.innerHTML = itm.cost;

        ele.appendChild(nameEle);
        ele.appendChild(typeEle);
        ele.appendChild(rarityEle);
        ele.appendChild(costEle);
        mine.appendChild(ele);
        // ele.style.backgroundColor = "red" <-- use instead for individual types
    })
};

loadMine();

function random(){
    let i = Math.floor(Math.random() * pokemon.length);
    let result = pokemon[i];
    msg.innerHTML = JSON.stringify(result.msg);
    console.log(result)
    
}

opp.addEventListener("click", ()=>{ // <-- Needs to be random
    // msg.innerHTML = (message.Piplup.msg);
    // loadMine();
    random();

});

drpdn.addEventListener("click", ()=>{
    if (drpdn.value = "all"){

    }

    if (drpdn.value = "water"){
    }

    if (drpdn.value = "fire"){
    }
});

clb.addEventListener("click", ()=>{
    clearBinder()
})