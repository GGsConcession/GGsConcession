// GG’s Concession interactivity
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');
navToggle?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target);} });
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Quote calculator
function calcQuote(guests, hours){
  let subtotal = 400; // base includes 2 hours + up to 20 guests
  // Additional guests above 20: $100 per each full or partial block of 10
  if (guests > 20){
    const extraGuests = guests - 20;
    const blocks = Math.ceil(extraGuests / 10);
    subtotal += blocks * 100;
  }
  // Additional hours above 2: $200 each
  if (hours > 2){
    subtotal += (hours - 2) * 200;
  }
  const deposit = 250;
  return { subtotal, deposit, total: subtotal };
}

function formatUSD(n){ return `$${n.toLocaleString('en-US')}`; }

const g = document.getElementById('guests');
const h = document.getElementById('hours');
const sub = document.getElementById('subtotal');
const dep = document.getElementById('deposit');
const tot = document.getElementById('total');
function updateQuote(){
  const guests = Math.max(1, parseInt(g.value||'20',10));
  const hours = Math.max(1, parseInt(h.value||'2',10));
  const {subtotal, deposit, total} = calcQuote(guests, hours);
  sub.textContent = formatUSD(subtotal);
  dep.textContent = formatUSD(deposit);
  tot.textContent = formatUSD(total);
}
[g,h].forEach(inp=>inp?.addEventListener('input', updateQuote));
updateQuote();

// Book button -> scroll to contact
document.getElementById('book-btn')?.addEventListener('click', ()=>{
  document.querySelector('#contact')?.scrollIntoView({behavior:'smooth'});
});

// Contact form -> mailto with prefilled body
function mailtoSubmit(e){
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  const params = {
    name: data.get('name'),
    email: data.get('email'),
    date: data.get('date'),
    location: data.get('location'),
    guests: data.get('guests'),
    hours: data.get('hours'),
    notes: data.get('notes')
  };

  const subject = encodeURIComponent(`Booking Inquiry — ${params.date} — ${params.location}`);
  const bodyLines = [
    `Hello GG’s Concession,`,
    ``,
    `I’d like to book a snow cone service.`,
    `Name: ${params.name}`,
    `Email: ${params.email}`,
    `Date: ${params.date}`,
    `Location: ${params.location}`,
    `Guests: ${params.guests}`,
    `Hours: ${params.hours}`,
    `Notes: ${params.notes || ''}`,
    ``,
    `Please confirm availability (5-day lead, first-come).`,
  ];
  const body = encodeURIComponent(bodyLines.join('\n'));
  const mailto = `mailto:ggsconcession@gmail.com?subject=${subject}&body=${body}`;
  window.location.href = mailto;
  return false;
}
window.mailtoSubmit = mailtoSubmit;

// Events loader
async function loadEvents(){
  const wrap = document.getElementById('events-list');
  try{
    const res = await fetch('events.json', {cache:'no-store'});
    if(!res.ok) throw new Error('Not found');
    const items = await res.json();
    wrap.innerHTML = '';
    if(!Array.isArray(items) || items.length===0){
      wrap.innerHTML = '<div class="loading">No upcoming pop-ups are posted yet. Check back soon!</div>';
      return;
    }
    // sort by date ascending
    items.sort((a,b)=> new Date(a.date) - new Date(b.date));
    // render
    items.forEach(ev=>{
      const card = document.createElement('article');
      card.className = 'event-card';
      const dt = new Date(ev.date);
      const when = dt.toLocaleDateString(undefined, {weekday:'short', month:'short', day:'numeric'});
      card.innerHTML = `
        <h4>${ev.title || 'Pop‑Up'}</h4>
        <div class="meta">${when} • ${ev.time || ''}</div>
        <div>${ev.location || ''}</div>
        ${ev.notes ? `<p class="meta">${ev.notes}</p>`:''}
      `;
      wrap.appendChild(card);
    });
  }catch(err){
    wrap.innerHTML = '<div class="loading">Events will appear here. Add them in <code>events.json</code>.</div>';
  }
}
loadEvents();
