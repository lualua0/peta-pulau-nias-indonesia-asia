// MAP
const map = L.map('map').setView([1.3, 97.6], 9);

// ===== LAYER =====
let satellite = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
);

let osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png');

let hybrid = L.layerGroup([
  satellite,
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {opacity:0.4})
]);

satellite.addTo(map);

L.control.layers({
  "🛰️ Satelit": satellite,
  "🗺️ Jalan": osm,
  "🌍 Hybrid": hybrid
}).addTo(map);


// ===== SEARCH GOOGLE STYLE =====
L.Control.geocoder({
  defaultMarkGeocode: true,
  placeholder: "Cari desa / jalan..."
}).addTo(map);


// ===== DATA NIAS =====
let dataNias = [
  { nama: "Kabupaten Nias", lat: 1.0043, lng: 97.6158 },
  { nama: "Kabupaten Nias Utara", lat: 1.4603, lng: 97.4235 },
  { nama: "Kabupaten Nias Selatan", lat: 0.6308, lng: 97.8006 },
  { nama: "Kabupaten Nias Barat", lat: 1.0167, lng: 97.3833 },
  { nama: "Kota Gunungsitoli", lat: 1.2886, lng: 97.6143 }
];
let markers = [];

// Marker
function loadData(){
  dataNias.forEach((item,i)=>{
    let icon = L.divIcon({
      html:`<div class="blue-pin">${i+1}</div>`
    });

    let marker = L.marker([item.lat,item.lng],{icon}).addTo(map);

    marker.bindPopup(`<b>${item.nama}</b>`);

    markers.push(marker);
  });
}

// SEARCH LOKAL
function cariLokasi(){
  let keyword = document.getElementById("searchInput").value.toLowerCase();
  let hasil = dataNias.filter(x=>x.nama.toLowerCase().includes(keyword));

  let html = "";
  hasil.forEach(item=>{
    html += `<div onclick="zoomLokasi(${item.lat},${item.lng})">${item.nama}</div>`;
  });

  document.getElementById("results").innerHTML = html;
}

// ZOOM
function zoomLokasi(lat,lng){
  map.flyTo([lat,lng],11);
}

// CLICK SIDEBAR
function gotoLokasi(nama){
  let item = dataNias.find(x=>x.nama===nama);
  if(item){
    map.flyTo([item.lat,item.lng],11);
  }
}

// MOBILE
function toggleSidebar(){
  document.getElementById("sidebar").classList.toggle("active");
}

loadData();