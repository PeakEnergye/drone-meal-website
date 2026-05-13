const HUB = {
  name: "DroneMeal Hub",
  address: "Amsinckstrasse 57-61, 20097 Hamburg",
  lat: 53.5459,
  lon: 10.0174,
  radiusKm: 10
};

const restaurants = {
  losteria: {
    name: "L'Osteria Hamburg",
    address: "Bleichenbruecke 9, 20354 Hamburg",
    lat: 53.55155,
    lon: 9.98865,
    radiusKm: 10,
    meals: [
      "Pizza Salami",
      "Pizza Margherita",
      "Pasta Carbonara",
      "Pizza Tonno",
      "Spaghetti Bolognese",
      "Lasagne"
    ]
  },
  burgerlich: {
    name: "Burgerlich Hamburg",
    address: "Wexstrasse 16, 20355 Hamburg",
    lat: 53.55167,
    lon: 9.98333,
    radiusKm: 10,
    meals: [
      "Cheeseburger",
      "Chicken Burger",
      "BBQ Bacon Burger",
      "Veggie Burger",
      "Pommes",
      "Sweet Potato Fries"
    ]
  },
  sushi: {
    name: "Sushi & Asia HafenCity",
    address: "Spadenteich 5, 20099 Hamburg",
    lat: 53.55505,
    lon: 10.00975,
    radiusKm: 10,
    meals: [
      "Sushi Bowl",
      "Maki Set",
      "Edamame",
      "Salmon Nigiri Set",
      "Chicken Teriyaki Bowl",
      "Gyoza"
    ]
  }
};

const knownLocations = [
  makeLocation("DroneMeal Hub", HUB.address, HUB.lat, HUB.lon, [
    "amsinckstrasse 57 61",
    "amsinckstrasse 57-61",
    "amsinckstrasse 57",
    "hammerbrook 20097"
  ]),
  makeLocation("L'Osteria Hamburg", restaurants.losteria.address, restaurants.losteria.lat, restaurants.losteria.lon, [
    "bleichenbrucke 9",
    "bleichenbruecke 9",
    "l osteria hamburg",
    "losteria hamburg"
  ]),
  makeLocation("Burgerlich Hamburg", restaurants.burgerlich.address, restaurants.burgerlich.lat, restaurants.burgerlich.lon, [
    "wexstrasse 16",
    "burgerlich hamburg"
  ]),
  makeLocation("Sushi & Asia HafenCity", restaurants.sushi.address, restaurants.sushi.lat, restaurants.sushi.lon, [
    "spadenteich 5",
    "sushi asia hafencity",
    "bich ngoc sushi"
  ]),
  makeLocation("Jungfernstieg 1", "Jungfernstieg 1, 20095 Hamburg", 53.5527, 9.9938, ["jungfernstieg 1"]),
  makeLocation("Ueberseeboulevard 5", "Ueberseeboulevard 5, 20457 Hamburg", 53.5424, 9.9996, [
    "uberseeboulevard 5",
    "ueberseeboulevard 5"
  ]),
  makeLocation("Elbphilharmonie", "Platz der Deutschen Einheit 1, 20457 Hamburg", 53.5413, 9.9841, [
    "platz der deutschen einheit 1",
    "elbphilharmonie"
  ]),
  makeLocation("Reeperbahn 1", "Reeperbahn 1, 20359 Hamburg", 53.5496, 9.9642, ["reeperbahn 1"]),
  makeLocation("Blankenese Bahnhof", "Blankenese Bahnhof, 22587 Hamburg", 53.5637, 9.8137, [
    "blankenese",
    "blankenese bahnhof"
  ]),
  makeLocation("Flughafen Hamburg", "Flughafenstrasse 1, 22335 Hamburg", 53.6304, 10.0069, [
    "flughafenstrasse 1",
    "flughafen hamburg",
    "hamburg airport"
  ])
];

