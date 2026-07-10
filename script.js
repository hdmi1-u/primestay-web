/* ===================================================================
   PRIMESTAY — APPLICATION LOGIC
   =================================================================== */

/* ---------- generative "photography" (line-art travel-poster scenes) ---------- */
/* Signature motif: a continuous gold contour line standing in for Albania's
   coast-to-mountain skyline. Reused in hero, dividers, and every card. */

function typeToImg(type){
  const map = {coast:'coast', mountain:'mountain', stone:'stone', urban:'urban', marina:'urban'};
  return 'images/' + (map[type] || 'coast') + '.jpg';
}
function ph(type, seed){
  return `<div class="ph"><img src="${typeToImg(type)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;"></div>`;
}
function scene(type, seed){
  // kept for backwards compatibility (returns just an <img>)
  return `<img src="${typeToImg(type)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">`;
}

/* ---------- data ---------- */
const DESTS = [
  {id:'tirana', name:'Tirana', type:'urban', best:'Apr – Jun, Sep – Oct', overview:'Albania’s capital blends Ottoman-era streets with a fast-growing skyline, colourful Communist-block facades and a buzzing café culture centred on Blloku.', attractions:'Skanderbeg Square, Bunk’Art, Pyramid of Tirana', nature:'Dajti Mountain (cable car 15 min from centre)', restaurants:'Mullixhiu, Salt Restaurant, Komiteti', activities:'Street art walking tour, Dajti hike, rooftop bars'},
  {id:'sarande', name:'Sarandë', type:'coast', best:'May – Sep', overview:'A lively waterfront town on the Ionian coast, gateway to Ksamil and ancient Butrint, with a promenade lined with seafood restaurants.', attractions:'Lëkurësi Castle, Sarandë promenade, Butrint ruins (20 min)', nature:'Ksamil Islands, Blue Eye spring (45 min)', restaurants:'Downtown Sarandë, Fishalicious, Taverna Laert', activities:'Boat trips to Corfu, snorkelling, Butrint day tour'},
  {id:'ksamil', name:'Ksamil', type:'coast', best:'Jun – Sep', overview:'Powder-white coves and four small islands you can swim to make Ksamil Albania’s most photographed beach town.', attractions:'Ksamil Islands, Butrint National Park', nature:'Marine park coves, Vrina wetlands', restaurants:'Joni Fish Restaurant, Bahamas Beach Bar', activities:'Island hopping, snorkelling, sunset kayaking'},
  {id:'dhermi', name:'Dhërmi', type:'coast', best:'Jun – Sep', overview:'A cliffside village above a long pebble-and-sand beach, known for beach clubs and a laid-back Riviera nightlife scene.', attractions:'Old Dhërmi village, Ilias Monastery', nature:'Gjipe Canyon, Llogara Pass (20 min)', restaurants:'Havana Beach Bar, Rapo’s Beach Bar', activities:'Beach clubs, canyon hiking, paragliding from Llogara'},
  {id:'himare', name:'Himarë', type:'coast', best:'May – Sep', overview:'A quieter Riviera base with a mix of pebble beaches, a hilltop old town and easy access to Livadhi and Jala.', attractions:'Himarë Castle, old town lanes', nature:'Livadhi Beach, Jala Beach', restaurants:'Kuka Beach Bar, Poseidon', activities:'Beach hopping, snorkelling, coastal walks'},
  {id:'vlore', name:'Vlorë', type:'coast', best:'May – Sep', overview:'Where the Adriatic meets the Ionian — a working port city with a long seafront and access to the wild southern coast.', attractions:'Independence Monument, Muradie Mosque', nature:'Zvërnec Island lagoon, Llogara National Park', restaurants:'Han Sillajdin, Wake Up Vlorë', activities:'Sunset promenade walks, lagoon boat trips'},
  {id:'berat', name:'Berat', type:'stone', best:'Apr – Oct', overview:'The “City of a Thousand Windows” — a UNESCO site of Ottoman houses stacked on a hillside above the Osum River.', attractions:'Berat Castle, Mangalem & Gorica quarters', nature:'Osum River canyon (day trip)', restaurants:'Homemade Food Jaho, Antigoni', activities:'Old town walking tour, wine tasting, canyon rafting'},
  {id:'gjirokaster', name:'Gjirokastër', type:'stone', best:'Apr – Oct', overview:'A UNESCO “stone city” of fortified Ottoman houses beneath a hilltop castle, and the birthplace of writer Ismail Kadare.', attractions:'Gjirokastër Castle, Old Bazaar', nature:'Drino Valley viewpoints', restaurants:'Kujtimi, Taverna Odaja', activities:'Castle tour, bazaar shopping, Blue Eye day trip'},
  {id:'theth', name:'Theth', type:'mountain', best:'Jun – Sep', overview:'A remote alpine village in the Accursed Mountains, reached by a dramatic mountain road, popular for the trek to Valbonë.', attractions:'Theth Church, the Lock-In Tower', nature:'Blue Eye of Theth, Grunas Waterfall', restaurants:'Bujtina Zjari, Guesthouse kitchens (farm-to-table)', activities:'Theth–Valbonë trek, waterfall hikes, horse riding'},
  {id:'valbone', name:'Valbonë', type:'mountain', best:'Jun – Sep', overview:'A glacial valley on the other side of the Accursed Mountains from Theth, framed by some of the Balkans’ highest peaks.', attractions:'Valbonë Valley National Park', nature:'Rosni Waterfall, Maja Jezercë views', restaurants:'Guesthouse family kitchens', activities:'Valley hikes, the Theth trek, wild swimming'},
  {id:'palase', name:'Palasë', type:'coast', best:'Jun – Sep', overview:'A quieter stretch of Riviera coastline just below the Llogara Pass, with pebble beaches and fewer crowds than Dhërmi.', attractions:'Llogara National Park entrance', nature:'Palasë Beach, pine-forest viewpoints', restaurants:'Beach-club tavernas along the shore', activities:'Paragliding, beach relaxation, mountain-to-sea drives'},
  {id:'shkoder', name:'Shkodër', type:'urban', best:'Apr – Oct', overview:'A historic lakeside city at the foot of the Albanian Alps, famed for Rozafa Castle and Lake Shkodër.', attractions:'Rozafa Castle, Marubi Museum', nature:'Lake Shkodër, Lake Koman ferry (day trip)', restaurants:'Tradita G&T, Elyzium', activities:'Cycling the old town, Koman Lake ferry, Alps day trips'}
];

