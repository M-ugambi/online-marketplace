function searchProducts() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let products = document.getElementsByClassName("product-card");

  for (let i = 0; i < products.length; i++) {
    let text = products[i].innerText.toLowerCase();
    if (text.includes(input)) {
      products[i].style.display = "block";
    } else {
      products[i].style.display = "none";
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  let form = document.getElementById("registerForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let password = document.getElementById("password").value;
      let confirm = document.getElementById("confirmPassword").value;

      if (password !== confirm) {
        alert("Passwords do not match");
        return;
      }

      document.cookie = "userRegistered=true";
      alert("Registration successful");
    });
  }
});
