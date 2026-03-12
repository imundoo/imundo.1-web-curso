// console.log("olá mundo")

// criando variaveis
const nome = "bernardo"
//let idade = 24

console.log(nome)
 //console.log("meu nome é " + nome + " e minha idade é " + idade + " anos... ")
 console.log(`Meu nome é ${nome} e eu tenho ${idade} anos.`)


// PRIMEIRa parte define valro de i segunda fala q ele so pode ser maior ou = a zero e no final -- para subtrair 1
// //for(let i = 5; i >= 0; i--)
// {
// //console.log(i)

// }

let frutas = ["manga","kiwi","betonera","arvore","pera","abacate"]


// for(let i = 0; i<frutas.length; i++){
//     console.log(frutas[i])
// }


function botafogonessamerda(){
 const titulo =  document.getElementById("titulo")
 
 titulo.innerText = "Lista de frutas"
 titulo.style.color = "blue";   
const corpo =  document.getElementById("corpo")
 let frutas = ["manga","kiwi","betonera","arvore","pera","abacate"]
 let container =  document.getElementById("lista")
 container.innerHTML = ""

    corpo.style.backgroundColor = "white";
 for(let i = 0; i<frutas.length; i++){
    container.innerHTML += `<p>Item ${i+1}: ${frutas[i]} </p>`
 }



 
}

// modo escuro nao consegui fazer as frutas aparecerem aqui ):
 function escuro(){

     titulo.innerText = "modo escuro"
      titulo.style.color = "white";  
    const corpo =  document.getElementById("corpo")
    corpo.style.backgroundColor = "black";
  let  frutas  = ["manga","kiwi","betonera","arvore","pera","abacate"]
  let container =  document.getElementById("lista")
   container.innerHTML = ""
 frutas.style.color = "white";
    for(let i = 0; i<frutas.length; i++){
    container.innerHTML += `<p>Item ${i+1}: ${frutas[i]} </p>`
 }

 }
// calcula os dias
 
function diasvivos(){
    let resp = document.getElementById("idade")
    let idade = Number(resp.value)

    if (idade > 0){
        let dias = idade * 365


        let displayvalor = document.getElementById("valor")
        let resultado = document.getElementById("resultado")

        displayvalor.innerText = dias
        resultado.innerText = `voce viveu aproximadamente ${dias} dias.`
    }
    else{
        alert("insira uma idade de verdade fela da puta")
    }

}
 





