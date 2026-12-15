 // 1. Find the parts of the page
const addButtons = document.querySelectorAll(".add")
const orderList = document.querySelector("#order-list")
const totalText = document.querySelector("#total")
const clearButton = document.querySelector("#clear")
const form = document.querySelector("#order-form")
const message = document.querySelector("#message")
console.log(addButtons.length)

 // 2. Variables that remember the order
 let total = 0
 let itemCount = 0

 // 3. When any Add button is clicked, add that item to the order
 addButtons.forEach(function (button) {

  button.addEventListener("click", function () {

 

    // a. read the name and the price from this button's data attributes

    //    (the price arrives as text: turn it into a number)
 const name = button.dataset.name
 const price =Number(button.dataset.price)
    // b. if this is the first item, empty the list
if (itemCount === 0){
    orderList.textContent=" ";
}
    // c. make a new list item, put the name and price in it,
const listItem = document.createElement("li")
listItem.textContent = name + " ¥" + price.toFixed(2) 
    //    and add it to the end of the list
orderList.appendChild(listItem)
    // d. add the price to total, add 1 to itemCount,
total = total + price
itemCount = itemCount + 1
    //    and show the new total on the page
    totalText.textContent = total.toFixed(2)

 

  });

});

// 4. Clear the order and start again
function clearOrder() {

  total = 0;

  itemCount = 0;

  totalText.textContent = "0.00";

  orderList.textContent = "";

  const empty = document.createElement("li");

  empty.className = "empty";

  empty.textContent = "Nothing added yet.";

  orderList.appendChild(empty);

}
clearButton.addEventListener("click", clearOrder);
// 5. When the form is submitted, check it and show a confirmation

form.addEventListener("submit", function (event) {
event.preventDefault(); // stop the browser reloading the page
 // a. read the name (trimmed) and the pick-up time
const name = document.querySelector("#name").value.trim();
const pickup = document.querySelector("#pickup").value;

// b. no items yet?
  if (itemCount === 0) {
    showMessage("Please add at least one item first.", "error");
    return;
  }
 
  // c. name or time empty?  (same pattern as b)
if (name === ""  ||pickup === "") {
    showMessage("Please enter your name and choose a time.","error")
    return
  }

  // d. name too long?  (same pattern as b)

if (name.length > 30) {
    showMessage("Please use a name of 30 characters or fewer.","error")
    return
  }

  // e. all good
const orderNumber = Math.floor(Math.random() * 900) + 100;
showMessage("Thanks " + name + "! Order #" + orderNumber +" will be ready at " + pickup + ".", "success");

clearOrder();
form.reset();
})


// 6. Show a message

function showMessage(text, type) {

  message.textContent = text;

  message.className = "message " + type
  message.hidden = false;

}