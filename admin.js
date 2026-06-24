/* ============================================
   ADMIN CONSOLE — demo data & interactivity
   ============================================ */

let listings = [
  { id: 1, title: 'AgriTech Platform Expansion', sector: 'Technology', min: 500000, raised: 4820000, target: 6000000, roi: 24, status: 'active' },
  { id: 2, title: 'Lekki Mixed-Use Development', sector: 'Real Estate', min: 2000000, raised: 18500000, target: 25000000, roi: 32, status: 'active' },
  { id: 3, title: 'Cassava Processing Factory', sector: 'Agriculture', min: 750000, raised: 3100000, target: 4000000, roi: 19, status: 'active' },
  { id: 4, title: 'Solar Mini-Grid Deployment', sector: 'Energy', min: 300000, raised: 1950000, target: 2000000, roi: 16, status: 'active' },
  { id: 5, title: 'Premium Fashion E-Commerce', sector: 'Retail', min: 250000, raised: 980000, target: 3000000, roi: 28, status: 'active' },
  { id: 6, title: 'Fintech Lending Platform', sector: 'Technology', min: 1000000, raised: 7400000, target: 7400000, roi: 21, status: 'closed' }
];

let approvals = [
  { id: 101, title: 'Urban Vertical Farming Co-op', sector: 'Agriculture', founder: 'Chidi Eze', min: 400000, roi: 20, submitted: '17 Jun 2026' },
  { id: 102, title: 'EV Charging Network Phase 2', sector: 'Energy', founder: 'Folake Bello', min: 600000, roi: 23, submitted: '15 Jun 2026' },
  { id: 103, title: 'Boutique Hotel Group — Calabar', sector: 'Real Estate', founder: 'Ifeanyi Obi', min: 1500000, roi: 18, submitted: '12 Jun 2026' }
];

