// 1. Grab the save-el paragrah and store it in a variable called saveEl
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0
let saves = []

function increment() {
  count += 1
  countEl.innerText = count
}

// // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
// // 3. Render the variable in the saveEl using innerText
// // NB: Make sure to not delete the existing content of the paragraph

function save() {
  let saves.push(count + " - ")
  saveEl.innerText = saves.join(" ")
  count = 0
  countEl.innerText = count
}

