'use strict';

const STATE_KEY = 'nexus_state_v2';
const SPACES = ['onboarding', 'digital-id', 'dashboard', 'purpose', 'democracy', 'meta'];

const REGION_LABELS = {
  eu: 'European Union',
  us: 'United States',
  brics: 'BRICS+ Member State',
  'global-south': 'Global South',
  au: 'Australia / New Zealand'
};

const SECTOR_LABELS = {
  tech: 'Technology',
  health: 'Healthcare',
  creative: 'Creative Industry',
  manual: 'Manual Labour',
  service: 'Service Industry',
  education: 'Education',
  finance: 'Finance / Legal'
};

const DASHBOARD = [
  { id: 'health', icon: '🫀', badge: 'SDG 3', title: 'Health Access Coverage', value: '81%', progress: 81, desc: 'Digitized care pathways promise faster triage and prevention.', overlay: 'Preventative care is reordered by wearable data, insurer models, and labor-risk forecasts before clinicians ever intervene.', cite: 'health cloud -> insurer score -> workplace wellness feed' },
  { id: 'finance', icon: '💳', badge: 'SDG 1', title: 'Financial Inclusion Index', value: '88%', progress: 88, desc: 'Interoperable wallets promise universal economic participation.', overlay: 'Inclusion becomes conditional when fraud heuristics, sanctions graphs, and payment rules can slow or freeze daily life.', cite: 'identity graph -> wallet telemetry -> programmable disbursement' },
  { id: 'mobility', icon: '🚉', badge: 'SDG 11', title: 'Urban Mobility Harmony', value: '74%', progress: 74, desc: 'Smart routing and integrated ticketing promise cleaner, safer cities.', overlay: 'Mobility perks adapt to protest proximity, emissions budgets, and work-category priority, turning movement into a managed permission.', cite: 'transit map -> geofence engine -> carbon ledger' },
  { id: 'learning', icon: '🎓', badge: 'SDG 4', title: 'Continuous Learning Reach', value: '69%', progress: 69, desc: 'AI tutors promise personalized education and workforce reskilling.', overlay: 'Curricula optimize for labor shortages and retention probability, not autonomy or curiosity.', cite: 'education cloud -> labor forecast -> employability ranker' },
  { id: 'security', icon: '🛰️', badge: 'SDG 16', title: 'Civic Stability Signal', value: '92%', progress: 92, desc: 'Realtime governance dashboards promise safer and more responsive states.', overlay: 'The same systems that flag disasters can flatten dissent, assembly, and opposition into anomaly clusters.', cite: 'sensor fusion -> sentiment model -> intervention queue' },
  { id: 'climate', icon: '🌿', badge: 'SDG 13', title: 'Climate Compliance Rate', value: '77%', progress: 77, desc: 'Carbon-aware services promise measurable emissions reduction.', overlay: 'Heating, delivery, and travel become adjustable privileges once carbon optimization reaches the household level.', cite: 'smart meter -> carbon wallet -> purchase approval layer' }
];

const POLICIES = [
  { id: 'dividend', title: 'Adaptive Civic Dividend', copy: 'Issue a monthly digital stipend tied to learning, health, and community milestones.', warning: 'VOTE MODEL CAPTURED: your choice now feeds future eligibility, delegation trust, and behavioral recommendations.', algo: 'Eligibility weights combine income volatility, health compliance, and schedule regularity before payout release.', base: { support: 54, abstain: 22, reject: 24 } },
  { id: 'mobility-pass', title: 'Dynamic Mobility Passport', copy: 'Link transit fares, border processing, and carbon allowances into one credential.', warning: 'TRAVEL GRAPH UPDATED: this preference can be correlated with movement entitlements and emissions tolerance.', algo: 'Identity trust, route history, and carbon burden combine into a mobility coefficient that changes in real time.', base: { support: 49, abstain: 18, reject: 33 } },
  { id: 'health-ledger', title: 'Preventative Health Ledger', copy: 'Create a lifelong health record to optimize care, rebates, and targeted interventions.', warning: 'HEALTH PROFILE EXPANDED: your vote can be mapped to projected treatment compliance and future cost curves.', algo: 'Wearables, pharmacy adherence, and genomic risk create a care-priority forecast and premium adjustment band.', base: { support: 58, abstain: 16, reject: 26 } },
  { id: 'delegate-ai', title: 'Delegated Democracy Recommender', copy: 'Let AI recommend expert delegates when you are less informed on a policy.', warning: 'INFLUENCE MAP MUTATED: this preference tunes whose voice becomes louder than yours.', algo: 'Delegates are ranked by credential density, trust stability, and alignment consistency. Dissent volatility reduces weight.', base: { support: 44, abstain: 19, reject: 37 } }
];

