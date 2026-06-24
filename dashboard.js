/* ============================================
   DASHBOARD — demo data & interactivity
   ============================================ */

const myInvestments = [
  { title: 'AgriTech Platform Expansion', sector: 'Technology', amount: 500000, value: 642000, roi: 28.4, status: 'active', date: '2025-08-12' },
  { title: 'Lekki Mixed-Use Development', sector: 'Real Estate', amount: 2000000, value: 2260000, roi: 13.0, status: 'funding', date: '2025-10-02' },
  { title: 'Cassava Processing Factory', sector: 'Agriculture', amount: 350000, value: 401000, roi: 14.6, status: 'active', date: '2025-05-21' },
  { title: 'Solar Mini-Grid Deployment', sector: 'Energy', amount: 150000, value: 165000, roi: 10.0, status: 'active', date: '2025-09-15' },
  { title: 'Fintech Lending Platform', sector: 'Technology', amount: 450000, value: 522000, roi: 16.0, status: 'closed', date: '2024-11-30' }
];

const activity = [
  { icon: 'dividend', cls: 'success', text: 'Dividend received from <b>AgriTech Platform Expansion</b>', amt: '+₦42,000', time: '2 hours ago' },
  { icon: 'invest', cls: '', text: 'New investment in <b>Lekki Mixed-Use Development</b>', amt: '-₦2,000,000', time: '6 days ago' },
  { icon: 'withdraw', cls: 'danger', text: 'Withdrawal processed to GTBank •••• 4471', amt: '-₦120,000', time: '2 weeks ago' },
  { icon: 'dividend', cls: 'success', text: 'Dividend received from <b>Cassava Processing Factory</b>', amt: '+₦18,500', time: '3 weeks ago' },
  { icon: 'deposit', cls: 'success', text: 'Wallet funded via bank transfer', amt: '+₦500,000', time: '1 month ago' }
];

const transactions = [
  { type: 'Dividend', deal: 'AgriTech Platform Expansion', amt: '+₦42,000', date: '17 Jun 2026', status: 'active' },
  { type: 'Investment', deal: 'Lekki Mixed-Use Development', amt: '-₦2,000,000', date: '02 Oct 2025', status: 'active' },
  { type: 'Withdrawal', deal: 'GTBank •••• 4471', amt: '-₦120,000', date: '04 Jun 2026', status: 'closed' },
  { type: 'Dividend', deal: 'Cassava Processing Factory', amt: '+₦18,500', date: '28 May 2026', status: 'active' },
  { type: 'Deposit', deal: 'Bank Transfer', amt: '+₦500,000', date: '19 May 2026', status: 'active' }
];

const documents = [
  { name: 'Q2 2026 Portfolio Statement', type: 'PDF', date: '01 Jul 2026' },
  { name: 'AgriTech Investment Agreement', type: 'PDF', date: '12 Aug 2025' },
  { name: '2025 Annual Tax Summary', type: 'PDF', date: '15 Jan 2026' },
  { name: 'Lekki Development Subscription Form', type: 'PDF', date: '02 Oct 2025' }
];

const iconPaths = {
  dividend: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>',
  invest: '<path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-6"/>',
  withdraw: '<path d="M19 14l-7 7-7-7"/><path d="M12 21V3"/>',
  deposit: '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20"/>'
};

const fmt = n => '₦' + Math.round(n).toLocaleString('en-NG');

function statusPill(status) {
  const labels = { active: 'Active', funding: 'Funding', closed: 'Closed', pending: 'Pending' };
  return `<span class="status-pill status-${status}">${labels[status] || status}</span>`;
}

function investmentRow(inv) {
  const gain = inv.value - inv.amount;
  return `
    <tr>
      <td>
        <div class="cell-title">${inv.title}</div>
        <div class="cell-sub">${inv.sector} · since ${new Date(inv.date).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</div>
      </td>
      <td class="cell-mono">${fmt(inv.amount)}</td>
      <td class="cell-mono">${fmt(inv.value)}</td>
      <td class="cell-mono" style="color:${gain>=0?'var(--success)':'var(--danger)'}; font-weight:700;">${gain>=0?'+':''}${inv.roi.toFixed(1)}%</td>
      <td>${statusPill(inv.status)}</td>
      <td><button class="btn-sm" style="padding:7px 14px; font-size:12px;" onclick="showToast('Opening ${inv.title}...')">View</button></td>
    </tr>`;
}

