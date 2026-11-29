
const dashboardEvents = document.getElementById("dashboard-events");

const modal = document.getElementById("event-modal");
const eventForm = document.getElementById("event-form");

const createButton = document.getElementById("create-event-btn");
const closeButton = document.getElementById("close-modal");
const cancelButton = document.getElementById("cancel-modal");

function renderDashboard() {
  const totalEvents = events.length;

  const totalRegistrations = events.reduce(
    (sum, event) => sum + Number(event.registered || 0), 0
  );

  const availableSeats = events.reduce(
    (sum, event) => sum + Math.max(
      0, Number(event.capacity) - Number(event.registered || 0)
    ), 0
  );

  const totalRevenue = events.reduce(
    (sum, event) => sum + Number(event.registered || 0) * Number(event.price || 0),
    0
  );

  document.getElementById("total-events").textContent = totalEvents;
  document.getElementById("total-registrations").textContent =
    totalRegistrations.toLocaleString();
  document.getElementById("available-seats").textContent =
    availableSeats.toLocaleString();
  document.getElementById("total-revenue").textContent =
    "€" + totalRevenue.toLocaleString("en", { maximumFractionDigits: 2 });

  dashboardEvents.innerHTML = events.map(event => `
    <tr>
      <td class="event-name-cell">${escapeHTML(event.title)}</td>
      <td>${event.date}</td>
      <td>${event.registered || 0} / ${event.capacity}</td>
      <td><span class="status-badge">Published</span></td>
      <td>${event.price === 0 ? "Free" : "€" + event.price}</td>
      <td>
        <a class="table-action" href="event.html?id=${event.id}">View</a>
        <button class="table-action edit-event" data-id="${event.id}">Edit</button>
        <button class="delete-event" data-id="${event.id}">Delete</button>
      </td>
    </tr>
  `).join("");

  dashboardEvents.querySelectorAll(".edit-event").forEach(button => {
    button.addEventListener("click", () => {
      openEditModal(Number(button.dataset.id));
    });
  });

  dashboardEvents.querySelectorAll(".delete-event").forEach(button => {
    button.addEventListener("click", () => {
      deleteEvent(Number(button.dataset.id));
    });
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function openCreateModal() {
  eventForm.reset();
  document.getElementById("event-id").value = "";
  document.getElementById("event-registered-placeholder");
  document.getElementById("modal-title").textContent = "Create an event";
  document.getElementById("save-event").textContent = "Create event";
  modal.hidden = false;
}

function openEditModal(id) {
  const event = events.find(item => item.id === id);
  if (!event) return;

  document.getElementById("event-id").value = event.id;
  document.getElementById("event-title").value = event.title;
  document.getElementById("event-category").value = event.category;
  document.getElementById("event-price").value = event.price;
  document.getElementById("event-date").value = event.date;
  document.getElementById("event-time").value = event.time;
  document.getElementById("event-location").value = event.location;
  document.getElementById("event-venue").value = event.venue;
  document.getElementById("event-capacity").value = event.capacity;
  document.getElementById("event-duration").value = event.duration;
  document.getElementById("event-organizer").value = event.organizer;
  document.getElementById("event-image").value = event.image;
  document.getElementById("event-description").value = event.description;

  document.getElementById("modal-title").textContent = "Edit event";
  document.getElementById("save-event").textContent = "Save changes";

  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
  eventForm.reset();
}

function deleteEvent(id) {
  const confirmed = confirm("Are you sure you want to delete this event?");

  if (!confirmed) return;

  events = events.filter(event => event.id !== id);
  saveEvents();
  renderDashboard();
}

eventForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("event-id").value;

  const formData = {
    title: document.getElementById("event-title").value.trim(),
    category: document.getElementById("event-category").value,
    price: Number(document.getElementById("event-price").value),
    date: document.getElementById("event-date").value,
    time: document.getElementById("event-time").value,
    location: document.getElementById("event-location").value.trim(),
    venue: document.getElementById("event-venue").value.trim(),
    capacity: Number(document.getElementById("event-capacity").value),
    duration: document.getElementById("event-duration").value.trim() || "1 day",
    organizer: document.getElementById("event-organizer").value.trim(),
    image: document.getElementById("event-image").value.trim() ||
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200",
    description: document.getElementById("event-description").value.trim()
  };

  if (
    !formData.title || !formData.category || !formData.date ||
    !formData.time || !formData.location || !formData.venue ||
    !formData.organizer || !formData.description ||
    !Number.isFinite(formData.price) || formData.price < 0 ||
    !Number.isInteger(formData.capacity) || formData.capacity < 1
  ) {
    alert("Please check all required fields.");
    return;
  }

  if (new Date(formData.date + "T23:59:59") < new Date()) {
    alert("Please choose a future event date.");
    return;
  }

  if (id) {
    const index = events.findIndex(event => event.id === Number(id));
    if (index === -1) return;

    const existing = events[index];

    if (formData.capacity < Number(existing.registered || 0)) {
      alert("Capacity cannot be lower than existing registrations.");
      return;
    }

    events[index] = {
      ...existing,
      ...formData
    };
  } else {
    events.push({
      id: Math.max(0, ...events.map(event => Number(event.id))) + 1,
      ...formData,
      registered: 0
    });
  }

  saveEvents();
  renderDashboard();
  closeModal();
});

createButton.addEventListener("click", openCreateModal);
closeButton.addEventListener("click", closeModal);
cancelButton.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

renderDashboard();
