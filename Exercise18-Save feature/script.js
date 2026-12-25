const saveEl = document.getElementById("save-el")
const countEl = document.getElementById("count-el")
let count = 0
const saves = []

function increment() {
  count += 1
  countEl.textContent = count
}

function save() {
  saves.push(count)
  saveEl.textContent = "Previous entries: " + saves.join(" - ")
  count = 0
  countEl.textContent = count
}