const PROPS = [
  {id:1,name:'Luxury Seafront Villa',city:'ksamil',cityName:'Ksamil',guests:8,beds:4,baths:4,price:420,rating:4.9,type:'coast',amen:['Pool','Beachfront','Wi-Fi','Air Conditioning','Parking','Luxury']},
  {id:2,name:'Modern Penthouse',city:'tirana',cityName:'Tirana',guests:4,beds:2,baths:2,price:145,rating:4.8,type:'marina',amen:['Wi-Fi','Air Conditioning','Parking']},
  {id:3,name:'Beachfront Apartment',city:'dhermi',cityName:'Dhërmi',guests:5,beds:2,baths:2,price:190,rating:4.7,type:'coast',amen:['Beachfront','Wi-Fi','Pool']},
  {id:4,name:'Stone Villa',city:'himare',cityName:'Himarë',guests:6,beds:3,baths:3,price:210,rating:4.9,type:'stone',amen:['Pool','Mountain View','Wi-Fi','Parking','Luxury']},
  {id:5,name:'Traditional Guesthouse',city:'berat',cityName:'Berat',guests:4,beds:2,baths:1,price:95,rating:4.8,type:'stone',amen:['Wi-Fi','Parking','Pet Friendly']},
  {id:6,name:'Mountain Lodge',city:'theth',cityName:'Theth',guests:6,beds:3,baths:2,price:120,rating:5.0,type:'mountain',amen:['Mountain View','Pet Friendly','Parking']},
  {id:7,name:'Luxury Villa',city:'palase',cityName:'Palasë',guests:10,beds:5,baths:5,price:520,rating:4.9,type:'coast',amen:['Pool','Beachfront','Air Conditioning','Wi-Fi','Luxury']},
  {id:8,name:'Premium Apartment',city:'vlore',cityName:'Vlorë',guests:4,beds:2,baths:1,price:110,rating:4.6,type:'marina',amen:['Wi-Fi','Air Conditioning','Parking']},
  {id:9,name:'Boutique Residence',city:'sarande',cityName:'Sarandë',guests:5,beds:3,baths:2,price:230,rating:4.8,type:'coast',amen:['Beachfront','Pool','Wi-Fi','Air Conditioning']},
  {id:10,name:'Family Villa',city:'shengjin',cityName:'Shëngjin',guests:8,beds:4,baths:3,price:260,rating:4.7,type:'coast',amen:['Pool','Beachfront','Parking','Wi-Fi','Pet Friendly']},
  {id:11,name:'Riviera Cliff Villa',city:'dhermi',cityName:'Dhërmi',guests:7,beds:4,baths:4,price:390,rating:4.9,type:'coast',amen:['Pool','Mountain View','Beachfront','Luxury','Wi-Fi']},
  {id:12,name:'Gjirokastër Stone House',city:'gjirokaster',cityName:'Gjirokastër',guests:4,beds:2,baths:1,price:85,rating:4.7,type:'stone',amen:['Wi-Fi','Parking']},
  {id:13,name:'Valbonë Valley Cabin',city:'valbone',cityName:'Valbonë',guests:5,beds:2,baths:1,price:78,rating:4.9,type:'mountain',amen:['Mountain View','Pet Friendly']},
  {id:14,name:'Shkodër Lake House',city:'shkoder',cityName:'Shkodër',guests:6,beds:3,baths:2,price:130,rating:4.6,type:'marina',amen:['Wi-Fi','Parking','Pet Friendly']},
  {id:15,name:'Ksamil Island View Suite',city:'ksamil',cityName:'Ksamil',guests:3,beds:1,baths:1,price:165,rating:4.8,type:'coast',amen:['Beachfront','Wi-Fi','Air Conditioning']},
  {id:16,name:'Himarë Hillside Retreat',city:'himare',cityName:'Himarë',guests:6,beds:3,baths:2,price:245,rating:4.8,type:'stone',amen:['Pool','Mountain View','Parking','Wi-Fi']}
];
DESTS.push({id:'shengjin', name:'Shëngjin', type:'coast', best:'Jun – Sep', overview:'A relaxed sand-beach town on Albania’s northern coast, popular with families and a short drive from Shkodër.', attractions:'Shëngjin Lighthouse, Marina promenade', nature:'Velipojë Beach, Buna River delta', restaurants:'Seaside grills along the marina', activities:'Family beach days, river-delta boat trips'});

