// Initialize the count as 0
// Listen for clicks on the increment button
// Increment the count variable when the button is clicked
// Change the count-el in the HTML to reflect the now count

let countEl = document.getElementById("count-el")
console.log
let count = 0

function increment() {
  count ++;
  document.getElementById("count-el").textContent = count;
}