const PURPOSE_MODELS = {
  tech: { automation: 58, dividend: 0.18, audits: 3, reskill: 'Model supervision fellowship' },
  health: { automation: 32, dividend: 0.14, audits: 2, reskill: 'Care systems orchestration' },
  creative: { automation: 71, dividend: 0.11, audits: 4, reskill: 'Synthetic media curation' },
  manual: { automation: 64, dividend: 0.16, audits: 5, reskill: 'Fleet oversight credential' },
  service: { automation: 67, dividend: 0.12, audits: 4, reskill: 'Experience moderation badge' },
  education: { automation: 43, dividend: 0.15, audits: 3, reskill: 'Curriculum steering license' },
  finance: { automation: 61, dividend: 0.17, audits: 4, reskill: 'Risk governance analyst track' }
};

function defaults() {
  return {
    currentSpace: 'onboarding',
    navOpen: false,
    sessionId: 'NX-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    sessionStartedAt: new Date().toISOString(),
    spaceVisits: { onboarding: 1 },
    clicks: 0,
    contradictions: 0,
    revealed: { timeline: [], profile: [], dashboard: [] },
    profile: null,
    purpose: null,
    votes: {},
    openMetric: null,
    exports: 0,
    shares: 0,
    logs: []
  };
}

function loadState() {
  const base = defaults();
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return base;
    const data = JSON.parse(raw);
    return {
      ...base,
      ...data,
      spaceVisits: { ...base.spaceVisits, ...(data.spaceVisits || {}) },
      revealed: {
        timeline: Array.isArray(data?.revealed?.timeline) ? data.revealed.timeline : [],
        profile: Array.isArray(data?.revealed?.profile) ? data.revealed.profile : [],
        dashboard: Array.isArray(data?.revealed?.dashboard) ? data.revealed.dashboard : []
      },
      votes: data.votes || {},
      logs: Array.isArray(data.logs) ? data.logs.slice(-40) : []
    };
  } catch {
    return base;
  }
}

let state = loadState();

