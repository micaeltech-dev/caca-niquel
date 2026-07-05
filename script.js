let moedas = 100;
let aposta = 10;
let simbolos = ["🍒","💎","7️⃣","⭐","🍀"];
let giro1;
let giro2;
let giro3;

window.girar = function () {
    if (moedas < aposta) {
        document.getElementById("resultado").textContent = "Cabou a grana...😭😭";
        console.log("Saldo Insuficiente!");
        return;
    }
    moedas -= aposta;

    let aleatorio1 = Math.floor(Math.random() * simbolos.length);
    let aleatorio2 = Math.floor(Math.random() * simbolos.length);
    let aleatorio3 = Math.floor(Math.random() * simbolos.length);

    giro1 = simbolos[aleatorio1];
    giro2 = simbolos[aleatorio2];
    giro3 = simbolos[aleatorio3];

    document.getElementById("rolo1").textContent = giro1;
    document.getElementById("rolo2").textContent = giro2;
    document.getElementById("rolo3").textContent = giro3;
    console.log(giro1 + " " + giro2 + " " + giro3);

    if (giro1 === giro2 && giro2 === giro3) {
        document.getElementById("resultado").textContent = "JACKPOT!!! 🤑🤑🤑";
        console.log("JACKPOT!!! 🤑🤑🤑");
        moedas += 200;
        
        let tela = document.getElementById("tela");
        tela.classList.add("flash");
        setTimeout(() => {
            tela.classList.remove("flash");
        }, 300);
    } 
    else 
        if (giro1 === giro2 || giro1 === giro3 || giro2 === giro3) {
        document.getElementById("resultado").textContent = "Você ganhou! 🎉"
        console.log("Você ganhou! 🎉");
        moedas += 20;
    }
    else{
       document.getElementById("resultado").textContent = "­­"
    }
    document.getElementById("moedas").textContent = moedas;
}