const AMENITIES = ['Pool','Beachfront','Mountain View','Pet Friendly','Parking','Wi-Fi','Air Conditioning','Luxury'];

const TESTIMONIALS = [
  {q:'Our villa in Dhërmi was exactly as pictured — and the Prime Assistant chat sorted our airport transfer in minutes.', n:'— Sophie R., United Kingdom'},
  {q:'PrimeStay manages our family home in Himarë. Occupancy nearly doubled in the first season.', n:'— Andi K., Property Owner'},
  {q:'Booked the Theth mountain lodge on a whim. The team arranged a guide for the Valbonë trek within a day.', n:'— Marco B., Italy'},
  {q:'Transparent pricing, real photos, real reviews. Refreshing after other booking sites.', n:'— Elena V., Germany'}
];

const TEAM = [
  {n:'Henri Dega', r:'Founder & CEO', t:'stone'},
  {n:'Klea Larushku', r:'Head of Property Management', t:'mountain'},
  {n:'Aisli Myrta', r:'Guest Experience Lead', t:'coast'},
  ];

/* currency */
const RATE_ALL = 103.5;
let currency = 'EUR';
function fmtPrice(eur){
  if(currency==='EUR') return `€${eur.toLocaleString()}`;
  return `${Math.round(eur*RATE_ALL).toLocaleString()} L`;
}

