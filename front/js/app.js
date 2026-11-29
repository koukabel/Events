
const events = [
  {
    id: 1,
    title: "Paris Tech Summit 2026",
    category: "Technology",
    date: "December 12, 2026",
    location: "Paris, France",
    price: 49,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900"
  },
  {
    id: 2,
    title: "Creative Minds Festival",
    category: "Art & Culture",
    date: "December 18, 2026",
    location: "Lyon, France",
    price: 25,
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900"
  },
  {
    id: 3,
    title: "The Startup Experience",
    category: "Business",
    date: "January 09, 2027",
    location: "Lille, France",
    price: 35,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900"
  }
];

const featuredContainer = document.getElementById("featured-events");

function renderEvents(container, eventList) {
  if (!container) return;

  container.innerHTML = eventList.map(event => `
    <article class="event-card">
      <div class="event-image">
        <img src="${event.image}" alt="${event.title}" loading="lazy">
        <span class="event-category">${event.category}</span>
      </div>

      <div class="event-content">
        <div class="event-date">${event.date}</div>

        <h3>${event.title}</h3>

        <p class="event-location">📍 ${event.location}</p>

        <div class="event-footer">
          <span class="event-price">
            ${event.price === 0 ? "Free" : "€" + event.price}
          </span>

          <a class="event-link" href="event.html?id=${event.id}">
            View event →
          </a>
        </div>
      </div>
    </article>
  `).join("");
}

renderEvents(featuredContainer, events);
