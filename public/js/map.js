mapboxgl.accessToken = mapToken; // in show.ejs top map token

const map = new mapboxgl.Map({
  container: "map", // container ID
  style: "mapbox://styles/mapbox/streets-v12", //style URL L
  center: listing.geometry.coordinates, // starting position [lng, lat]
  zoom: 10, // starting zoom
});

const marker = new mapboxgl.Marker({ color: "red" })
  .setLngLat(listing.geometry.coordinates) //listing.geometry.coordinates in show.ejs
  .setPopup(
    new mapboxgl.Popup({ offset: 25 })
      .setHTML(
        `<h5>${listing.title}</h5><p><i>Exact location will be provided after booking</i></p>`
      )
      .setMaxWidth("300px"),
  )
  .addTo(map);