/* favorites */
const favorites = new Set();
function toggleFav(id, el){
  if(favorites.has(id)){ favorites.delete(id); el && el.classList.remove('on'); }
  else { favorites.add(id); el && el.classList.add('on'); }
  document.getElementById('favCount').textContent = favorites.size;
}

/* ---------- render: property card ---------- */
function ratingStars(r){
  return `<span class="rating"><svg viewBox="0 0 24 24"><path d="M12 2l3.1 6.3 6.9 1-5 4.9L18.2 21 12 17.6 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>${r.toFixed(1)}</span>`;
}
function propCard(p){
  return `<div class="card" onclick="openProperty(${p.id})">
    <div class="card-photo">
      ${ph(p.type, p.id)}
      <button class="fav ${favorites.has(p.id)?'on':''}" onclick="event.stopPropagation(); toggleFav(${p.id}, this)" aria-label="Save to favorites">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.9-10-9.3C.4 8 2 4 6 4c2.2 0 3.8 1.3 6 4.3C14.2 5.3 15.8 4 18 4c4 0 5.6 4 4 7.7C19.5 16.1 12 21 12 21Z"/></svg>
      </button>
      <span class="tag">${cityLabel(p.city)}</span>
    </div>
    <div class="card-body">
      <h3>${p.name}</h3>
      <div class="card-loc">${cityLabel(p.city)}, Albania</div>
      <div class="card-meta"><span>${p.guests} guests</span><span>${p.beds} bed</span><span>${p.baths} bath</span></div>
      <div class="card-foot">
        <div class="card-price"><b>${fmtPrice(p.price)}</b><span> / night</span></div>
        ${ratingStars(p.rating)}
      </div>
    </div>
  </div>`;
}
function cityLabel(id){ const d = DESTS.find(x=>x.id===id); return d? d.name : id; }

/* ---------- populate destination selects ---------- */
function fillDestSelects(){
  const opts = DESTS.map(d=>`<option value="${d.id}">${d.name}</option>`).join('');
  document.getElementById('hs-dest').innerHTML += opts;
  document.getElementById('f-dest').innerHTML += opts;
}

/* ---------- featured & rentals grids ---------- */
function renderFeatured(){
  const featured = [...PROPS].sort((a,b)=>b.rating-a.rating).slice(0,8);
  document.getElementById('featuredGrid').innerHTML = featured.map(propCard).join('');
}
function renderAmenityRow(){
  document.getElementById('amenityRow').innerHTML = AMENITIES.map(a=>
    `<button class="chip" data-a="${a}" onclick="toggleChip(this)">${a}</button>`).join('');
}
let activeAmenities = new Set();
function toggleChip(el){
  const a = el.dataset.a;
  if(activeAmenities.has(a)){activeAmenities.delete(a); el.classList.remove('on');}
  else{activeAmenities.add(a); el.classList.add('on');}
  renderRentals();
}
function currentFilters(){
  return {
    dest: document.getElementById('f-dest').value,
    guests: parseInt(document.getElementById('f-guests').value,10),
    beds: parseInt(document.getElementById('f-beds').value,10),
    price: parseInt(document.getElementById('f-price').value,10)
  };
}
function renderRentals(){
  const f = currentFilters();
  let list = PROPS.filter(p=>{
    if(f.dest && p.city!==f.dest) return false;
    if(p.guests < f.guests) return false;
    if(p.beds < f.beds) return false;
    if(p.price > f.price) return false;
    for(const a of activeAmenities){ if(!p.amen.includes(a)) return false; }
    return true;
  });
  document.getElementById('resultsCount').textContent = list.length===PROPS.length ? `Showing all ${list.length} properties` : `${list.length} propert${list.length===1?'y':'ies'} match your filters`;
  document.getElementById('rentalsGrid').innerHTML = list.map(propCard).join('');
  document.getElementById('emptyState').style.display = list.length? 'none':'block';
}
function resetFilters(){
  document.getElementById('f-dest').value='';
  document.getElementById('f-guests').value='0';
  document.getElementById('f-beds').value='0';
  document.getElementById('f-price').value='9999';
  activeAmenities.clear();
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
  renderRentals();
}
['f-dest','f-guests','f-beds','f-price'].forEach(id=>{
  document.addEventListener('DOMContentLoaded', ()=>{
    document.getElementById(id).addEventListener('change', renderRentals);
  });
});