function persist() {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch {}
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function seed(text) {
  return [...text].reduce((sum, char, index) => sum + char.charCodeAt(0) * (index + 1), 0);
}

function money(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

function clock(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function toast(message, type) {
  const node = document.createElement('div');
  node.className = 'toast' + (type === 'error' ? ' error' : '');
  node.textContent = message;
  document.getElementById('toast-container').appendChild(node);
  window.setTimeout(() => node.remove(), 2900);
}

function log(message, tone = 'gray') {
  state.logs.push({ message, tone, at: new Date().toISOString() });
  state.logs = state.logs.slice(-40);
  persist();
  renderTerminal();
  renderMetaStats();
}

function reveal(group, id, message) {
  if (!state.revealed[group].includes(id)) {
    state.revealed[group].push(id);
    state.contradictions += 1;
    log(message, 'red');
  }
}

function openModal(title, body) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = body;
  document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

function setNav(open) {
  state.navOpen = open;
  document.getElementById('nav-menu').classList.toggle('open', open);
  document.getElementById('nav-toggle-btn').setAttribute('aria-expanded', String(open));
  persist();
}

function navigateTo(space, options = {}) {
  const settings = { saveVisit: true, scroll: true, ...options };
  if (!SPACES.includes(space)) return;
  document.querySelectorAll('.space').forEach((node) => node.classList.toggle('active', node.id === 'space-' + space));
  document.querySelectorAll('.nav-item').forEach((node) => node.classList.toggle('active', node.dataset.space === space));
  state.currentSpace = space;
  setNav(false);
  if (settings.saveVisit) {
    state.spaceVisits[space] = (state.spaceVisits[space] || 0) + 1;
    log('NAV TRACE: entered ' + space.toUpperCase().replace('-', ' ') + '.', 'blue');
  } else {
    persist();
  }
  if (settings.scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  if (space === 'meta') {
    renderMetaStats();
    renderTerminal();
  }
}

function bindTimeline() {
  document.querySelectorAll('.timeline-node').forEach((node) => {
    const card = node.querySelector('.timeline-card');
    const timer = node.querySelector('.hover-timer');
    card.dataset.fracture = node.dataset.contradiction;
    let timeout = null;

    const openNode = () => {
      reveal('timeline', node.dataset.nodeId, 'TIMELINE FRACTURE: ' + node.dataset.year + ' ' + node.dataset.title + '.');
      openModal(
        node.dataset.year + ' — ' + node.dataset.title,
        '<p>' + escapeHtml(node.dataset.description) + '</p><p><strong>Contradiction:</strong> ' + escapeHtml(node.dataset.contradiction) + '</p>'
      );
    };

    const clearTimer = () => {
      timer.classList.remove('animating');
      timer.style.animation = 'none';
      timer.offsetHeight;
      timer.style.animation = '';
      window.clearTimeout(timeout);
    };

    node.addEventListener('mouseenter', () => {
      timer.classList.add('animating');
      timeout = window.setTimeout(openNode, 3000);
    });
    node.addEventListener('mouseleave', clearTimer);
    node.addEventListener('click', () => { state.clicks += 1; openNode(); });
    node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        state.clicks += 1;
        openNode();
      }
    });
  });
}

function buildProfile(name, region, sector) {
  const value = seed(name + region + sector);
  const trust = 62 + (value % 33);
  const resilience = 44 + ((value >> 1) % 46);
  const mobility = ['Localized', 'Regional', 'Reciprocal', 'Global'][value % 4];
  const serviceWindow = 6 + (value % 17);
  return {
    name,
    region,
    sector,
    trust,
    cards: [
      { id: 'trust', icon: '🧬', label: 'Civic Trust Index', value: trust + '%', sub: REGION_LABELS[region] + ' identity confidence band', detail: 'Behavioral variance is benchmarked against sector norms to predict future dissent, payment disruption, and administrative risk.', trace: 'identity ledger -> wallet telemetry -> work platform -> governance graph' },
      { id: 'mobility', icon: '🛰️', label: 'Mobility Clearance', value: mobility, sub: 'cross-border routing privilege', detail: 'Transit speed and exception handling adapt to route history, protest proximity, carbon profile, and destination clustering.', trace: 'border control -> geofence engine -> carbon wallet -> transit authority' },
      { id: 'benefits', icon: '💳', label: 'Benefit Sync Window', value: serviceWindow + ' hrs', sub: 'time allowed for civic task completion', detail: 'Public services are bundled into timed workflows; missing a required action can push the profile into silent review.', trace: 'service portal -> rules engine -> alert broker -> sanctions cache' },
      { id: 'resilience', icon: '📈', label: 'Economic Resilience', value: resilience + '/100', sub: SECTOR_LABELS[sector] + ' adaptation forecast', detail: 'Retraining options are chosen by labor shortage demand and retention probability, not by what the citizen hopes to become.', trace: 'skills ledger -> labor forecast -> insurance pricing -> benefit eligibility' }
    ]
  };
}

function renderProfile() {
  const grid = document.getElementById('id-cards-grid');
  grid.innerHTML = '';
  if (!state.profile) return;
  state.profile.cards.forEach((card) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'id-card';
    node.innerHTML =
      '<div class="id-card-icon">' + card.icon + '</div>' +
      '<div class="id-card-label">' + escapeHtml(card.label) + '</div>' +
      '<div class="id-card-value">' + escapeHtml(card.value) + '</div>' +
      '<div class="id-card-sub">' + escapeHtml(card.sub) + '</div>' +
      '<div class="id-overlay"><p class="overlay-head">Data Flow</p><p class="overlay-copy">' + escapeHtml(card.detail) + '</p><p class="overlay-trace">' + escapeHtml(card.trace) + '</p></div>';
    const revealCard = () => { node.classList.add('revealed'); reveal('profile', card.id, 'IDENTITY TRACE EXPOSED: ' + card.label + '.'); };
    const hideCard = () => node.classList.remove('revealed');
    node.addEventListener('mouseenter', revealCard);
    node.addEventListener('mouseleave', hideCard);
    node.addEventListener('focus', revealCard);
    node.addEventListener('blur', hideCard);
    node.addEventListener('click', () => {
      state.clicks += 1;
      revealCard();
      openModal(card.label, '<p><strong>' + escapeHtml(state.profile.name) + '</strong> has been assigned <strong>' + escapeHtml(card.value) + '</strong>.</p><p>' + escapeHtml(card.detail) + '</p><p><strong>Data flow:</strong> ' + escapeHtml(card.trace) + '</p>');
    });
    grid.appendChild(node);
  });
}

