// This file only does something on the booking page (the form exists only there)
const form = document.getElementById("booking-form");

if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const tourSelect = document.getElementById("tour");
  const peopleInput = document.getElementById("people");
  const totalBox = document.getElementById("total");
  const message = document.getElementById("message");

  // Returns {people, price, total, discount}
  function calculate() {
    // Keep people between 1 and 12 even if someone types something silly
    let people = parseInt(peopleInput.value, 10);
    if (isNaN(people) || people < 1) people = 1;
    if (people > 12) people = 12;
    const price = Number(tourSelect.value);
    let total = people * price;
    const discount = people >= 5;           // 10% off for groups of 5+
    if (discount) total = total * 0.9;
    return { people, price, total, discount };
  }

  // Shows the live price, with the discount spelled out when it applies
  function updateTotal() {
    const c = calculate();
    const base = c.people * c.price;
    totalBox.textContent = c.discount
      ? `Total: ${c.people} × ${c.price} USD = ${base} USD − 10% group discount = ${c.total} USD`
      : `Total: ${c.people} × ${c.price} USD = ${c.total} USD`;
  }

  // One helper for both error and success messages (type = CSS class)
  function show(type, text) {
    message.hidden = false;
    message.className = "message " + type;
    message.textContent = text;
  }

  // Update the total whenever the tour or number of people changes
  tourSelect.addEventListener("change", updateTotal);
  peopleInput.addEventListener("input", updateTotal);
  peopleInput.addEventListener("change", updateTotal);

  form.addEventListener("submit", function (e) {
    e.preventDefault();                       // no page reload
    // Clear red borders from the last attempt
    nameInput.classList.remove("invalid");
    emailInput.classList.remove("invalid");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    // Check one field at a time and stop at the first mistake
    if (name === "") {
      nameInput.classList.add("invalid");
      show("error", "Please enter your name.");
      nameInput.focus();
      return;
    }
    if (!email.includes("@")) {
      emailInput.classList.add("invalid");
      show("error", "Please enter a valid email address (it must contain @).");
      emailInput.focus();
      return;
    }
    // All good (nothing is really sent anywhere, it's just a demo)
    const c = calculate();
    show("success", `Thank you, ${name}! Your booking is confirmed. Total: ${c.total} USD.`);
  });

  // Show the starting total as soon as the page loads
  updateTotal();
}
