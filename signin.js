var em = document.getElementById("email");
var err1 = document.getElementById("err1");

var password = document.getElementById("password");
var confirmPassword = document.getElementById("confirmPassword");
var err2 = document.getElementById("err2");

function regExVal() {
  let RegExp = /^([a-zA-Z0-9._-]+)@([a-zA-Z0-9\-]+)\.([a-z]{2,3})(\.[a-z]{2,3})?$/;
  if (RegExp.test(em.value)) {
    err1.innerText = "Email is valid";
    em.style.border = "2px solid black";
    err1.style.color = "black";
    return true;
  } else {
    err1.innerText = "Email is invalid";
    err1.style.color = "red";
    em.style.border = "2px solid red";
    return false;
  }
}

function checkPasswordMatch() {
  if (password.value === confirmPassword.value && password.value !== "") {
    err2.innerText = "Passwords match";
    password.style.border = "2px solid black";
    confirmPassword.style.border = "2px solid black";
    err2.style.color = "black";
    return true;
  } else {
    err2.innerText = "Passwords do not match";
    password.style.border = "2px solid red";
    confirmPassword.style.border = "2px solid red";
    err2.style.color = "red";
    return false;
  }
}

function validateForm() {
  const emailValid = regExVal();
  const passwordValid = checkPasswordMatch();

  return emailValid && passwordValid;
}