/* ---------- home search -> rentals ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('hs-go').addEventListener('click', ()=>{
    const dest = document.getElementById('hs-dest').value;
    goPage('rentals');
    document.getElementById('f-dest').value = dest;
    renderRentals();
  });
});

/* ---------- destination strip + full list ---------- */
function renderDestStrip(){
  document.getElementById('destStrip').innerHTML = DESTS.slice(0,10).map(d=>`
    <div class="dest-card" onclick="goPage('destinations')">
      <div class="ph">${scene(d.type, d.id.length)}</div>
      <div class="grad"></div>
      <div class="lbl"><small>Albania</small><h4>${d.name}</h4></div>
    </div>`).join('');
}
function renderDestList(){
  document.getElementById('destList').innerHTML = DESTS.map(d=>`
    <div class="dest-row">
      <div class="ph">${scene(d.type, d.id.length+3)}</div>
      <div class="dest-row-body">
        <h3>${d.name}</h3>
        <div class="best-time">Best time to visit: ${d.best}</div>
        <p>${d.overview}</p>
        <div class="dest-tags">
          <div><b>Attractions</b>${d.attractions}</div>
          <div><b>Nearby Beaches / Mountains</b>${d.nature}</div>
          <div><b>Restaurants</b>${d.restaurants}</div>
          <div><b>Activities</b>${d.activities}</div>
        </div>
        <button class="btn btn-navy btn-sm" style="margin-top:18px;" onclick="filterByDest('${d.id}')">See PrimeStay rentals in ${d.name}</button>
      </div>
    </div>`).join('');
}
function filterByDest(id){
  goPage('rentals');
  document.getElementById('f-dest').value = id;
  renderRentals();
}

/* ---------- testimonials ---------- */
let testiIdx = 0;
function renderTesti(containerId){
  const c = document.getElementById(containerId);
  c.innerHTML = TESTIMONIALS.map((t,i)=>`<div class="testi-slide ${i===0?'active':''}"><p>“${t.q}”</p><div class="testi-name">${t.n}</div></div>`).join('') +
    `<div class="testi-dots">${TESTIMONIALS.map((_,i)=>`<button class="${i===0?'active':''}" onclick="setTesti('${containerId}',${i})"></button>`).join('')}</div>`;
}
function setTesti(containerId, i){
  const c = document.getElementById(containerId);
  c.querySelectorAll('.testi-slide').forEach((s,idx)=>s.classList.toggle('active', idx===i));
  c.querySelectorAll('.testi-dots button').forEach((b,idx)=>b.classList.toggle('active', idx===i));
}
setInterval(()=>{
  ['testiWrap','testiWrap2'].forEach(id=>{
    const c = document.getElementById(id);
    if(!c) return;
    const slides = c.querySelectorAll('.testi-slide');
    if(!slides.length) return;
    let cur = [...slides].findIndex(s=>s.classList.contains('active'));
    setTesti(id, (cur+1)%slides.length);
  });
}, 6000);

/* ---------- team ---------- */
function renderTeam(){
  document.getElementById('teamGrid').innerHTML = TEAM.map(t=>`
    <div class="team-card">
      <div class="ph">${scene(t.t, t.n.length)}</div>
      <h4>${t.n}</h4><span>${t.r}</span>
    </div>`).join('');
}

