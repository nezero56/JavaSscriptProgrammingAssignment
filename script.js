// ============================================================
// Task 1 – Contact Form Validation
// Checks: name not empty, email contains @, message >= 10 chars
// ============================================================
function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const result = document.getElementById("formResult");

  if (name === "") {
    result.textContent = "Error: Name cannot be empty.";
  } else if (!email.includes("@")) {
    result.textContent = "Error: Email must contain @.";
  } else if (message.length < 10) {
    result.textContent = "Error: Message must be at least 10 characters.";
  } else {
    result.textContent = "Success! Your message has been submitted.";
  }
}


// ============================================================
// Task 2 – Dynamic Product List
// An array of 5 coffee items displayed using a for loop
// ============================================================
function displayProducts() {
  const products = ["Espresso", "Latte", "Cappuccino", "Americano", "Mocha"];
  const list = document.getElementById("productList");
  list.innerHTML = "";

  for (let i = 0; i < products.length; i++) {
    const li = document.createElement("li");
    li.textContent = products[i];
    list.appendChild(li);
  }
}


// ============================================================
// Task 3 – Price Calculator
// Applies 10% discount if quantity > 5, otherwise normal price
// ============================================================
function calculateTotal(price, quantity) {
  if (quantity > 5) {
    return price * quantity * 0.9; // 10% discount
  } else {
    return price * quantity;
  }
}

function showTotal() {
  const price = parseFloat(document.getElementById("price").value);
  const quantity = parseInt(document.getElementById("quantity").value);
  const total = calculateTotal(price, quantity);
  const msg = quantity > 5
    ? `Total: $${total.toFixed(2)} (10% discount applied)`
    : `Total: $${total.toFixed(2)}`;
  document.getElementById("totalResult").textContent = msg;
}


// ============================================================
// Task 4 – Theme Toggle
// Uses a boolean isDark to track state and swap colors
// ============================================================
let isDark = false;

function toggleTheme() {
  if (isDark) {
    // Switch to light theme
    document.body.style.backgroundColor = "#ffffff";
    document.body.style.color = "#000000";
    isDark = false;
  } else {
    // Switch to dark theme
    document.body.style.backgroundColor = "#1e1e1e";
    document.body.style.color = "#ffffff";
    isDark = true;
  }
}


// ============================================================
// Task 5 – Simple Quiz
// Checks selected radio button and compares to correct answer
// ============================================================
function checkAnswer() {
  const options = document.getElementsByName("quiz");
  let selected = "";

  for (let i = 0; i < options.length; i++) {
    if (options[i].checked) {
      selected = options[i].value;
    }
  }

  if (selected === "Paris") {
    document.getElementById("quizResult").textContent = "Correct answer!";
  } else if (selected === "") {
    document.getElementById("quizResult").textContent = "Please select an answer.";
  } else {
    document.getElementById("quizResult").textContent = "Wrong answer, try again.";
  }
}


// ============================================================
// Task 6 – Loop Display
// Loops 1 to 10, labels each number as Even or Odd
// ============================================================
function displayNumbers() {
  const list = document.getElementById("numberList");
  list.innerHTML = "";

  for (let i = 1; i <= 10; i++) {
    const li = document.createElement("li");

    if (i % 2 === 0) {
      li.textContent = `${i} – Even`;
    } else {
      li.textContent = `${i} – Odd`;
    }

    list.appendChild(li);
  }
}


// ============================================================
// Task 7 – User Greeting
// Returns greeting based on hour range using if/else if/else
// ============================================================
function greetUser(hour) {
  if (hour >= 0 && hour <= 11) {
    return "Good Morning!";
  } else if (hour >= 12 && hour <= 17) {
    return "Good Afternoon!";
  } else {
    return "Good Evening!";
  }
}

function showGreeting() {
  const hour = parseInt(document.getElementById("hour").value);
  document.getElementById("greetResult").textContent = greetUser(hour);
}


// ============================================================
// Task 8 – Filter Items
// Loops through products array and keeps items above min price
// ============================================================
function filterItems() {
  const items = [
    { name: "Espresso", price: 3 },
    { name: "Latte", price: 5 },
    { name: "Cappuccino", price: 4 },
    { name: "Americano", price: 2 },
    { name: "Mocha", price: 6 }
  ];

  const min = parseFloat(document.getElementById("minPrice").value);
  const list = document.getElementById("filteredList");
  list.innerHTML = "";

  for (let i = 0; i < items.length; i++) {
    if (items[i].price > min) {
      const li = document.createElement("li");
      li.textContent = `${items[i].name} – $${items[i].price}`;
      list.appendChild(li);
    }
  }
}