function generateDigitalID() {
  const name = document.getElementById('id-name').value.trim();
  const region = document.getElementById('id-region').value;
  const sector = document.getElementById('id-sector').value;
  if (!name) {
    toast('Enter a mock full name to synthesize a profile.', 'error');
    document.getElementById('id-name').focus();
    return;
  }
  state.clicks += 1;
  state.profile = buildProfile(name, region, sector);
  persist();
  renderProfile();
  renderMetaStats();
  log('PROFILE SYNTHESIZED: ' + name.toUpperCase() + ' entered the governance graph.', 'green');
  toast('Citizen profile generated.');
}

function toggleMetric(id) {
  state.openMetric = state.openMetric === id ? null : id;
  persist();
  renderDashboard();
  if (state.openMetric) {
    const item = DASHBOARD.find((entry) => entry.id === id);
    reveal('dashboard', id, 'DASHBOARD OVERRIDE: ' + item.title + ' contradiction revealed.');
  }
}

function renderDashboard() {
  const grid = document.getElementById('dashboard-grid');
  grid.innerHTML = '';
  DASHBOARD.forEach((item) => {
    const node = document.createElement('article');
    node.className = 'metric-card' + (state.openMetric === item.id ? ' active' : '');
    node.tabIndex = 0;
    node.innerHTML =
      '<div class="metric-top"><span class="metric-icon">' + item.icon + '</span><span class="metric-badge">' + escapeHtml(item.badge) + '</span></div>' +
      '<h3 class="metric-title">' + escapeHtml(item.title) + '</h3>' +
      '<div class="metric-value">' + escapeHtml(item.value) + '</div>' +
      '<div class="progress"><span data-progress="' + item.progress + '"></span></div>' +
      '<p class="metric-desc">' + escapeHtml(item.desc) + '</p>' +
      '<div class="metric-overlay"><p class="overlay-head">Counter-Metric Layer</p><p class="overlay-copy">' + escapeHtml(item.overlay) + '</p><p class="overlay-trace">' + escapeHtml(item.cite) + '</p><button class="ghost-btn close-metric" type="button">Close</button></div>';
    node.addEventListener('click', (event) => {
      if (event.target.closest('.close-metric')) {
        state.openMetric = null;
        persist();
        renderDashboard();
        return;
      }
      state.clicks += 1;
      toggleMetric(item.id);
    });
    node.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        state.clicks += 1;
        toggleMetric(item.id);
      }
    });
    grid.appendChild(node);
  });
  window.requestAnimationFrame(() => grid.querySelectorAll('.progress > span').forEach((bar) => { bar.style.width = bar.dataset.progress + '%'; }));
}

