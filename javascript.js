document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let user = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value.trim();
  let msg = document.getElementById("message");

  if(user === "admin" && pass === "12345") {
    msg.style.color = "green";
    msg.textContent = "Login Successful!";
  } else {
    msg.style.color = "red";
    msg.textContent = "Invalid Credentials!";
  }
});
