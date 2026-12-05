// Menu data
const dishes = [
    {
        name: 'Iskender Kebap',
        country: 'Turkiye',
        description: 'Sliced doner over pide bread with tomato sauce, yogurt and melted butter.'
    },
    {
        name: 'Adana Kebap',
        country: 'Turkiye',    
        description: 'Spiced minced lamb grilled on skewers.'
    },
    {
        name: 'Kabab Koobideh',
        country: 'Iran',
        description: 'Grilled minced meat skewers, traditionally served with rice.'
    },
    {
        name: 'Ghormeh Sabzi',
        country: 'Iran',
        description: 'A Persian stew made with herbs, beans, meat and dried lime.'
    },
    {
        name: 'Pav Bhaji',
        country: 'India',
        description: 'Spiced mashed vegetables served with soft buttered bread rolls.'
    },
    {
        name: 'Dhokla',
        country: 'India',
        description: 'A Gujarati steamed savoury cake, commonly made with a fermented batter.'
    },
    {
        name: 'Zigni',
        country: 'Eritrea',
        description: 'A spicy beef stew seasoned with berbere, traditionally served with injera.'
    },
    {
        name: 'Tsebhi Derho',
        country: 'Eritrea',
        description: 'A traditional spiced chicken stew often served with boiled eggs and injera.'
    }
];

const views = { home: 'Home', menu: 'Menu', order: 'Order' };
const dialog = document.getElementById('details');
const closeButton = document.getElementById('close-dialog');
let opener = null;

// SPA navigation and browser history
function showView(moveFocus = true) {
    const hash = location.hash.slice(1);
    const view = Object.hasOwn(views, hash) ? hash : 'home';

    // Browser Back/Forward must not leave an old dialog over a new view.
    if (dialog.open) {
        opener = null;
        dialog.close();
    }

    for (const key of Object.keys(views)) {
        document.getElementById(key).hidden = key !== view;
    }

    document.querySelectorAll('nav [data-view]').forEach(link => {
        if (link.dataset.view === view) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    document.title = `${views[view]} | Four Tables`;

    if (moveFocus) {
        document.getElementById(`${view}-title`).focus();
    }
}

window.addEventListener('hashchange', () => showView());
showView(false);

// Skip to content without changing the current route.
document.querySelector('.skip').addEventListener('click', event => {
    event.preventDefault();
    document.querySelector('main section:not([hidden]) h1').focus();
});

// FAQ accordion: native buttons provide Enter and Space support.
document.querySelectorAll('.accordion').forEach(button => {
    button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        const panel = document.getElementById(button.getAttribute('aria-controls'));

        button.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
    });
});

// Native modal dialog: focus enters on open and returns on close.
function openDetails(dish, button) {
    opener = button;
    document.getElementById('detail-title').textContent = dish.name;
    document.getElementById('detail-description').textContent = dish.description;
    document.getElementById('detail-cuisine').textContent = `Cuisine: ${dish.country}`;
    dialog.showModal();
}

closeButton.addEventListener('click', () => dialog.close());

dialog.addEventListener('close', () => {
    if (opener?.isConnected && !opener.closest('[hidden]')) {
        opener.focus();
    }
    opener = null;
});

// The close button is the only tabbable control in this dialog.
dialog.addEventListener('keydown', event => {
    if (event.key === 'Tab') {
        event.preventDefault();
        closeButton.focus();
    }
});

// Menu filtering and screen reader announcements
const filter = document.getElementById('filter');
const menuStatus = document.getElementById('menu-status');
const dishList = document.getElementById('dishes');

function renderMenu() {
    const visible = dishes.filter(dish => {
        return filter.value === 'all' || dish.country === filter.value;
    });

    dishList.replaceChildren();

    visible.forEach(dish => {
        const card = document.createElement('article');
        const heading = document.createElement('h2');
        const country = document.createElement('p');
        const button = document.createElement('button');

        heading.textContent = dish.name;
        country.textContent = dish.country;
        button.type = 'button';
        button.textContent = `Details: ${dish.name}`;
        button.addEventListener('click', () => openDetails(dish, button));

        card.append(heading, country, button);
        dishList.append(card);
    });

    const countryText = filter.value === 'all' ? '' : ` from ${filter.value}`;
    menuStatus.textContent = `Showing ${visible.length} dishes${countryText}.`;
}

filter.addEventListener('change', renderMenu);
renderMenu();

// Form options and accessible validation
const form = document.getElementById('order-form');
const meal = document.getElementById('meal');
const fields = ['customer', 'email', 'meal'].map(id => document.getElementById(id));
const formAlert = document.getElementById('form-alert');
const orderStatus = document.getElementById('order-status');

const requiredMessages = {
    customer: 'Enter your name.',
    email: 'Enter your email address.',
    meal: 'Choose a dish.'
};

dishes.forEach(dish => meal.add(new Option(dish.name, dish.name)));

function validate(field) {
    let error = '';

    if (!field.value.trim()) {
        error = requiredMessages[field.id];
    } else if (field.id === 'email' && field.validity.typeMismatch) {
        error = 'Enter a valid email address, such as name@example.com.';
    }

    const message = document.getElementById(`${field.id}-error`);
    message.textContent = error;
    message.hidden = !error;

    if (error) {
        field.setAttribute('aria-invalid', 'true');
    } else {
        field.removeAttribute('aria-invalid');
    }

    return !error;
}

fields.forEach(field => {
    field.addEventListener('input', () => {
        if (field.hasAttribute('aria-invalid')) {
            validate(field);
        }
        formAlert.textContent = '';
        orderStatus.textContent = '';
    });
});

form.addEventListener('submit', event => {
    event.preventDefault();

    const invalid = fields.filter(field => !validate(field));
    formAlert.textContent = '';
    orderStatus.textContent = '';

    if (invalid.length) {
        // A live alert also covers submitting while the first invalid field is already focused.
        const first = invalid[0];
        const count = invalid.length === 1 ? '1 field' : `${invalid.length} fields`;
        const message = document.getElementById(`${first.id}-error`).textContent;
        formAlert.textContent = `Please correct ${count}. ${message}`;
        first.focus();
        return;
    }

    const chosen = meal.value;
    form.reset();
    orderStatus.textContent = `Success! Your sample order for ${chosen} has been placed. No information was sent.`;
});
