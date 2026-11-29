const fields = Object.fromEntries(['guest', 'room', 'arrival', 'departure'].map(key => [key, document.querySelector('#' + key)]));
const container = document.querySelector('#bookings');
const status = document.querySelector('#status');
const storageKey = 'paperwork:hotel-reservation-demo';
let data = { next: 1, bookings: [] };
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (saved && Number.isInteger(saved.next) && Array.isArray(saved.bookings)) data = saved;
} catch {}

function save(message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
    status.textContent = message;
  } catch {
    status.textContent = message + ' Browser storage is unavailable.';
  }
  status.dataset.error = 'false';
  render();
}

function action(text, callback) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'secondary';
  button.textContent = text;
  button.addEventListener('click', callback);
  return button;
}

function render() {
  container.replaceChildren(...data.bookings.map(booking => {
    const card = document.createElement('article');
    card.className = 'booking';
    const title = document.createElement('h3');
    title.textContent = 'Booking ' + booking.id + ' · ' + booking.guest;
    const detail = document.createElement('p');
    detail.textContent = booking.room + ' · ' + booking.arrival + ' to ' + booking.departure + ' · ' + booking.status;
    const actions = document.createElement('div');
    actions.className = 'row-actions';
    if (booking.status === 'Booked') {
      actions.append(action('Check in', () => { booking.status = 'Checked in'; save('Guest checked in.'); }),
        action('Cancel booking', () => { booking.status = 'Cancelled'; save('Booking cancelled.'); }));
    } else if (booking.status === 'Checked in') {
      actions.append(action('Check out', () => { booking.status = 'Checked out'; save('Guest checked out.'); }));
    }
    card.append(title, detail, actions);
    return card;
  }));
  if (!data.bookings.length) container.textContent = 'No demo bookings yet.';
}

document.querySelector('#booking-form').addEventListener('submit', event => {
  event.preventDefault();
  const values = Object.fromEntries(Object.entries(fields).map(([field, node]) => [field, node.value.trim()]));
  if (!values.guest || !values.arrival || !values.departure || values.arrival >= values.departure) {
    status.textContent = 'Enter a guest name and a check-out date after check-in.';
    status.dataset.error = 'true';
    return;
  }
  data.bookings.push({ ...values, id: data.next++, status: 'Booked' });
  event.target.reset();
  save('Booking added.');
});
document.querySelector('#sample').addEventListener('click', () => {
  const day = offset => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);
  fields.guest.value = 'Demo Guest';
  fields.arrival.value = day(1);
  fields.departure.value = day(3);
});
render();