/* ---------- hero skyline signature svg ---------- */
function renderHeroSkyline(){ /* replaced by hero.jpg background */ }

/* ---------- map page ---------- */
const MAP_COORDS = {
  shkoder:[150,60], theth:[210,55], valbone:[240,50], tirana:[175,140],
  shengjin:[110,110], vlore:[110,230], berat:[175,220], gjirokaster:[165,300],
  sarande:[120,340], ksamil:[125,365], dhermi:[95,300], himare:[100,320], palase:[100,280]
};
function renderMap(){
  const markers = Object.entries(MAP_COORDS).map(([id,[x,y]])=>{
    const d = DESTS.find(dd=>dd.id===id);
    if(!d) return '';
    return `<g class="map-marker" data-id="${id}" onclick="selectMapRegion('${id}')">
      <circle cx="${x}" cy="${y}" r="6" fill="#13233D" stroke="#D4AF37" stroke-width="2"/>
      <text x="${x+10}" y="${y+4}" font-size="11" font-family="Inter" fill="#13233D">${d.name}</text>
    </g>`;
  }).join('');
  document.getElementById('mapHolder').innerHTML = `
  <svg viewBox="0 0 320 420" width="100%" height="480">
    <path d="M120,10 L180,20 L220,60 L200,120 L230,160 L210,220 L230,260 L200,300 L210,340 L170,390 L130,400 L100,360 L110,320 L80,280 L100,240 L70,200 L90,160 L60,120 L90,80 Z"
      fill="#EAF6FF" stroke="#A8D8F8" stroke-width="2"/>
    ${markers}
  </svg>`;
}
function selectMapRegion(id){
  document.querySelectorAll('.map-marker').forEach(m=>m.classList.toggle('active', m.dataset.id===id));
  const d = DESTS.find(x=>x.id===id);
  const props = PROPS.filter(p=>p.city===id);
  document.getElementById('mapPanel').innerHTML = `
    <h4>${d.name}</h4>
    <p style="font-size:13px;color:var(--navy-2);margin-bottom:14px;">${props.length} PrimeStay rental${props.length===1?'':'s'} in ${d.name}</p>
    ${props.map(p=>`<div class="map-mini-card" onclick="openProperty(${p.id})">
      <div class="ph">${scene(p.type,p.id)}</div>
      <div><h5>${p.name}</h5><span>${fmtPrice(p.price)} / night · ${p.guests} guests</span></div>
    </div>`).join('') || '<p style="font-size:13px;color:var(--navy-2);">No listings yet in this region — check back soon.</p>'}
  `;
}

