// ====== Dynamic Greeting ======
document.addEventListener("DOMContentLoaded", () => {
  const greetingElement = document.createElement("p");
  const hour = new Date().getHours();
  let greeting = "Welcome!";
  
  if (hour < 12) {
    greeting = "Good Morning!";
  } else if (hour < 18) {
    greeting = "Good Afternoon!";
  } else {
    greeting = "Good Evening!";
  }

  greetingElement.textContent = greeting;
  document.getElementById("welcome").appendChild(greetingElement);
});

// ====== Smooth Scroll for Navigation ======
document.querySelectorAll("nav a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ====== Cart Functionality for Books ======
function addToCart(bookId, bookTitle, bookPrice) {
  // Get cart from localStorage or empty array
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if book already exists
  let existingBook = cart.find(item => item.id === bookId);

  if (existingBook) {
    existingBook.quantity += 1;
  } else {
    cart.push({ id: bookId, title: bookTitle, price: bookPrice, quantity: 1 });
  }

  // Save back to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${bookTitle} added to cart!`);
}

// Example: Attach addToCart to buttons dynamically
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
      const bookId = button.dataset.id;
      const bookTitle = button.dataset.title;
      const bookPrice = parseFloat(button.dataset.price);
      addToCart(bookId, bookTitle, bookPrice);
    });
  });
});
