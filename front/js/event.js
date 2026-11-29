
const eventContainer = document.getElementById("event-details");

const params = new URLSearchParams(window.location.search);
const eventId = Number(params.get("id"));

const event = events.find(item => item.id === eventId);

function formatDate(date) {
  return new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function renderEvent() {
  if (!event) {
    eventContainer.innerHTML = `
      <div class="not-found">
        <h2>Event not found</h2>
        <p>This event doesn't exist or is no longer available.</p>
        <a href="events.html" class="primary-button">Explore events</a>
      </div>
    `;
    return;
  }

  const availableSeats = Math.max(0, event.capacity - event.registered);
  const soldOut = availableSeats === 0;

  eventContainer.innerHTML = `
    <div class="event-cover">
      <img src="${event.image}" alt="${event.title}">
      <span class="event-category">${event.category}</span>
    </div>

    <div class="event-detail-layout">

      <section class="event-main-info">

        <span class="eyebrow">EVENT DETAILS</span>

        <h1>${event.title}</h1>

        <p class="event-description">${event.description}</p>

        <div class="event-info-grid">
          <div class="info-item">
            <span>📅 DATE</span>
            <strong>${formatDate(event.date)}</strong>
          </div>

          <div class="info-item">
            <span>🕒 TIME</span>
            <strong>${event.time}</strong>
          </div>

          <div class="info-item">
            <span>📍 LOCATION</span>
            <strong>${event.location}</strong>
          </div>

          <div class="info-item">
            <span>🏛 VENUE</span>
            <strong>${event.venue}</strong>
          </div>

          <div class="info-item">
            <span>👤 ORGANIZER</span>
            <strong>${event.organizer}</strong>
          </div>

          <div class="info-item">
            <span>⏱ DURATION</span>
            <strong>${event.duration}</strong>
          </div>
        </div>

      </section>

      <aside class="registration-card">

        <span class="eyebrow">YOUR EXPERIENCE AWAITS</span>

        <div class="registration-price">
          ${event.price === 0 ? "Free" : "€" + event.price}
          <span>/ person</span>
        </div>

        <p class="availability">
          ${soldOut ? "Sold out" : availableSeats + " seats available"}
        </p>

        <div class="capacity-bar">
          <div style="width:${Math.min(100, event.registered / event.capacity * 100)}%"></div>
        </div>

        <form id="registration-form">

          <label for="attendee-name">Full name</label>
          <input id="attendee-name" type="text" placeholder="John Doe" required>

          <label for="attendee-email">Email address</label>
          <input id="attendee-email" type="email" placeholder="john@example.com" required>

          <button type="submit" class="primary-button" ${soldOut ? "disabled" : ""}>
            ${soldOut ? "Sold out" : "Register now →"}
          </button>

        </form>

        <p id="registration-message" role="status"></p>

        <p class="registration-note">
          ${soldOut ? "This event is fully booked." : "Secure your place. No payment required for this demo."}
        </p>

      </aside>

    </div>
  `;

  document.getElementById("registration-form")
    .addEventListener("submit", handleRegistration);
}

function handleRegistration(e) {
  e.preventDefault();

  const name = document.getElementById("attendee-name").value.trim();
  const email = document.getElementById("attendee-email").value.trim();
  const message = document.getElementById("registration-message");

  if (!name || !email) return;

  // Demo only: registrations are stored in browser memory.
  event.registered++;

  message.textContent = `Thanks ${name}! Your demo registration was successful.`;
  message.style.color = "#16845B";

  const form = document.getElementById("registration-form");
  form.reset();
  form.querySelector("button").disabled = true;
  form.querySelector("button").textContent = "Registered ✓";

  const availability = document.querySelector(".availability");
  availability.textContent =
    `${event.capacity - event.registered} seats available`;

  // Later: replace this with a POST request to Scaleway Functions.
}

renderEvent();