/* ---------- property modal ---------- */
function openProperty(id){
  const p = PROPS.find(x=>x.id===id);
  const d = DESTS.find(x=>x.id===p.city);
  const nights = 5;
  const cleaning = 45, service = Math.round(p.price*nights*0.08), tax = Math.round(p.price*nights*0.04);
  const total = p.price*nights + cleaning + service + tax;
  const cal = Array.from({length:28},(_,i)=>{
    const booked = (i+p.id) % 5 === 0;
    return `<span class="${booked?'booked':'open'}">${i+1}</span>`;
  }).join('');
  document.getElementById('modalContent').innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-gallery">
      <div class="ph">${scene(p.type,p.id)}</div>
      <div class="ph">${scene(p.type,p.id+1)}</div>
      <div class="ph">${scene(p.type,p.id+2)}</div>
    </div>
    <div class="modal-body">
      <div>
        <div class="modal-title">
          <h2>${p.name}</h2>
          <div class="card-loc">${d.name}, Albania · ${ratingStars(p.rating)}</div>
          <div class="card-meta" style="margin-top:10px;"><span>${p.guests} guests</span><span>${p.beds} bedrooms</span><span>${p.baths} bathrooms</span></div>
        </div>
        <div class="modal-section">
          <h4>About This Home</h4>
          <p style="font-size:14px;color:var(--navy-2);line-height:1.65;">A PrimeStay-managed residence in ${d.name}, thoughtfully furnished and fully serviced. ${d.overview}</p>
        </div>
        <div class="modal-section">
          <h4>Amenities</h4>
          <div class="amenity-grid">${p.amen.map(a=>`<div>${a}</div>`).join('')}</div>
        </div>
        <div class="modal-section">
          <h4>Availability — This Month</h4>
          <div class="mini-cal">${cal}</div>
        </div>
        <div class="modal-section">
          <h4>Host</h4>
          <p style="font-size:13.5px;color:var(--navy-2);">Managed directly by PrimeStay — verified, professionally cleaned, 24/7 concierge support.</p>
        </div>
        <div class="modal-section">
          <h4>Guest Reviews</h4>
          <div class="review"><b>Anna, Germany</b> — "Spotless, exactly as described, and the check-in was effortless."</div>
          <div class="review"><b>Marco, Italy</b> — "Beautiful location, would book again without hesitation."</div>
        </div>
        <div class="modal-section">
          <h4>Frequently Asked Questions</h4>
          <p style="font-size:13.5px;color:var(--navy-2);margin-bottom:8px;"><b>Is early check-in available?</b> Subject to availability, free of charge.</p>
          <p style="font-size:13.5px;color:var(--navy-2);"><b>What's the cancellation policy?</b> Free cancellation up to 7 days before check-in.</p>
        </div>
      </div>
      <div class="booking-box">
        <div class="price-lg">${fmtPrice(p.price)}<span> / night</span></div>
        <div class="bb-dates">
          <div><label>Check-in</label><input type="date"></div>
          <div><label>Check-out</label><input type="date"></div>
        </div>
        <div class="bb-guests"><label>Guests</label><select>${Array.from({length:p.guests},(_,i)=>`<option>${i+1} guest${i?'s':''}</option>`).join('')}</select></div>
        <div class="calc-row"><span>${fmtPrice(p.price)} × ${nights} nights</span><span>${fmtPrice(p.price*nights)}</span></div>
        <div class="calc-row"><span>Cleaning fee</span><span>${fmtPrice(cleaning)}</span></div>
        <div class="calc-row"><span>Service fee</span><span>${fmtPrice(service)}</span></div>
        <div class="calc-row"><span>Taxes</span><span>${fmtPrice(tax)}</span></div>
        <div class="calc-row total"><span>Total</span><span>${fmtPrice(total)}</span></div>
        <button class="btn btn-gold btn-block" style="margin-top:16px;" onclick="confirmBooking('${p.name.replace(/'/g,"")}')">Book Now</button>
      </div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal(){ document.getElementById('modalOverlay').classList.remove('open'); }
document.getElementById('modalOverlay')?.addEventListener('click', e=>{ if(e.target.id==='modalOverlay') closeModal(); });
function confirmBooking(name){
  closeModal();
  showToast(`Reservation request sent for ${name} — confirmation will follow by email.`);
}

/* ---------- toast ---------- */
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 3200);
}
function subscribeNews(e){ e.preventDefault(); showToast('Subscribed — welcome to Albania Travel Notes.'); e.target.reset(); return false; }
function submitContact(e){ e.preventDefault(); showToast('Message sent — our team replies within one business day.'); e.target.reset(); return false; }

/* ---------- single-page navigation (smooth scroll + scroll-spy) ---------- */
function goPage(name){
  const el = document.getElementById('page-'+name);
  if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  document.querySelectorAll('nav.links a').forEach(a=>a.classList.toggle('active', a.dataset.page===name));
}
document.addEventListener('click', e=>{
  const el = e.target.closest('[data-page]');
  if(el){ e.preventDefault(); goPage(el.dataset.page); }
});
document.addEventListener('DOMContentLoaded', ()=>{
  const navLinks = document.querySelectorAll('nav.links a');
  const spy = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id = entry.target.id.replace('page-','');
        navLinks.forEach(a=>a.classList.toggle('active', a.dataset.page===id));
      }
    });
  }, {rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('.page').forEach(s=>spy.observe(s));
});