const postalCenters = {
  "20095": makeLocation("Hamburg Altstadt", "20095 Hamburg", 53.5503, 9.9957),
  "20097": makeLocation("Hammerbrook", "20097 Hamburg", 53.5459, 10.0174),
  "20099": makeLocation("St. Georg", "20099 Hamburg", 53.5560, 10.0090),
  "20354": makeLocation("Neustadt / Gansemarkt", "20354 Hamburg", 53.5531, 9.9864),
  "20355": makeLocation("Neustadt / Grossneumarkt", "20355 Hamburg", 53.5517, 9.9828),
  "20359": makeLocation("St. Pauli", "20359 Hamburg", 53.5497, 9.9636),
  "20457": makeLocation("HafenCity", "20457 Hamburg", 53.5420, 9.9975),
  "20537": makeLocation("Hamm", "20537 Hamburg", 53.5541, 10.0468),
  "20539": makeLocation("Rothenburgsort", "20539 Hamburg", 53.5352, 10.0418),
  "22087": makeLocation("Hohenfelde", "22087 Hamburg", 53.5609, 10.0241),
  "22089": makeLocation("Eilbek", "22089 Hamburg", 53.5660, 10.0450),
  "22587": makeLocation("Blankenese", "22587 Hamburg", 53.5637, 9.8137),
  "22767": makeLocation("Altona", "22767 Hamburg", 53.5489, 9.9360)
};

const districtCenters = [
  makeDistrict("hafencity", "HafenCity", 53.5420, 9.9975),
  makeDistrict("hammerbrook", "Hammerbrook", 53.5459, 10.0174),
  makeDistrict("st georg", "St. Georg", 53.5560, 10.0090),
  makeDistrict("sankt georg", "St. Georg", 53.5560, 10.0090),
  makeDistrict("neustadt", "Neustadt", 53.5517, 9.9830),
  makeDistrict("altstadt", "Altstadt", 53.5503, 9.9957),
  makeDistrict("st pauli", "St. Pauli", 53.5497, 9.9636),
  makeDistrict("sankt pauli", "St. Pauli", 53.5497, 9.9636),
  makeDistrict("altona", "Altona", 53.5489, 9.9360),
  makeDistrict("blankenese", "Blankenese", 53.5637, 9.8137),
  makeDistrict("flughafen", "Flughafen Hamburg", 53.6304, 10.0069),
  makeDistrict("wandsbek", "Wandsbek", 53.5762, 10.0766),
  makeDistrict("eimsbuttel", "Eimsbuettel", 53.5748, 9.9516),
  makeDistrict("winterhude", "Winterhude", 53.5980, 10.0001)
];

let deliveryTimerInterval = null;
let deliveryTotalSeconds = 0;
let deliveryEndTime = 0;

function makeLocation(label, address, lat, lon, aliases = []) {
  return { label, address, lat, lon, aliases };
}

function makeDistrict(key, label, lat, lon) {
  return { key, label, address: `${label}, Hamburg`, lat, lon };
}

