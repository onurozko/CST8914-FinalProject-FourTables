const dishes = [
  {name: 'Iskender Kebap', country: 'Turkiye', description: 'Sliced döner over pide bread with tomato sauce, yogurt and melted butter.'},
  {name: 'Adana Kebap', country: 'Turkiye', description: 'Spiced minced lamb grilled on skewers.'},
  {name: 'Kabab Koobideh', country: 'Iran', description: 'Grilled minced meat skewers, traditionally served with rice.'},
  {name: 'Ghormeh Sabzi', country: 'Iran', description: 'A Persian stew made with herbs, beans, meat and dried lime.'},
  {name: 'Pav Bhaji', country: 'India', description: 'Spiced mashed vegetables served with soft buttered bread rolls.'},
  {name: 'Dhokla', country: 'India', description: 'A Gujarati steamed savoury cake, commonly made with a fermented batter.'},
  {name: 'Zigni', country: 'Eritrea', description: 'A spicy beef stew seasoned with berbere, traditionally served with injera.'},
  {name: 'Tsebhi Derho', country: 'Eritrea', description: 'A traditional spiced chicken stew often served with boiled eggs and injera.'}
];
const views = {home: 'Home', menu: 'Menu', order: 'Order'};
function showView(moveFocus = true) {
  const hash = location.hash.slice(1);
  if (hash === 'main') return;
  const view = Object.hasOwn(views, hash) ? hash : 'home';
  for (const key of Object.keys(views)) document.getElementById(key).hidden = key !== view;
  document.querySelectorAll('nav [data-view]').forEach(link => {
    if (link.dataset.view === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.title = `${views[view]} | Four Tables`;
  if (moveFocus) document.getElementById(`${view}-title`).focus();
}
window.addEventListener('hashchange', () => showView());
showView(false);
document.querySelectorAll('.accordion').forEach(button => {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    document.getElementById(button.getAttribute('aria-controls')).hidden = expanded;
  });
});
const dialog = document.getElementById('details');
let opener;
function openDetails(dish, button) {
  opener = button;
  document.getElementById('detail-title').textContent = dish.name;
  document.getElementById('detail-description').textContent = dish.description;
  document.getElementById('detail-cuisine').textContent = `Cuisine: ${dish.country}`;
  dialog.showModal();
}
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { if (opener?.isConnected) opener.focus(); });
const filter = document.getElementById('filter');
function renderMenu() {
  const visible = dishes.filter(dish => filter.value === 'all' || dish.country === filter.value);
  const list = document.getElementById('dishes');
  list.replaceChildren();
  visible.forEach(dish => {
    const card = document.createElement('article');
    const heading = document.createElement('h2');
    heading.textContent = dish.name;
    heading.style.marginTop = '0';
    const country = document.createElement('p');
    country.textContent = dish.country;
    const button = document.createElement('button');
    button.textContent = `Details: ${dish.name}`;
    button.addEventListener('click', () => openDetails(dish, button));
    card.append(heading, country, button);
    list.append(card);
  });
  document.getElementById('menu-status').textContent = `Showing ${visible.length} dishes${filter.value === 'all' ? '' : ` from ${filter.value}`}.`;
}
filter.addEventListener('change', renderMenu);
renderMenu();
const meal = document.getElementById('meal');
dishes.forEach(dish => meal.add(new Option(dish.name, dish.name)));
const form = document.getElementById('order-form');
const fields = ['customer', 'email', 'meal'].map(id => document.getElementById(id));
function validate(field) {
  let error = '';
  if (!field.value.trim()) error = {customer: 'Enter your name.', email: 'Enter your email address.', meal: 'Choose a dish.'}[field.id];
  else if (field.id === 'email' && field.validity.typeMismatch) error = 'Enter a valid email address, such as name@example.com.';
  const message = document.getElementById(`${field.id}-error`);
  message.textContent = error;
  message.hidden = !error;
  if (error) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !error;
}
fields.forEach(field => field.addEventListener('input', () => {
  if (field.hasAttribute('aria-invalid')) validate(field);
  document.getElementById('order-status').textContent = '';
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(field => !validate(field));
  const status = document.getElementById('order-status');
  status.textContent = '';
  if (invalid.length) { invalid[0].focus(); return; }
  const chosen = meal.value;
  form.reset();
  status.textContent = `Success! Your sample order for ${chosen} has been placed. No information was sent.`;
});
// Keep the current route when using the skip link.
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  document.getElementById('main').focus();
});