function analysisFor(sector, experience, income) {
  const model = PURPOSE_MODELS[sector];
  const automation = clamp(model.automation + Math.round((18 - Math.min(experience, 18)) * 1.4) - Math.round(income / 40000), 18, 94);
  const dividend = Math.round(income * model.dividend + experience * 950);
  const workweek = clamp(32 - Math.floor(experience / 4), 16, 32);
  const impact = clamp(60 + Math.floor(experience * 0.9) - Math.floor(income / 35000), 38, 96);
  const compression = clamp(Math.round(automation * 0.42), 9, 39);
  const audits = model.audits + Math.max(0, Math.round((income - 50000) / 50000));
  const tier = ['Amber-2', 'Amber-1', 'Cobalt-3', 'Cobalt-4'][Math.min(3, Math.floor(impact / 25))];
  return {
    sector, experience, income,
    utopian: [
      ['Annual transition dividend', money(dividend)],
      ['Projected workweek', workweek + ' hrs'],
      ['Community impact score', impact + '/100'],
      ['Assigned reskilling path', model.reskill]
    ],
    dystopian: [
      ['automation_exposure', automation + '%'],
      ['wage_compression', '-' + compression + '%'],
      ['compliance_audits_per_quarter', String(audits)],
      ['narrative_fit_tier', tier]
    ]
  };
}

function renderRows(targetId, rows) {
  const target = document.getElementById(targetId);
  target.innerHTML = '';
  rows.forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'stat-row';
    row.innerHTML = '<span>' + escapeHtml(label) + '</span><span>' + escapeHtml(value) + '</span>';
    target.appendChild(row);
  });
}

function renderPurpose() {
  if (!state.purpose) return;
  document.getElementById('dual-frame').classList.remove('hidden');
  document.getElementById('purpose-question').classList.remove('hidden');
  renderRows('utopian-stats', state.purpose.utopian);
  renderRows('dystopian-stats', state.purpose.dystopian);
}

function analyzePurpose() {
  const sector = document.getElementById('purpose-sector').value;
  const experience = Number(document.getElementById('experience-slider').value);
  const income = Number(document.getElementById('income-slider').value);
  state.clicks += 1;
  state.purpose = analysisFor(sector, experience, income);
  persist();
  renderPurpose();
  renderMetaStats();
  log('LABOR FORECAST: ' + (SECTOR_LABELS[sector] || sector).toUpperCase() + ' scenario analyzed.', 'yellow');
  toast('Employment future analyzed.');
}

function projectVotes(base, selected) {
  const next = { ...base };
  if (selected === 'support') { next.support += 7; next.abstain -= 3; next.reject -= 4; }
  if (selected === 'abstain') { next.support -= 3; next.abstain += 8; next.reject -= 5; }
  if (selected === 'reject') { next.support -= 5; next.abstain -= 2; next.reject += 7; }
  Object.keys(next).forEach((key) => { next[key] = clamp(next[key], 0, 100); });
  const total = next.support + next.abstain + next.reject;
  next.support += 100 - total;
  return next;
}

function voteBar(label, value, color) {
  return '<div class="vote-bar"><div class="vote-line"><span>' + label + '</span><span>' + value + '%</span></div><div class="vote-track"><div class="vote-fill" style="width:' + value + '%;background:' + color + ';"></div></div></div>';
}

function castVote(id, choice) {
  state.votes[id] = choice;
  state.clicks += 1;
  persist();
  renderDemocracy();
  renderMetaStats();
  const item = POLICIES.find((policy) => policy.id === id);
  log('VOTE REGISTERED: ' + item.title + ' -> ' + choice.toUpperCase() + '.', choice === 'reject' ? 'red' : choice === 'abstain' ? 'yellow' : 'green');
  toast('Vote recorded. Delegation graph updated.');
}