function normalizeAddress(value) {
  return String(value)
    .toLowerCase()
    .replace(/\u00df/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getElements() {
  return {
    restaurant: document.getElementById("restaurant"),
    meal: document.getElementById("meal"),
    place: document.getElementById("place"),
    result: document.getElementById("result"),
    deliveryTimer: document.getElementById("deliveryTimer"),
    timerProgress: document.getElementById("timerProgress"),
    timerDrone: document.getElementById("timerDrone"),
    timerTime: document.getElementById("timerTime"),
    timerState: document.getElementById("timerState"),
    timerBar: document.getElementById("timerBar"),
    timerEta: document.getElementById("timerEta"),
    timerDistance: document.getElementById("timerDistance"),
    routeButton: document.getElementById("routeButton")
  };
}

function updateMeals() {
  const elements = getElements();
  const restaurant = restaurants[elements.restaurant.value];

  elements.meal.innerHTML = "";

  restaurant.meals.forEach(meal => {
    const option = document.createElement("option");
    option.textContent = meal;
    elements.meal.appendChild(option);
  });

  resetDeliveryTimer();
  showResult("idle", "Bereit fuer Routenberechnung.");
}

function geocodeAddress(rawAddress) {
  const normalized = normalizeAddress(rawAddress);
  const coordinateMatch = String(rawAddress).match(/(-?\d{1,2}[.,]\d+)\s*,\s*(-?\d{1,2}[.,]\d+)/);

  if (coordinateMatch) {
    return {
      label: rawAddress,
      address: rawAddress,
      lat: Number(coordinateMatch[1].replace(",", ".")),
      lon: Number(coordinateMatch[2].replace(",", ".")),
      estimated: false
    };
  }

  const knownLocation = knownLocations.find(location =>
    location.aliases.some(alias => normalized.includes(normalizeAddress(alias)))
  );

  if (knownLocation) {
    return { ...knownLocation, estimated: false };
  }

  const postalMatch = normalized.match(/\b(2\d{4})\b/);
  const postalLocation = postalMatch ? postalCenters[postalMatch[1]] : null;

  if (postalLocation) {
    return {
      ...postalLocation,
      address: rawAddress,
      estimated: true
    };
  }

  const districtLocation = districtCenters.find(location => normalized.includes(location.key));

  if (districtLocation && normalized.includes("hamburg")) {
    return {
      ...districtLocation,
      address: rawAddress,
      estimated: true
    };
  }

  return null;
}

function calculateRoute() {
  const elements = getElements();
  const restaurant = restaurants[elements.restaurant.value];
  const destination = geocodeAddress(elements.place.value);

  if (!destination) {
    resetDeliveryTimer("blocked", "Gestoppt", "-- Min.", "-- km", 0);
    showResult(
      "error",
      "<strong>Adresse nicht erkannt.</strong><br>Bitte eine Hamburger Adresse mit PLZ eingeben, z.B. Jungfernstieg 1, 20095 Hamburg."
    );
    return;
  }

  const hubDistance = distanceKm(HUB, destination);
  const restaurantDistance = distanceKm(restaurant, destination);
  const hubToRestaurant = distanceKm(HUB, restaurant);
  const eta = calculateEta(restaurantDistance);
  const reasons = [];

  if (hubDistance > HUB.radiusKm) {
    reasons.push(`Ziel ist ${formatKm(hubDistance)} km vom DroneMeal Hub entfernt. Erlaubt sind ${HUB.radiusKm} km.`);
  }

  if (restaurantDistance > restaurant.radiusKm) {
    reasons.push(`Ziel ist ${formatKm(restaurantDistance)} km vom Restaurant entfernt. Erlaubt sind ${restaurant.radiusKm} km.`);
  }

  if (eta > 9) {
    reasons.push(`Die geplante Flugzeit waere ca. ${eta} Minuten. Erlaubt sind maximal 9 Minuten.`);
  }

  if (reasons.length > 0) {
    resetDeliveryTimer("blocked", "Nicht frei", "-- Min.", `${formatKm(restaurantDistance)} km`, 0);
    showResult(
      "error",
      `<strong>Route nicht freigegeben.</strong><br>${reasons.map(reason => `<span>${escapeHtml(reason)}</span>`).join("")}`
    );
    return;
  }

  const estimateNote = destination.estimated
    ? "<br><small>Hinweis: Diese Adresse wurde fuer die Demo ueber PLZ/Stadtteil angenaehert.</small>"
    : "";

  showResult(
    "success",
    `<strong>Route freigegeben.</strong><br>
    ${escapeHtml(restaurant.name)} -> ${escapeHtml(destination.address)}<br>
    Hub bis Ziel: ${formatKm(hubDistance)} km | Restaurant bis Ziel: ${formatKm(restaurantDistance)} km<br>
    Hub bis Restaurant: ${formatKm(hubToRestaurant)} km<br>
    Geplante Ankunft: ca. ${eta} Minuten${estimateNote}`
  );
  startDeliveryTimer(eta, restaurantDistance);
}

function calculateEta(distanceKmValue) {
  const droneKmPerMinute = 1.55;
  return Math.max(5, Math.ceil(2.2 + distanceKmValue / droneKmPerMinute));
}

function distanceKm(pointA, pointB) {
  const earthRadiusKm = 6371;
  const lat1 = toRadians(pointA.lat);
  const lat2 = toRadians(pointB.lat);
  const deltaLat = toRadians(pointB.lat - pointA.lat);
  const deltaLon = toRadians(pointB.lon - pointA.lon);
  const haversine =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) *
    Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function toRadians(degrees) {
  return degrees * Math.PI / 180;
}

function startDeliveryTimer(etaMinutes, distanceKmValue) {
  const elements = getElements();
  clearDeliveryTimer();

  deliveryTotalSeconds = etaMinutes * 60;
  deliveryEndTime = Date.now() + deliveryTotalSeconds * 1000;

  elements.deliveryTimer.className = "delivery-timer timer-running";
  elements.timerEta.textContent = `${etaMinutes} Min.`;
  elements.timerDistance.textContent = `${formatKm(distanceKmValue)} km`;

  updateDeliveryTimer();
  deliveryTimerInterval = window.setInterval(updateDeliveryTimer, 1000);
}

function updateDeliveryTimer() {
  const elements = getElements();
  const remainingSeconds = Math.max(0, Math.ceil((deliveryEndTime - Date.now()) / 1000));
  const progress = deliveryTotalSeconds ? 1 - remainingSeconds / deliveryTotalSeconds : 0;

  elements.timerTime.textContent = formatTime(remainingSeconds);
  elements.timerState.textContent = remainingSeconds > 0 ? "Unterwegs" : "Geliefert";
  setTimerProgress(progress);

  if (remainingSeconds <= 0) {
    clearDeliveryTimer();
    elements.deliveryTimer.className = "delivery-timer timer-done";
    setTimerProgress(1);
  }
}

function resetDeliveryTimer(mode = "idle", stateText = "Bereit", etaText = "-- Min.", distanceText = "-- km", progress = 0) {
  const elements = getElements();
  clearDeliveryTimer();

  elements.deliveryTimer.className = `delivery-timer timer-${mode}`;
  elements.timerTime.textContent = mode === "blocked" ? "00:00" : "--:--";
  elements.timerState.textContent = stateText;
  elements.timerEta.textContent = etaText;
  elements.timerDistance.textContent = distanceText;
  setTimerProgress(progress);
}

function clearDeliveryTimer() {
  if (deliveryTimerInterval) {
    window.clearInterval(deliveryTimerInterval);
    deliveryTimerInterval = null;
  }
}

function setTimerProgress(progress) {
  const elements = getElements();
  const safeProgress = clamp(progress, 0, 1);
  const angle = -90 + safeProgress * 360;

  elements.timerProgress.style.strokeDashoffset = `${100 - safeProgress * 100}`;
  elements.timerBar.style.width = `${safeProgress * 100}%`;
  elements.timerDrone.style.setProperty("--timer-angle", `${angle}deg`);
  elements.timerDrone.style.setProperty("--timer-counter-angle", `${-angle}deg`);
}

function showResult(type, html) {
  const result = getElements().result;
  result.className = type === "idle" ? "result" : `result ${type}`;
  result.innerHTML = html;
}

function formatKm(value) {
  return value.toFixed(1).replace(".", ",");
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const restSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(restSeconds).padStart(2, "0")}`;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function setupRestaurantLinks() {
  document.querySelectorAll("[data-restaurant]").forEach(link => {
    link.addEventListener("click", () => {
      const restaurantId = link.getAttribute("data-restaurant");
      const restaurantSelect = getElements().restaurant;
      restaurantSelect.value = restaurantId;
      updateMeals();
    });
  });
}

function init() {
  const elements = getElements();
  elements.restaurant.addEventListener("change", updateMeals);
  elements.routeButton.addEventListener("click", calculateRoute);
  setupRestaurantLinks();
  updateMeals();
}

document.addEventListener("DOMContentLoaded", init);