function renderInvestmentsTable(id, list, limit) {
  const data = limit ? list.slice(0, limit) : list;
  document.getElementById(id).innerHTML = `
    <thead><tr><th>Deal</th><th>Invested</th><th>Current Value</th><th>Return</th><th>Status</th><th></th></tr></thead>
    <tbody>${data.map(investmentRow).join('')}</tbody>`;
}

function filterInvestments(q) {
  const filtered = myInvestments.filter(i => i.title.toLowerCase().includes(q.toLowerCase()) || i.sector.toLowerCase().includes(q.toLowerCase()));
  renderInvestmentsTable('investmentsTableFull', filtered);
}

function renderActivity() {
  document.getElementById('activityList').innerHTML = activity.map(a => `
    <div class="activity-item">
      <div class="activity-dot ${a.cls}"><svg viewBox="0 0 24 24" fill="none" stroke-width="2">${iconPaths[a.icon]}</svg></div>
      <div style="flex:1;">
        <div class="activity-text">${a.text}</div>
        <div class="activity-time">${a.time}</div>
      </div>
      <div class="cell-mono" style="font-family:'Segoe UI',sans-serif; font-size:13px; font-weight:700; color:${a.amt.startsWith('+')?'var(--success)':'var(--danger)'};">${a.amt}</div>
    </div>`).join('');
}

function renderTransactions() {
  document.getElementById('transactionsTable').innerHTML = `
    <thead><tr><th>Type</th><th>Details</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
    <tbody>${transactions.map(t => `
      <tr>
        <td class="cell-title">${t.type}</td>
        <td>${t.deal}</td>
        <td class="cell-mono" style="font-weight:700; color:${t.amt.startsWith('+')?'var(--success)':'var(--text)'};">${t.amt}</td>
        <td class="cell-mono">${t.date}</td>
        <td>${statusPill(t.status)}</td>
      </tr>`).join('')}</tbody>`;
}

function renderDocuments() {
  document.getElementById('documentsTable').innerHTML = `
    <thead><tr><th>Document</th><th>Type</th><th>Date</th><th></th></tr></thead>
    <tbody>${documents.map(d => `
      <tr>
        <td class="cell-title">${d.name}</td>
        <td>${d.type}</td>
        <td class="cell-mono">${d.date}</td>
        <td><button class="btn-icon-sm" onclick="showToast('⬇ Downloading ${d.name}...')" title="Download">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </button></td>
      </tr>`).join('')}</tbody>`;
}

function renderPerfChart() {
  const data = [
    { m: 'Jan', v: 2400000 }, { m: 'Feb', v: 2550000 }, { m: 'Mar', v: 2620000 },
    { m: 'Apr', v: 2810000 }, { m: 'May', v: 3050000 }, { m: 'Jun', v: 3450000 }
  ];
  const max = Math.max(...data.map(d => d.v));
  const chart = document.getElementById('perfChart');
  chart.innerHTML = data.map(d => `
    <div class="bar-col">
      <div class="bar-val">${(d.v/1000000).toFixed(2)}M</div>
      <div class="bar" style="height:0%;" data-h="${(d.v/max*100)}"></div>
      <div class="bar-label">${d.m}</div>
    </div>`).join('');
  requestAnimationFrame(() => {
    chart.querySelectorAll('.bar').forEach(b => b.style.height = b.dataset.h + '%');
  });
}

function switchView(linkEl, view) {
  document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
  document.getElementById('view-' + view).style.display = 'block';
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

  const titles = {
    overview: ['Welcome back, Amina', "Here's how your portfolio is performing today."],
    investments: ['My Investments', 'Every deal you currently hold, in one place.'],
    transactions: ['Transactions', 'A full history of money in and out of your wallet.'],
    documents: ['Documents', 'Statements, contracts and tax forms.'],
    settings: ['Settings', 'Manage your profile and payout details.']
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

renderInvestmentsTable('investmentsTablePreview', myInvestments, 3);
renderInvestmentsTable('investmentsTableFull', myInvestments);
renderActivity();
renderTransactions();
renderDocuments();
renderPerfChart();
animateCounters();
