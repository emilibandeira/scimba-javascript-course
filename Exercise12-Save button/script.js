let countEl = document.getElementById("count-el") // criar variavel que armazena o valor da função ao inves de fazer ela buscar o no html a cada clique
let count = 0

function increment() {
  count ++
  countEl.textContent = count
}

// 1. Create a function save(), which logs out the count when it's called

function save() {
  console.log(count)
}