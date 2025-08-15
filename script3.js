// ===== Part 2: JavaScript Functions with Scope and Return Values =====

function add(a, b) {
  return a + b;
}

function showSum() {
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const result = add(num1, num2);
  document.getElementById('calcResult').textContent = `Result: ${result}`;
}

// ===== Part 3: Trigger CSS Animation with JS =====

const spinBtn = document.getElementById('spinBtn');
const box = document.getElementById('animatedBox');

spinBtn.addEventListener('click', () => {
  box.classList.remove('spin'); // reset if spinning already
  void box.offsetWidth; // trick to re-trigger animation
  box.classList.add('spin');
});

// ===== Part 3: Modal Toggle =====

const modal = document.getElementById('modal');
const showModalBtn = document.getElementById('showModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

showModalBtn.addEventListener('click', () => {
  modal.classList.add('show');
});

closeModalBtn.addEventListener('click', () => {
  modal.classList.remove('show');
});
