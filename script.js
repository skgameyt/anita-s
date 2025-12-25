let customer = {};

function signup(e) {
  e.preventDefault();

  customer.name = document.getElementById("name").value;
  customer.phone = document.getElementById("phone").value;
  customer.address = document.getElementById("address").value;

  document.getElementById("signup").style.display = "none";
  document.getElementById("shop").style.display = "block";
}

function whatsappOrder(product, price) {
  const message =
    `New Order - Anita's Kitchen\n\n` +
    `Name: ${customer.name}\n` +
    `Mobile: ${customer.phone}\n` +
    `Address: ${customer.address}\n\n` +
    `Product: ${product}\n` +
    `Price: ₹${price} / kg`;

  const whatsappNumber = "917768946062";
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}
