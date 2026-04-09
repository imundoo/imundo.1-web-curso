const botao = document.querySelector(".btao")
const botao2 = document.querySelector(".btao2")
const botao3 = document.querySelector(".btao3")
const botao4 = document.querySelector(".btao4")

const dinheirinho = document.querySelector("#dinheiro")

const quantia = document.querySelector("#quantidade")
const quantia2 = document.querySelector("#quantidade2")
const quantia3 = document.querySelector("#quantidade3")
const quantia4 = document.querySelector("quantidade4")


const bt = document.querySelector("#bt1")
const bt2 = document.querySelector(".bt2")

let quantos = 0
let quantos2 = 0
let quantos3 = 0
let quantos4 = 0
let valor = 20
let dinheiro = 2000
 let valor2 = 520
  let valor3 = 5
  let valor4 = 1000
  
  bt2.addEventListener("click", () => {
   window.location.reload();

  }
  )
  bt.addEventListener("click", () => {
    alert("enviou, nao temos banco de dados para guardar entao nao enviou nao")


  }
  )
botao.addEventListener("click",  ( )=> {

if (dinheiro >= valor){
    
    dinheiro = dinheiro - valor
 dinheirinho.textContent = `o seu dindim é: ${dinheiro}`
  quantos ++
 quantia.textContent = `Quantidade: ${quantos}`


}
else{
    alert("opa vc esta sem dinheiro venda algum primo, irmao, tia")
}




}

)

botao2.addEventListener("click",  ( )=> {

if (dinheiro >= valor2){
    
    dinheiro = dinheiro - valor2
 dinheirinho.textContent = `o seu dindim é: ${dinheiro}`
  
  quantos2 ++
 quantia2.textContent = `Quantidade: ${quantos2}`


}
else{
    alert("opa vc esta sem dinheiro venda algum primo, irmao, tia")
}

}
)

botao3.addEventListener("click",  ( )=> {

if (dinheiro >= valor3){
    
    dinheiro = dinheiro - valor3
 dinheirinho.textContent = `o seu dindim é: ${dinheiro}`
  
  quantos3 ++
 quantia3.textContent = `Quantidade: ${quantos3}`


}




else{
   alert("opa vc esta sem dinheiro venda algum primo, irmao, tia")
}


}

)

botao4.addEventListener("click",  ( )=> {

if (dinheiro <= 519){
    
    dinheiro = dinheiro + valor4
 dinheirinho.textContent = `o seu dindim é: ${dinheiro}`
  alert("voce é uma mostro mas parabens +1000")
quantos4 ++
 quantia4.textContent = `Membros vendidos: ${quantos4}`


}




else{
   alert("vc tem dinheiro ainda....")
}


}

)