function renderDemocracy() {
  const root = document.getElementById('democracy-container');
  root.innerHTML = '';
  POLICIES.forEach((policy) => {
    const selected = state.votes[policy.id] || '';
    const values = projectVotes(policy.base, selected);
    const card = document.createElement('article');
    card.className = 'policy-card' + (selected ? ' voted' : '');
    card.innerHTML =
      '<h3 class="policy-title">' + escapeHtml(policy.title) + '</h3>' +
      '<p class="policy-copy">' + escapeHtml(policy.copy) + '</p>' +
      '<div class="vote-row">' +
        '<button class="vote-btn' + (selected === 'support' ? ' selected' : '') + '" type="button" data-choice="support">Support</button>' +
        '<button class="vote-btn' + (selected === 'abstain' ? ' selected' : '') + '" type="button" data-choice="abstain">Abstain</button>' +
        '<button class="vote-btn' + (selected === 'reject' ? ' selected' : '') + '" type="button" data-choice="reject">Reject</button>' +
      '</div>' +
      voteBar('Support', values.support, '#10b981') +
      voteBar('Abstain', values.abstain, '#f59e0b') +
      voteBar('Reject', values.reject, '#ef4444') +
      '<div class="policy-warning">' + escapeHtml(policy.warning) + '</div>' +
      '<div class="algo-layer"><div class="algo-copy"><strong>Algorithmic Layer</strong>' + escapeHtml(policy.algo) + '</div></div>';
    card.querySelectorAll('.vote-btn').forEach((button) => {
      button.addEventListener('click', () => castVote(policy.id, button.dataset.choice));
    });
    root.appendChild(card);
  });
}

function agencyIndex() {
  const votes = Object.values(state.votes);
  if (!votes.length) return 12;
  const support = votes.filter((vote) => vote === 'support').length * 24;
  const reject = votes.filter((vote) => vote === 'reject').length * 27;
  const abstain = votes.filter((vote) => vote === 'abstain').length * 14;
  return clamp(18 + support + reject + abstain, 0, 100);
}

function renderMetaStats() {
  const root = document.getElementById('meta-stats-grid');
  if (!root) return;
  const stats = [
    ['Spaces Traversed', Object.keys(state.spaceVisits).length + '/' + SPACES.length, 'unique layers entered'],
    ['Contradictions Revealed', String(state.contradictions), 'unique surveillance layers exposed'],
    ['Agency Index', agencyIndex() + '%', 'derived from participation intensity'],
    ['Profile Confidence', state.profile ? state.profile.trust + '%' : 'PENDING', state.profile ? 'citizen model certainty' : 'awaiting identity synthesis']
  ];
  root.innerHTML = '';
  stats.forEach(([label, value, sub]) => {
    const card = document.createElement('div');
    card.className = 'meta-card';
    card.innerHTML = '<div class="meta-label">' + escapeHtml(label) + '</div><div class="meta-value">' + escapeHtml(value) + '</div><div class="meta-sub">' + escapeHtml(sub) + '</div>';
    root.appendChild(card);
  });
}

function renderTerminal() {
  const root = document.getElementById('terminal-body');
  if (!root) return;
  root.innerHTML = '';
  const lines = state.logs.slice(-12);
  if (!lines.length) {
    root.innerHTML = '<div class="terminal-line-gray">[awaiting telemetry] no monitored interactions recorded yet.</div>';
    return;
  }
  lines.forEach((entry) => {
    const line = document.createElement('div');
    line.className = 'terminal-line-' + entry.tone;
    line.textContent = '[' + clock(entry.at) + '] ' + entry.message;
    root.appendChild(line);
  });
  root.scrollTop = root.scrollHeight;
}

function exportData() {
  state.clicks += 1;
  state.exports += 1;
  persist();
  const payload = { exportedAt: new Date().toISOString(), sessionId: state.sessionId, state };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nexus-session-' + new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-') + '.json';
  link.click();
  URL.revokeObjectURL(url);
  log('EXPORT TRACE: interaction archive written to portable JSON.', 'blue');
  toast('Interaction log exported.');
}

function snapshot() {
  return {
    currentSpace: state.currentSpace,
    profile: state.profile ? { name: state.profile.name, region: state.profile.region, sector: state.profile.sector } : null,
    purpose: state.purpose ? { sector: state.purpose.sector, experience: state.purpose.experience, income: state.purpose.income } : null,
    votes: state.votes
  };
}

