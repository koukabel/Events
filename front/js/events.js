
const eventsContainer = document.getElementById("events-container");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function formatEventDate(date) {
  return new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function renderEvents(events) {
  if (!events.length) {
    eventsContainer.innerHTML = `
      <div class="not-found">
        <h2>No events found</h2>
        <p>Check back later for upcoming events.</p>
      </div>
    `;
    return;
  }

  eventsContainer.innerHTML = events.map(event => `
    <article class="event-card">

      <div class="event-card-image">
        <div class="event-cover-placeholder">
          ${escapeHTML(event.category)}
        </div>
        <span class="event-category">
          ${escapeHTML(event.category)}
        </span>
      </div>

      <div class="event-card-content">

        <span class="event-date">
          ${escapeHTML(formatEventDate(event.date))}
        </span>

        <h3>${escapeHTML(event.title)}</h3>

        <p class="event-location">
          📍 ${escapeHTML(event.location)}
        </p>

        <div class="event-card-footer">

          <strong>
            ${Number(event.price) === 0
              ? "Free"
              : "€" + escapeHTML(event.price)}
          </strong>

          <a href="event.html?id=${encodeURIComponent(event.id)}"
             class="primary-button">
            View event →
          </a>

        </div>

      </div>

    </article>
  `).join("");
}

async function loadEvents() {
  eventsContainer.innerHTML = "<p>Loading events...</p>";

  try {
    const events = await fetchEvents();

    console.log("Events loaded from Scaleway:", events);

    renderEvents(events);

  } catch (error) {
    console.error("Could not load events:", error);

    eventsContainer.innerHTML = `
      <div class="not-found">
        <h2>Unable to load events</h2>
        <p>Please check your connection and try again.</p>
        <button class="primary-button" onclick="loadEvents()">
          Try again
        </button>
      </div>
    `;
  }
}

loadEvents();
