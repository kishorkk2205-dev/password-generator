console.log("JS working");
const passwordField = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const strengthText = document.getElementById("strength");

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

function generatePassword() {
  const length = lengthSlider.value;
  const upper = document.getElementById("uppercase").checked;
  const lower = document.getElementById("lowercase").checked;
  const number = document.getElementById("numbers").checked;
  const symbol = document.getElementById("symbols").checked;
  const keyword = document.getElementById("keyword").value;

  if (!upper && !lower && !number && !symbol) {
    alert("Select at least one option!");
    return;
  }

  let chars = "";
  if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
  if (number) chars += "0123456789";
  if (symbol) chars += "!@#$%^&*";

  let password = "";

  // Generate random part
  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  // Add keyword directly (simple version)
  if (keyword) {
    if (keyword && keyword.length < length) {
  let randomPos = Math.floor(Math.random() * (length - keyword.length));

  password =
    password.substring(0, randomPos) +
    keyword +
    password.substring(randomPos + keyword.length);
}
  }

  passwordField.value = password;
  checkStrength(password);
}

function copyPassword() {
  passwordField.select();
  document.execCommand("copy");
  strengthText.textContent = "Copied!";
}

function resetFields() {
  passwordField.value = "";
  document.getElementById("keyword").value = "";
  strengthText.textContent = "Strength: -";
}

function checkStrength(password) {
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  let result = "Weak";
  if (strength >= 4) result = "Medium";
  if (strength >= 5) result = "Strong";

  strengthText.textContent = "Strength: " + result;

  strengthText.className = "";
  if (result === "Weak") strengthText.classList.add("weak");
  if (result === "Medium") strengthText.classList.add("medium");
  if (result === "Strong") strengthText.classList.add("strong");
}