
const events = [
  {
    id: 1,
    title: "Paris Tech Summit 2026",
    category: "Technology",
    date: "2026-12-12",
    location: "Paris",
    price: 49
  },
  {
    id: 2,
    title: "Creative Minds Festival",
    category: "Art & Culture",
    date: "2026-12-18",
    location: "Lyon",
    price: 25
  },
  {
    id: 3,
    title: "The Startup Experience",
    category: "Business",
    date: "2027-01-09",
    location: "Lille",
    price: 35
  }
];

module.exports.handle = async (event) => {
  const method = event.httpMethod || "GET";
  const path = event.path || "/events";

  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };

  if (method === "OPTIONS") {
    return {
      statusCode: 204,
      headers,
      body: ""
    };
  }

  if (method === "GET" && path.replace(/\/$/, "") === "/events") {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        count: events.length,
        data: events
      })
    };
  }

  if (method === "GET" && /^\/events\/\d+$/.test(path)) {
    const id = Number(path.split("/").pop());
    const found = events.find(item => item.id === id);

    return {
      statusCode: found ? 200 : 404,
      headers,
      body: JSON.stringify({
        success: Boolean(found),
        data: found || null
      })
    };
  }

  return {
    statusCode: 404,
    headers,
    body: JSON.stringify({
      success: false,
      message: "Route not found"
    })
  };
};
