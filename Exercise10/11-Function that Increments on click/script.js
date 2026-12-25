// Initialize the count as 0.
// Update the displayed count whenever the increment button is clicked.

const countEl = document.getElementById("count-el")
let count = 0

function increment() {
  count += 1
  countEl.textContent = count
}
