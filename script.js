const opps = [
  { id:1, sector:'tech', title:'AgriTech Platform Expansion', desc:'Scalable mobile platform connecting 12,000+ smallholder farmers to premium buyers across West Africa.', min:'₦500,000', roi:'24% p.a.', img:'https://images.unsplash.com/photo-1560472355-536de3962603?w=600&q=75', tags:['Technology','Verified','Hot'], hot:true },
  { id:2, sector:'real-estate', title:'Lekki Mixed-Use Development', desc:'Residential and commercial units in Phase 1 Lekki corridor. Pre-sale pricing with 18-month exit.', min:'₦2,000,000', roi:'32% total', img:'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=75', tags:['Real Estate','Verified'] },
  { id:3, sector:'agro', title:'Cassava Processing Factory', desc:'Fully operational cassava flour processing plant serving export markets. Revenue-sharing model.', min:'₦750,000', roi:'19% p.a.', img:'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&q=75', tags:['Agriculture','Verified'] },
  { id:4, sector:'energy', title:'Solar Mini-Grid Deployment', desc:'Off-grid solar systems for three rural communities in Kano State. Supported by international NGO grant.', min:'₦300,000', roi:'16% p.a.', img:'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=75', tags:['Energy','Verified','Hot'], hot:true },
  { id:5, sector:'retail', title:'Premium Fashion E-Commerce', desc:'Fast-growing online fashion retailer serving Lagos & Abuja. Series A round open to angel investors.', min:'₦250,000', roi:'28% p.a.', img:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=75', tags:['Retail','Verified'] },
  { id:6, sector:'tech', title:'Fintech Lending Platform', desc:'Micro-lending app serving underbanked Nigerians with AI-powered credit scoring. 95,000+ active users.', min:'₦1,000,000', roi:'21% p.a.', img:'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&q=75', tags:['Technology','Verified','Hot'], hot:true }
];

let currentFilter = 'all';

function renderOpps(filter) {
  const grid = document.getElementById('oppGrid');
  const filtered = filter === 'all' ? opps : opps.filter(o => o.sector === filter);
  grid.innerHTML = filtered.map(o => `
    <div class="opp-card">
      <img class="opp-img" src="${o.img}" alt="${o.title}" loading="lazy">
      <div class="opp-body">
        <div class="opp-tags">
          ${o.tags.map(t => {
            if(t==='Verified') return `<span class="tag tag-verified">✓ Verified</span>`;
            if(t==='Hot') return `<span class="tag tag-hot">🔥 High Demand</span>`;
            return `<span class="tag tag-sector">${t}</span>`;
          }).join('')}
        </div>
        <h4>${o.title}</h4>
        <p>${o.desc}</p>
        <div class="opp-meta">
          <div class="opp-invest">
            <div class="amt">${o.roi}</div>
            <div class="lbl">Expected Return</div>
          </div>
          <div style="text-align:right">
            <div style="font-family:'Segoe UI',sans-serif;font-size:12px;color:var(--muted);margin-bottom:4px;">Min. ${o.min}</div>
            <button class="btn-sm" onclick="openModal()">View Deal</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function filterOpps(btn, sector) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderOpps(sector);
}

function calcReturns() {
  const P = parseFloat(document.getElementById('c-amount').value) || 0;
  const r = parseFloat(document.getElementById('c-roi').value) / 100 || 0;
  const t = parseFloat(document.getElementById('c-period').value) || 1;
  const n = parseInt(document.getElementById('c-compound').value) || 1;
  const labels = {'0.5':'6 months','1':'1 year','2':'2 years','3':'3 years','5':'5 years'};
  const total = P * Math.pow(1 + r/n, n*t);
  const profit = total - P;
  const roi = (profit/P)*100;
  const fmt = v => '₦' + Math.round(v).toLocaleString('en-NG');
  document.getElementById('cr-total').textContent = fmt(total);
  document.getElementById('cr-period').textContent = 'After ' + (labels[String(t)] || t+' years');
  document.getElementById('cr-principal').textContent = fmt(P);
  document.getElementById('cr-profit').textContent = fmt(profit);
  document.getElementById('cr-roi').textContent = roi.toFixed(2) + '%';
}

function openModal() {
  document.getElementById('authModal').classList.add('open');
}
function closeModal() {
  document.getElementById('authModal').classList.remove('open');
}
document.getElementById('authModal').addEventListener('click', function(e) {
  if(e.target === this) closeModal();
});

function switchTab(tab) {
  document.querySelectorAll('.modal-tab').forEach((t,i) => {
    t.classList.toggle('active', (tab==='signin'&&i===0)||(tab==='register'&&i===1));
  });
  document.getElementById('tab-signin').style.display = tab==='signin'?'block':'none';
  document.getElementById('tab-register').style.display = tab==='register'?'block':'none';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

function fakeLogin() {
  closeModal();
  showToast('✓ Signed in successfully! Loading your dashboard…');
}
function fakeRegister() {
  closeModal();
  showToast('🎉 Account created! Check your email to verify.');
}

// Counter animation
function animateCounters() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = target / 60;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
      if(current >= target) clearInterval(interval);
    }, 25);
  });
}

// Scroll nav effect
window.addEventListener('scroll', () => {
  document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 50);
});

// Intersection observer for counters
const heroSection = document.querySelector('.hero');
new IntersectionObserver((entries) => {
  if(entries[0].isIntersecting) animateCounters();
}, { threshold: 0.3 }).observe(heroSection);

renderOpps('all');
calcReturns();
