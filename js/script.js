// All the tabs, in order: General, Home, Travel ... Result
const tabs = Array.from(document.querySelectorAll('.nav-tabs .nav-link'));
const form = document.getElementById('calculator-form');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const last = tabs.length - 1;
let current = 0;

function showTab(index) {
  bootstrap.Tab.getOrCreateInstance(tabs[index]).show();
}

// Read a number box. Empty or negative answers count as 0.
function numberFrom(id) {
  return Math.max(0, Number(document.getElementById(id).value) || 0);
}

// Approximate emission factors, in kg of CO2e
function calculate() {
  const people = Math.max(1, numberFrom('people'));
  const home = numberFrom('electricity') * 12 * 0.55 / people; // per kWh
  const travel = numberFrom('car') * 52 * 0.17                 // per km
               + numberFrom('flights') * 250;                  // per short return flight
  const food = numberFrom('diet');                             // per year
  const electronics = numberFrom('screen') * 365 * 0.055;      // per hour
  const shopping = numberFrom('clothes') * 12 * 10;            // per item

  const tonnes = (home + travel + food + electronics + shopping) / 1000;
  const name = document.getElementById('name').value.trim();

  document.getElementById('result-name').textContent =
    (name ? name + ', your' : 'Your') + ' estimated carbon footprint is';
  document.getElementById('result-total').textContent = tonnes.toFixed(1);
}

// Update the card for the tab we are on
function updateCard() {
  prev.disabled = current === 0;
  next.disabled = current === last;
  next.textContent = current >= last - 1 ? 'Submit' : 'Next';
  document.getElementById('card-title').textContent =
    current === last ? 'Your result' : 'Fill the form below';
  if (current === last) calculate();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('shown.bs.tab', () => {
    current = index;
    updateCard();
  });
});

prev.addEventListener('click', () => showTab(current - 1));

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stay on this page
  if (current < last) showTab(current + 1);
});

updateCard();
