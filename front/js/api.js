
const API_BASE_URL =
  "https://eventlyapi4wma4jh3-fct-epic-margulis.functions.fnc.fr-par.scw.cloud";

async function fetchEvents() {
  const response = await fetch(`${API_BASE_URL}/events`);

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error("Could not retrieve events");
  }

  return result.data;
}

async function fetchEvent(id) {
  const response = await fetch(`${API_BASE_URL}/events/${id}`);

  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? "Event not found"
        : `API error: ${response.status}`
    );
  }

  const result = await response.json();

  return result.data;
}