/* ---------- dark mode ---------- */
document.getElementById('darkToggle').addEventListener('click', ()=>{
  document.body.classList.toggle('dark');
});

/* ---------- currency / language switchers ---------- */
document.querySelectorAll('[data-curr]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('[data-curr]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    currency = btn.dataset.curr;
    renderFeatured(); renderRentals(); renderDestStrip();
  });
});
const I18N = {
  en:{topmsg:"Boutique villas & apartments across Albania — managed end to end"},
  sq:{topmsg:"Vila dhe apartamente buqike në të gjithë Shqipërinë — të menaxhuara plotësisht"},
  it:{topmsg:"Ville e appartamenti di lusso in tutta l'Albania — gestione completa"}
};
document.querySelectorAll('[data-lang]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('[data-lang]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const dict = I18N[btn.dataset.lang];
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.dataset.i18n;
      if(dict[key]) el.textContent = dict[key];
    });
  });
});

/* ---------- chatbot ---------- */
function chatPush(text, who){
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg '+who;
  div.textContent = text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}
function chatReply(userText){
  const t = userText.toLowerCase();
  let reply;
  if(t.includes('villa') || t.includes('find') || t.includes('rent')){
    reply = "I can help with that. What's your budget per night, and do you prefer the coast (Riviera) or the mountains (Theth/Valbonë)?";
  } else if(t.includes('price') || t.includes('cost') || t.includes('pricing')){
    reply = "Nightly rates run from about €78 for a mountain cabin to €520 for a beachfront luxury villa. Want me to filter rentals by your budget?";
  } else if(t.includes('manage') || t.includes('owner') || t.includes('list my')){
    reply = "PrimeStay offers Starter, Professional and Luxury management plans, from 10% of booking revenue. I can take you to the Pricing page for full details.";
  } else if(t.includes('human') || t.includes('agent')){
    reply = "Of course — you can reach our team at hello@primestay.al or +355 69 123 4567, Mon–Sat 09:00–19:00 CET.";
  } else if(t.includes('transfer') || t.includes('airport')){
    reply = "Airport transfers can be arranged from Tirana International to any PrimeStay property — just add it during checkout or ask your host.";
  } else if(t.includes('beach')){
    reply = "For beaches, Ksamil, Dhërmi and Himarë are our most popular — turquoise water and a great range of villas.";
  } else if(t.includes('mountain')){
    reply = "For mountains, Theth and Valbonë are stunning — reachable by scenic drive, and connected by a famous day hike.";
  } else {
    reply = "Good question — I can help you find a property, check pricing, or connect you with the PrimeStay team. What would you like to do?";
  }
  chatPush(reply, 'bot');
}
function chatSend(){
  const input = document.getElementById('chatInput');
  const val = input.value.trim();
  if(!val) return;
  chatPush(val, 'user');
  input.value = '';
  setTimeout(()=>chatReply(val), 500);
}
function chatQuick(text){
  chatPush(text, 'user');
  setTimeout(()=>chatReply(text), 500);
}
document.getElementById('chatFab').addEventListener('click', ()=>{
  document.getElementById('chatWindow').classList.toggle('open');
});

/* ---------- init ---------- */
function init(){
  fillDestSelects();
  renderFeatured();
  renderAmenityRow();
  renderRentals();
  renderDestStrip();
  renderDestList();
  renderTesti('testiWrap');
  renderTesti('testiWrap2');
  renderTeam();
  renderHeroSkyline();
  renderMap();
  document.getElementById('contactMapMini').innerHTML = scene('marina', 9);
  chatPush("Welcome to PrimeStay! I'm your Albania travel assistant. I can help you find the perfect villa, apartment, or mountain retreat anywhere in Albania.", 'bot');
}
document.addEventListener('DOMContentLoaded', init);