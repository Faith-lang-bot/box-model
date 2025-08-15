// ===== Part 1: Event Handling =====

// Dark/Light Mode Toggle
const modeToggleBtn = document.getElementById('modeToggle');
modeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Counter Button
const counterBtn = document.getElementById('counterBtn');
const clickCountSpan = document.getElementById('clickCount');
let count = 0;
counterBtn.addEventListener('click', () => {
  count++;
  clickCountSpan.textContent = count;
});

// FAQ Collapsible
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    if (answer.style.display === 'none' || !answer.style.display) {
      answer.style.display = 'block';
    } else {
      answer.style.display = 'none';
    }
  });
});

// ===== Part 3: Form Validation =====

const form = document.getElementById('myForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault(); // prevent form submission

  // Reset errors and success
  nameError.textContent = '';
  emailError.textContent = '';
  passwordError.textContent = '';
  formSuccess.textContent = '';

  let valid = true;

  // Name validation: not empty, only letters and spaces
  if (!nameInput.value.trim()) {
    nameError.textContent = 'Name is required.';
    valid = false;
  } else if (!/^[a-zA-Z\s]+$/.test(nameInput.value.trim())) {
    nameError.textContent = 'Name can only contain letters and spaces.';
    valid = false;
  }

  // Email validation: basic regex
  if (!emailInput.value.trim()) {
    emailError.textContent = 'Email is required.';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
    emailError.textContent = 'Invalid email format.';
    valid = false;
  }

  // Password validation: min 6 chars, must contain a number
  if (!passwordInput.value) {
    passwordError.textContent = 'Password is required.';
    valid = false;
  } else if (passwordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    valid = false;
  } else if (!/\d/.test(passwordInput.value)) {
    passwordError.textContent = 'Password must contain at least one number.';
    valid = false;
  }

  if (valid) {
    formSuccess.textContent = 'Form submitted successfully!';
    form.reset();
  }
});
