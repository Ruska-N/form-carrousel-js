const { act } = require("react");

const signupBtn = document.getElementById("signupBtn");
const formContainer = document.getElementById("formContainer");
const closeBtn = document.getElementById("closeBtn");

signupBtn.addEventListener("click", () => {
  formContainer.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  formContainer.style.display = "none";
});

document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const form = document.getElementById("signupForm");
  const errorMsg = document.getElementById("errorMsg");
  errorMsg.innerHTML = "";

  let errors = [];

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = document.getElementById("age").value.trim();
  const password = document.getElementById("password").value.trim();

  if (firstName === "") {
    errors.push("First Name is Required");
  }

  if (lastName === "") {
    errors.push("Last Name is Required");
  }

  if (email === "") {
    errors.push("Email is Required");
  } else if (!/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email)) {
    errors.push("Email Format is Invalid");
  }

  if (age === "") {
    errors.push("Age is Required");
  } else if (age < 18) {
    errors.push("You must be 18!");
  }

  if (password === "") {
    errors.push("Password is Required");
  } else if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
    errors.push("Password Must be 8 Chars and Must Include Uppercase & Number");
  }

  if (errors.length > 0) {
    errorMsg.innerHTML = errors.join("<br>");
  } else {
    errorMsg.innerHTML = "Form Submitted Successfully!";
    errorMsg.style.color = "green";
    form.reset();

    setTimeout(() => {
      formContainer.style.display = "none";
      errorMsg.innerHTML = "";
      errorMsg.style.color = "red";
    }, 3000);
  }
});

// Carousel
const slide = document.querySelectorAll("slide");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

function showSlide(index) {
  slide.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}
