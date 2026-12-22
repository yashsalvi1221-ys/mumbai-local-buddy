const routes = {
  "Kurla-Dadar": {
    path: "Kurla → Dadar",
    details: "Travel on the Central Line.",
    interchange: "No interchange required."
  },

  "Dadar-Kurla": {
    path: "Dadar → Kurla",
    details: "Travel on the Central Line.",
    interchange: "No interchange required."
  },

  "Dadar-Andheri": {
    path: "Dadar → Andheri",
    details: "Travel on the Western Line.",
    interchange: "No interchange required."
  },

  "Andheri-Dadar": {
    path: "Andheri → Dadar",
    details: "Travel on the Western Line.",
    interchange: "No interchange required."
  },

  "Kurla-Andheri": {
    path: "Kurla → Dadar → Andheri",
    details:
      "Take the Central Line to Dadar, then the Western Line to Andheri.",
    interchange: "Change trains at Dadar."
  },

  "Andheri-Kurla": {
    path: "Andheri → Dadar → Kurla",
    details:
      "Take the Western Line to Dadar, then the Central Line to Kurla.",
    interchange: "Change trains at Dadar."
  }
};

function findRoute() {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const result = document.getElementById("result");

  result.replaceChildren();

  if (!from || !to) {
    showMessage(result, "Please select both stations.");
    return;
  }

  if (from === to) {
    showMessage(result, "Please select different stations.");
    return;
  }

  const route = routes[`${from}-${to}`];

  if (!route) {
    showMessage(result, "Route information is unavailable.");
    return;
  }

  const card = document.createElement("div");
  card.className = "route-card";

  const title = document.createElement("h3");
  title.textContent = route.path;

  const details = document.createElement("p");
  details.textContent = route.details;

  const interchange = document.createElement("p");
  interchange.textContent = route.interchange;

  card.append(title, details, interchange);
  result.appendChild(card);
}

function showMessage(container, message) {
  const paragraph = document.createElement("p");
  paragraph.className = "error";
  paragraph.textContent = message;
  container.appendChild(paragraph);
}