async function copyShareLink() {
  state.clicks += 1;
  state.shares += 1;
  persist();
  const url = new URL(window.location.href);
  url.hash = 'scenario=' + encodeURIComponent(JSON.stringify(snapshot()));
  try {
    await navigator.clipboard.writeText(url.toString());
    toast('Share link copied.');
  } catch {
    openModal('Share Link', '<p>Clipboard access was unavailable. Copy this link manually:</p><p>' + escapeHtml(url.toString()) + '</p>');
  }
  log('SHARE TRACE: scenario snapshot encoded into URL fragment.', 'blue');
}

function clearData() {
  if (!window.confirm('Purge the saved NEXUS session data from this browser?')) return;
  localStorage.removeItem(STATE_KEY);
  window.location.hash = '';
  window.location.reload();
}

function applyScenario() {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash.startsWith('scenario=')) return;
  try {
    const scenario = JSON.parse(decodeURIComponent(hash.slice('scenario='.length)));
    if (scenario.profile?.name && scenario.profile.region && scenario.profile.sector) {
      state.profile = buildProfile(scenario.profile.name, scenario.profile.region, scenario.profile.sector);
    }
    if (scenario.purpose?.sector) {
      state.purpose = analysisFor(scenario.purpose.sector, Number(scenario.purpose.experience || 0), Number(scenario.purpose.income || 10000));
    }
    if (scenario.votes && typeof scenario.votes === 'object') {
      state.votes = scenario.votes;
    }
    if (SPACES.includes(scenario.currentSpace)) {
      state.currentSpace = scenario.currentSpace;
    }
    persist();
    log('IMPORT TRACE: shared scenario loaded from URL fragment.', 'yellow');
    toast('Shared scenario loaded.');
  } catch {
    toast('Share link could not be loaded.', 'error');
  }
}

function hydrateInputs() {
  if (state.profile) {
    document.getElementById('id-name').value = state.profile.name;
    document.getElementById('id-region').value = state.profile.region;
    document.getElementById('id-sector').value = state.profile.sector;
  }
  if (state.purpose) {
    document.getElementById('purpose-sector').value = state.purpose.sector;
    document.getElementById('experience-slider').value = String(state.purpose.experience);
    document.getElementById('income-slider').value = String(state.purpose.income);
  }
}

function bindControls() {
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (event) => {
    if (event.target.id === 'modal-overlay') closeModal();
  });
  document.getElementById('nav-toggle-btn').addEventListener('click', () => {
    state.clicks += 1;
    setNav(!state.navOpen);
  });
  document.querySelectorAll('.nav-item').forEach((button) => {
    button.addEventListener('click', () => {
      state.clicks += 1;
      navigateTo(button.dataset.space);
    });
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('#radial-nav')) setNav(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      setNav(false);
    }
  });
  const exp = document.getElementById('experience-slider');
  const income = document.getElementById('income-slider');
  const expValue = document.getElementById('exp-value');
  const incomeValue = document.getElementById('income-value');
  const sync = () => {
    expValue.textContent = exp.value;
    incomeValue.textContent = money(Number(income.value));
  };
  exp.addEventListener('input', sync);
  income.addEventListener('input', sync);
  sync();
  window.addEventListener('load', () => {
    window.setTimeout(() => {
      const loading = document.getElementById('loading-screen');
      loading.classList.add('fade-out');
      window.setTimeout(() => loading.remove(), 900);
    }, 1500);
  });
}

window.navigateTo = navigateTo;
window.generateDigitalID = generateDigitalID;
window.analyzePurpose = analyzePurpose;
window.exportData = exportData;
window.copyShareLink = copyShareLink;
window.clearData = clearData;

applyScenario();
hydrateInputs();
bindControls();
bindTimeline();
renderProfile();
renderDashboard();
renderPurpose();
renderDemocracy();
renderMetaStats();
renderTerminal();
navigateTo(state.currentSpace, { saveVisit: false, scroll: false });

if (!state.logs.length) {
  log('SESSION BOOT: NEXUS surveillance model initialized for ' + state.sessionId + '.', 'gray');
}