let investors = [
  { name: 'Emeka Okafor', email: 'emeka.o@email.com', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', joined: '14 Mar 2024', invested: 4250000, status: 'active' },
  { name: 'Amina Kwari', email: 'amina.k@email.com', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80', joined: '02 Jun 2025', invested: 3450000, status: 'active' },
  { name: 'Tunde Adeyemi', email: 'tunde.a@email.com', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', joined: '21 Jan 2023', invested: 9100000, status: 'active' },
  { name: 'Grace Chukwu', email: 'grace.c@email.com', img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=100&q=80', joined: '09 Sep 2025', invested: 600000, status: 'active' },
  { name: 'Bashir Lawal', email: 'bashir.l@email.com', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', joined: '30 Apr 2024', invested: 1200000, status: 'suspended' }
];

const adminTransactions = [
  { investor: 'Emeka Okafor', type: 'Investment', deal: 'Lekki Mixed-Use Development', amt: '₦2,000,000', date: '17 Jun 2026' },
  { investor: 'Grace Chukwu', type: 'Deposit', deal: 'Bank Transfer', amt: '₦600,000', date: '16 Jun 2026' },
  { investor: 'Tunde Adeyemi', type: 'Withdrawal', deal: 'GTBank •••• 7723', amt: '₦450,000', date: '15 Jun 2026' },
  { investor: 'Amina Kwari', type: 'Dividend', deal: 'AgriTech Platform Expansion', amt: '₦42,000', date: '14 Jun 2026' },
  { investor: 'Bashir Lawal', type: 'Investment', deal: 'Cassava Processing Factory', amt: '₦350,000', date: '11 Jun 2026' }
];

const adminActivity = [
  { icon: 'approve', cls: 'success', text: '<b>Solar Mini-Grid Deployment</b> reached its funding target', time: '1 hour ago' },
  { icon: 'user', cls: '', text: 'New investor <b>Grace Chukwu</b> completed KYC', time: '3 hours ago' },
  { icon: 'submit', cls: '', text: '<b>EV Charging Network Phase 2</b> submitted for review', time: '1 day ago' },
  { icon: 'flag', cls: 'danger', text: 'Investor <b>Bashir Lawal</b> account flagged for review', time: '2 days ago' },
  { icon: 'approve', cls: 'success', text: '<b>AgriTech Platform Expansion</b> listing approved & live', time: '4 days ago' }
];

const iconPaths = {
  approve: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>',
  user: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>',
  submit: '<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 12l9 4 9-4"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>'
};

const fmt = n => '₦' + Math.round(n).toLocaleString('en-NG');
const sectorLabel = s => ({ tech: 'Technology', agro: 'Agriculture', 'real-estate': 'Real Estate', energy: 'Energy', retail: 'Retail' }[s] || s);

function statusPill(status) {
  const labels = { active: 'Active', funding: 'Funding', closed: 'Closed', pending: 'Pending', suspended: 'Suspended' };
  return `<span class="status-pill status-${status}">${labels[status] || status}</span>`;
}

/* ---------- LISTINGS ---------- */
function listingRow(l) {
  const pct = Math.min(100, Math.round((l.raised / l.target) * 100));
  return `
    <tr data-id="${l.id}">
      <td>
        <div class="cell-title">${l.title}</div>
        <div class="cell-sub">${l.sector}</div>
      </td>
      <td class="cell-mono">${fmt(l.min)}</td>
      <td style="min-width:160px;">
        <div style="display:flex; justify-content:space-between; font-size:12px; font-family:'Segoe UI',sans-serif; color:var(--muted); margin-bottom:6px;">
          <span>${fmt(l.raised)}</span><span>${pct}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </td>
      <td class="cell-mono">${l.roi}%</td>
      <td>${statusPill(l.status)}</td>
      <td>
        <div class="row-actions">
          <button class="btn-icon-sm" title="Edit" onclick="showToast('✎ Editing ${l.title}...')">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="btn-icon-sm ${l.status==='active'?'':'success'}" title="${l.status==='active'?'Pause':'Activate'}" onclick="toggleListingStatus(${l.id})">
            ${l.status==='active'
              ? '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
              : '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>'}
          </button>
          <button class="btn-icon-sm danger" title="Delete" onclick="deleteListing(${l.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
          </button>
        </div>
      </td>
    </tr>`;
}

function renderListings(list) {
  const data = list || listings;
  document.getElementById('listingsCount').textContent = `${listings.length} deals on the platform`;
  document.getElementById('listingsTable').innerHTML = `
    <thead><tr><th>Deal</th><th>Min. Investment</th><th>Funding Progress</th><th>ROI</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${data.length ? data.map(listingRow).join('') : emptyRow(6,'No listings found')}</tbody>`;
}

function renderTopListings() {
  const top = [...listings].sort((a,b) => b.raised - a.raised).slice(0,4);
  document.getElementById('topListingsTable').innerHTML = `
    <thead><tr><th>Deal</th><th>Raised</th><th>Progress</th><th>Status</th></tr></thead>
    <tbody>${top.map(l => {
      const pct = Math.min(100, Math.round((l.raised/l.target)*100));
      return `<tr>
        <td><div class="cell-title">${l.title}</div><div class="cell-sub">${l.sector}</div></td>
        <td class="cell-mono">${fmt(l.raised)}</td>
        <td style="min-width:140px;"><div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div></td>
        <td>${statusPill(l.status)}</td>
      </tr>`;
    }).join('')}</tbody>`;
}

function filterListings(q) {
  renderListings(listings.filter(l => l.title.toLowerCase().includes(q.toLowerCase()) || l.sector.toLowerCase().includes(q.toLowerCase())));
}

function toggleListingStatus(id) {
  const l = listings.find(x => x.id === id);
  l.status = l.status === 'active' ? 'closed' : 'active';
  renderListings();
  showToast(`${l.title} marked as ${l.status}`);
}

function deleteListing(id) {
  const l = listings.find(x => x.id === id);
  listings = listings.filter(x => x.id !== id);
  renderListings();
  renderTopListings();
  showToast(`🗑 ${l.title} removed from platform`);
}

/* ---------- ADD DEAL MODAL ---------- */
function openDealModal() {
  document.getElementById('dealModal').classList.add('open');
}
function closeDealModal() {
  document.getElementById('dealModal').classList.remove('open');
}
document.getElementById('dealModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeDealModal(); });

function saveDeal() {
  const title = document.getElementById('d-title').value.trim();
  if (!title) { showToast('Please enter a deal title'); return; }
  const sector = sectorLabel(document.getElementById('d-sector').value);
  const roi = parseFloat(document.getElementById('d-roi').value) || 0;
  const min = parseFloat(document.getElementById('d-min').value) || 0;
  const target = parseFloat(document.getElementById('d-target').value) || 1000000;

  approvals.unshift({ id: Date.now(), title, sector, founder: 'You (Admin)', min, roi, submitted: 'Just now' });
  renderApprovals();
  closeDealModal();
  ['d-title','d-roi','d-min','d-target','d-desc'].forEach(id => document.getElementById(id).value = '');
  showToast('✓ Deal submitted to the approval queue');
  switchView(document.querySelector('[data-tab=approvals]'), 'approvals');
}

/* ---------- APPROVALS ---------- */
function approvalRow(a) {
  return `
    <tr data-id="${a.id}">
      <td><div class="cell-title">${a.title}</div><div class="cell-sub">Submitted by ${a.founder} · ${a.submitted}</div></td>
      <td>${a.sector}</td>
      <td class="cell-mono">${fmt(a.min)}</td>
      <td class="cell-mono">${a.roi}%</td>
      <td>
        <div class="row-actions">
          <button class="btn-icon-sm success" title="Approve" onclick="approveDeal(${a.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          </button>
          <button class="btn-icon-sm danger" title="Reject" onclick="rejectDeal(${a.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </td>
    </tr>`;
}

function renderApprovals() {
  document.getElementById('approvalsBadge').textContent = approvals.length;
  document.getElementById('approvalsBadge').style.display = approvals.length ? 'inline-block' : 'none';
  document.getElementById('approvalsTable').innerHTML = approvals.length
    ? `<thead><tr><th>Deal</th><th>Sector</th><th>Min. Investment</th><th>ROI</th><th>Actions</th></tr></thead>
       <tbody>${approvals.map(approvalRow).join('')}</tbody>`
    : `<tbody><tr><td colspan="5">${emptyState('All caught up — no pending approvals.')}</td></tr></tbody>`;
}

function approveDeal(id) {
  const a = approvals.find(x => x.id === id);
  approvals = approvals.filter(x => x.id !== id);
  listings.unshift({ id: Date.now(), title: a.title, sector: a.sector, min: a.min, raised: 0, target: Math.max(a.min*10, 2000000), roi: a.roi, status: 'funding' });
  renderApprovals();
  renderListings();
  renderTopListings();
  showToast(`✓ ${a.title} approved and now live`);
}

function rejectDeal(id) {
  const a = approvals.find(x => x.id === id);
  approvals = approvals.filter(x => x.id !== id);
  renderApprovals();
  showToast(`${a.title} rejected and founder notified`);
}

/* ---------- INVESTORS ---------- */
function investorRow(inv) {
  return `
    <tr>
      <td>
        <div class="row-avatar">
          <img src="${inv.img}" alt="${inv.name}">
          <div><div class="cell-title">${inv.name}</div><div class="cell-sub">${inv.email}</div></div>
        </div>
      </td>
      <td class="cell-mono">${inv.joined}</td>
      <td class="cell-mono">${fmt(inv.invested)}</td>
      <td>${statusPill(inv.status)}</td>
      <td>
        <div class="row-actions">
          <button class="btn-icon-sm" title="View" onclick="showToast('Opening profile for ${inv.name}...')">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button class="btn-icon-sm ${inv.status==='active'?'danger':'success'}" title="${inv.status==='active'?'Suspend':'Activate'}" onclick="toggleInvestorStatus('${inv.email}')">
            ${inv.status==='active'
              ? '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="4.9" y1="4.9" x2="19.1" y2="19.1"/></svg>'
              : '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'}
          </button>
        </div>
      </td>
    </tr>`;
}

function renderInvestors(list) {
  const data = list || investors;
  document.getElementById('investorsCount').textContent = `${investors.length} registered investors`;
  document.getElementById('investorsTable').innerHTML = `
    <thead><tr><th>Investor</th><th>Joined</th><th>Total Invested</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${data.length ? data.map(investorRow).join('') : emptyRow(5,'No investors found')}</tbody>`;
}

function filterInvestors(q) {
  renderInvestors(investors.filter(i => i.name.toLowerCase().includes(q.toLowerCase()) || i.email.toLowerCase().includes(q.toLowerCase())));
}

function toggleInvestorStatus(email) {
  const inv = investors.find(x => x.email === email);
  inv.status = inv.status === 'active' ? 'suspended' : 'active';
  renderInvestors();
  showToast(`${inv.name} ${inv.status === 'active' ? 'reactivated' : 'suspended'}`);
}

/* ---------- TRANSACTIONS ---------- */
function renderAdminTransactions() {
  document.getElementById('adminTransactionsTable').innerHTML = `
    <thead><tr><th>Investor</th><th>Type</th><th>Details</th><th>Amount</th><th>Date</th></tr></thead>
    <tbody>${adminTransactions.map(t => `
      <tr>
        <td class="cell-title">${t.investor}</td>
        <td>${t.type}</td>
        <td>${t.deal}</td>
        <td class="cell-mono" style="font-weight:700;">${t.amt}</td>
        <td class="cell-mono">${t.date}</td>
      </tr>`).join('')}</tbody>`;
}

/* ---------- ACTIVITY & CHART ---------- */
function renderAdminActivity() {
  document.getElementById('adminActivityList').innerHTML = adminActivity.map(a => `
    <div class="activity-item">
      <div class="activity-dot ${a.cls}"><svg viewBox="0 0 24 24" fill="none" stroke-width="2">${iconPaths[a.icon]}</svg></div>
      <div style="flex:1;">
        <div class="activity-text">${a.text}</div>
        <div class="activity-time">${a.time}</div>
      </div>
    </div>`).join('');
}

function renderGrowthChart() {
  const data = [
    { m: 'Jan', v: 42000000 }, { m: 'Feb', v: 51000000 }, { m: 'Mar', v: 58000000 },
    { m: 'Apr', v: 67000000 }, { m: 'May', v: 79000000 }, { m: 'Jun', v: 85500000 }
  ];
  const max = Math.max(...data.map(d => d.v));
  const chart = document.getElementById('growthChart');
  chart.innerHTML = data.map(d => `
    <div class="bar-col">
      <div class="bar-val">₦${(d.v/1000000).toFixed(0)}M</div>
      <div class="bar" style="height:0%;" data-h="${(d.v/max*100)}"></div>
      <div class="bar-label">${d.m}</div>
    </div>`).join('');
  requestAnimationFrame(() => chart.querySelectorAll('.bar').forEach(b => b.style.height = b.dataset.h + '%'));
}

/* ---------- HELPERS ---------- */
function emptyRow(colspan, msg) { return `<tr><td colspan="${colspan}">${emptyState(msg)}</td></tr>`; }
function emptyState(msg) {
  return `<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><p>${msg}</p></div>`;
}

/* ---------- VIEW SWITCHING / SHELL ---------- */
function switchView(linkEl, view) {
  document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
  document.getElementById('view-' + view).style.display = 'block';
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

  const titles = {
    overview: ['Admin Console', 'Platform overview and management.'],
    listings: ['Manage Listings', 'Create, edit and moderate investment deals.'],
    approvals: ['Pending Approvals', 'Review new listings before they go live.'],
    investors: ['Investors', 'Manage registered investor accounts.'],
    transactions: ['Transactions', 'All platform money movement.'],
    settings: ['Platform Settings', 'General configuration.']
  };
  document.getElementById('pageTitle').textContent = titles[view][0];
  document.getElementById('pageSub').textContent = titles[view][1];
  toggleSidebar(false);
}

function toggleSidebar(open) {
  document.getElementById('sidebar').classList.toggle('open', open);
  document.getElementById('sidebarOverlay').classList.toggle('show', open);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 3500);
}

function animateCounters() {
  document.querySelectorAll('.stat-value[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const prefix = el.dataset.prefix || '';
    let current = 0;
    const step = target / 50;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = prefix + Math.floor(current).toLocaleString();
      if (current >= target) clearInterval(interval);
    }, 20);
  });
}

renderListings();
renderTopListings();
renderApprovals();
renderInvestors();
renderAdminTransactions();
renderAdminActivity();
renderGrowthChart();
animateCounters();
