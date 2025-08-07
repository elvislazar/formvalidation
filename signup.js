var em = document.getElementById("email");
var err1 = document.getElementById("err1");
var no = document.getElementById("number");
var err2 = document.getElementById("err2");
var err4 = document.getElementById("err4");
 

function validateName() {
  const name = document.getElementById("name").value.trim();
  const nameError = document.getElementById("errName");
  const namePattern = /^[A-Za-z ]+$/;

  if (name === "") {
    nameError.innerText = "Name cannot be empty";
    nameError.style.color = "red";
    document.getElementById("name").style.border = "2px solid red";
    return false;
  } else if (!namePattern.test(name)) {
    nameError.innerText = "Only letters and spaces allowed";
    nameError.style.color = "red";
    document.getElementById("name").style.border = "2px solid red";
    return false;
  } else {
    nameError.innerText = "";
    document.getElementById("name").style.border = "2px solid black";
    return true;
  }
}

function regExVal() {
  let RegExp =
    /^([a-zA-z0-9.-]+)@([a-zA-z0-9\-]+)\.([a-z]{2,3})(\.[a-z]{2,3})?$/;
  if (RegExp.test(em.value)) {
    err1.innerText = "email is valid";
    em.style.border = "2px solid black";
    err1.style.color="black";
    return true;
  } else {
    err1.innerText = "email is invalid";
    em.style.border = "2px solid red";
    err1.style.color = "red";

    return false;
  }
}

function number() {
  let RegExp =
    /^([0-9]{10})|([0-9]{3}(-[0-9]{3}-[0-9]{4})|(\.[0-9]{3}\.[0-9]{4})|( [0-9]{3} [0-9]{4}))$/;
  if (RegExp.test(no.value)) {
    err2.innerText = "Number is valid";
    no.style.border = "1px solid black";
    err2.style.color="black";
    return true;
  } else {
    err2.innerText = "Number is invalid";
    err2.style.color = "red";
    no.style.border = "2px solid red";

    return false;
  }
}

function validatePassword() {
  const password = document.getElementById("password1").value;
  const bc = document.getElementById("password1");
  const err3 = document.getElementById("err3");

  const minRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
  if (minRegex.test(password)) {
    if (password.length > 8) {
      err3.innerText = " Strong Password";
      err3.style.color = "green";
      bc.style.border = "2px solid green";
    } else {
      err3.innerText = " Medium Password";
      err3.style.color = "orange";
      bc.style.border = "2px solid orange";
    }
    return true;
  } else {
    err3.innerText = " Poor Password";
    err3.style.color = "red";
    bc.style.border = "2px solid red";
    return false;
  }
}
function isSame(){
  const password = document.getElementById("password1").value;
  const password2 = document.getElementById("password2").value;
  if(password !=password2){
    err4.innerText = "Password mismatch";
    err4.style.color = "red";
    return false;
  }
  else{
    err4.innerText = "";
    return true;
  }
}


function validateRegister() {
  const isNameValid = validateName();
  const isPasswordValid = validatePassword();
  const isNumber = number();
  const isEmail = regExVal();
  const same = isSame();

  return isPasswordValid && isNumber && isEmail && same;
}