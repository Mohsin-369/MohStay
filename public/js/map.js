mapboxgl.accessToken = mapToken; // in show.ejs top map token

const coordinates = listing.geometry?.coordinates || [77.209, 28.6139]; // Default fallback if no coordinates

const map = new mapboxgl.Map({
  container: "map", // container ID
  style: "mapbox://styles/mapbox/light-v11", // minimalist light style URL
  center: coordinates, // starting position [lng, lat]
  zoom: 11, // starting zoom
});

// Create a custom HTML element for the marker
const el = document.createElement('div');
el.className = 'custom-map-marker';
el.innerHTML = `
  <div class="marker-pulse"></div>
  <div class="marker-pin"></div>
`;

// Create the popup (but don't add it to the map yet)
const popup = new mapboxgl.Popup({ 
  offset: 25, 
  closeButton: false, 
  closeOnClick: false 
}).setHTML(
  `<h5>${listing.location}</h5><p><i>Exact location will be provided after booking</i></p>`
);

// Add hover events to the custom marker element
el.addEventListener('mouseenter', () => {
  popup.setLngLat(coordinates).addTo(map);
});

el.addEventListener('mouseleave', () => {
  popup.remove();
});

// Add the marker to the map
const marker = new mapboxgl.Marker({ element: el })
  .setLngLat(coordinates) // fallback coordinates
  .addTo(map);

// Add zoom and rotation controls to the map.
map.addControl(new mapboxgl.NavigationControl(), 'top-right');
