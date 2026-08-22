const API_BASE = window.location.origin.includes('localhost') ? window.location.origin : 'http://localhost:3000';
const TOKEN_KEY = 'jwt_prototype_token';

let currentUser = null;
let selectedFarmId = null;
let selectedFarmVillageId = null;
let auditorGridData = [];

// ==========================================
// CORE API & TOKEN UTILITIES
// ==========================================

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
  currentUser = null;
  selectedFarmId = null;
  selectedFarmVillageId = null;
  auditorGridData = [];
}

function updateApiBanner(method, endpoint, status, data) {
  document.getElementById('api-last-endpoint').textContent = `${method} ${endpoint}`;
  const statusEl = document.getElementById('api-status-badge');
  const msgEl = document.getElementById('api-last-msg');

  statusEl.textContent = `HTTP ${status}`;
  statusEl.className = 'badge-status ' + (status >= 200 && status < 300 ? 'success' : 'error');

  if (typeof data === 'string') {
    msgEl.textContent = data;
  } else if (data && data.message) {
    msgEl.textContent = data.message;
  } else {
    msgEl.textContent = JSON.stringify(data);
  }
}

async function apiRequest(method, endpoint, body = null) {
  const url = `${API_BASE}${endpoint}`;
  const headers = {};
  if (body) {
    headers['Content-Type'] = 'application/json';
  }
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });

    let resData;
    const text = await res.text();
    try {
      resData = JSON.parse(text);
    } catch {
      resData = text;
    }

    updateApiBanner(method, endpoint, res.status, resData);
    return { status: res.status, data: resData };
  } catch (err) {
    updateApiBanner(method, endpoint, 'NET_ERR', { message: err.message });
    return { status: 0, error: err.message };
  }
}

// ==========================================
// AUTHENTICATION & SESSION ROUTING
// ==========================================

async function handleManualLogin() {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  if (!email || !password) {
    alert('Please enter both email and password.');
    return;
  }

  const res = await apiRequest('POST', '/api/auth/login', { email, password });
  if (res.status === 200 && res.data?.data?.token) {
    setToken(res.data.data.token);
    await checkSessionAndRoute();
  } else {
    alert(res.data?.message || 'Login failed.');
  }
}

async function quickLogin(email) {
  let res = await apiRequest('POST', '/api/auth/login', { email, password: 'password123' });
  if (res.status !== 200) {
    res = await apiRequest('POST', '/api/auth/login', { email, password: 'Password123!' });
  }
  if (res.status === 200 && res.data?.data?.token) {
    setToken(res.data.data.token);
    await checkSessionAndRoute();
  } else {
    alert(res.data?.message || 'Quick login failed.');
  }
}

async function checkSessionAndRoute() {
  const token = getToken();
  if (!token) {
    showView('view-login');
    document.getElementById('user-nav-status').style.display = 'none';
    return;
  }

  const res = await apiRequest('GET', '/api/auth/me');
  if (res.status === 200 && res.data?.data?.user) {
    currentUser = res.data.data.user;

    document.getElementById('nav-user-name').textContent = currentUser.name || currentUser.email;
    document.getElementById('nav-user-role').textContent = currentUser.role;
    
    let geoText = '';
    if (currentUser.role === 'VILLAGE_HEAD') {
      geoText = currentUser.village_id ? `Assigned Village ID: ${currentUser.village_id}` : 'No Assigned Village';
    } else if (currentUser.role === 'AUDITOR') {
      geoText = currentUser.district_id ? `Assigned District ID: ${currentUser.district_id}` : 'No Assigned District';
    } else {
      geoText = 'Platform Scope: Global';
    }
    document.getElementById('nav-geo-info').textContent = geoText;
    document.getElementById('user-nav-status').style.display = 'flex';

    // Role-based routing
    if (currentUser.role === 'VILLAGE_HEAD') {
      showView('view-village-head');
      loadVillageFarms();
      loadSchemesForView();
    } else if (currentUser.role === 'AUDITOR') {
      showView('view-auditor');
      loadAuditorGrid();
    } else if (currentUser.role === 'ADMIN') {
      showView('view-admin');
      loadAdminSchemes();
    } else {
      alert(`Role ${currentUser.role} does not have a dedicated interface.`);
      showView('view-login');
    }
  } else {
    handleLogout();
  }
}

function showView(viewId) {
  ['view-login', 'view-village-head', 'view-auditor', 'view-admin'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = (id === viewId) ? 'block' : 'none';
  });
}

function handleLogout() {
  removeToken();
  showView('view-login');
  document.getElementById('user-nav-status').style.display = 'none';
  updateApiBanner('LOCAL', 'logout', 200, { message: 'Logged out successfully.' });
}

// ==========================================
// VILLAGE HEAD WORKFLOW
// ==========================================

async function loadVillageFarms() {
  const res = await apiRequest('GET', '/api/farms');
  const tbody = document.getElementById('farms-tbody');
  tbody.innerHTML = '';

  if (res.status === 200 && Array.isArray(res.data?.data?.farms)) {
    const farms = res.data.data.farms;
    if (farms.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center">No farms registered in this village yet.</td></tr>';
      document.getElementById('vh-village-name').textContent = 'Assigned Village (0 Farms)';
      return;
    }

    if (farms[0].village_name) {
      document.getElementById('vh-village-name').textContent = `${farms[0].village_name} (ID: ${farms[0].village_id})`;
      selectedFarmVillageId = farms[0].village_id;
    }

    farms.forEach(f => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>#${f.farm_id}</strong></td>
        <td>${escapeHtml(f.name)}</td>
        <td>${escapeHtml(f.owner_name || '-')}</td>
        <td>${f.total_land_area_hectares} ha</td>
        <td>
          <button onclick="selectFarm(${f.farm_id}, '${escapeHtml(f.name)}', ${f.village_id || 1})" class="btn-small btn-primary">
            View Records
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } else {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Error loading farms: ${res.data?.message || 'Unauthorized'}</td></tr>`;
  }
}

async function handleCreateFarm() {
  if (!currentUser?.village_id) {
    alert('Your account is not assigned to a village in the database. Cannot create farm.');
    return;
  }

  const name = document.getElementById('new-farm-name').value.trim();
  const owner_name = document.getElementById('new-farm-owner').value.trim();
  const total_land_area_hectares = parseFloat(document.getElementById('new-farm-area').value);

  if (!name || isNaN(total_land_area_hectares) || total_land_area_hectares <= 0) {
    alert('Please enter a valid Farm Name and positive Land Area.');
    return;
  }

  const res = await apiRequest('POST', '/api/farms', {
    name,
    owner_name: owner_name || null,
    village_id: currentUser.village_id,
    total_land_area_hectares
  });

  if (res.status === 201) {
    document.getElementById('new-farm-name').value = '';
    document.getElementById('new-farm-owner').value = '';
    document.getElementById('new-farm-area').value = '';
    await loadVillageFarms();
  } else {
    alert(`Failed to create farm: ${res.data?.message || 'Unknown error'}`);
  }
}

async function selectFarm(farmId, farmName, villageId = 1) {
  selectedFarmId = farmId;
  selectedFarmVillageId = villageId;
  document.getElementById('selected-farm-title').textContent = `${farmName} (#${farmId})`;
  document.getElementById('no-farm-selected-msg').style.display = 'none';
  document.getElementById('records-content').style.display = 'block';

  // Load crop records and audits concurrently
  const [recRes, auditRes] = await Promise.all([
    apiRequest('GET', `/api/farms/${farmId}/crop-records`),
    apiRequest('GET', '/api/audits')
  ]);

  const tbody = document.getElementById('crop-records-tbody');
  tbody.innerHTML = '';

  if (recRes.status === 200 && Array.isArray(recRes.data?.data?.records)) {
    const records = recRes.data.data.records;
    const audits = (auditRes.status === 200 && Array.isArray(auditRes.data?.data?.audits)) ? auditRes.data.data.audits : [];

    if (records.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" class="text-center">No seasonal crop records for this farm yet.</td></tr>';
      return;
    }

    records.forEach(r => {
      // Find audit matching this crop record
      const matchingAudit = audits.find(a => a.record_id === r.record_id);
      let statusBadge = '<span class="status-badge un-audited">Not Yet Audited</span>';

      if (matchingAudit) {
        if (matchingAudit.adoption_status === 'ADOPTED') {
          statusBadge = '<span class="status-badge adopted">✓ ADOPTED</span>';
        } else if (matchingAudit.adoption_status === 'NOT_ADOPTED') {
          statusBadge = '<span class="status-badge not-adopted">✗ NOT ADOPTED</span>';
        } else {
          statusBadge = '<span class="status-badge pending">⏳ PENDING</span>';
        }
      }

      const cropName = r.crop_name || `Crop ${r.crop_id}`;
      const methodName = r.current_irrigation_method_name || `Method ${r.current_irrigation_method_id}`;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${escapeHtml(r.agricultural_year)}</td>
        <td>${escapeHtml(r.season_name || `Season ${r.season_id}`)}</td>
        <td><strong>${escapeHtml(cropName)}</strong></td>
        <td>${r.cultivated_area_hectares} ha</td>
        <td>${escapeHtml(methodName)}</td>
        <td>${statusBadge}</td>
        <td>
          <button onclick="openRecommendationForRecord('${escapeHtml(cropName)}', '${escapeHtml(methodName)}')" class="btn-advisory">
            💡 AI Advisory
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } else {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted">Error loading records: ${recRes.data?.message || 'Unknown error'}</td></tr>`;
  }
}

async function handleCreateCropRecord() {
  if (!selectedFarmId) {
    alert('Please select a farm first.');
    return;
  }

  const season_id = parseInt(document.getElementById('new-rec-season').value, 10);
  const agricultural_year = document.getElementById('new-rec-year').value.trim();
  const crop_id = parseInt(document.getElementById('new-rec-crop').value, 10);
  const cultivated_area_hectares = parseFloat(document.getElementById('new-rec-area').value);
  const current_irrigation_method_id = parseInt(document.getElementById('new-rec-method').value, 10);

  if (!agricultural_year || isNaN(cultivated_area_hectares) || cultivated_area_hectares <= 0) {
    alert('Please provide a valid Agricultural Year and positive Cultivated Area.');
    return;
  }

  const res = await apiRequest('POST', `/api/farms/${selectedFarmId}/crop-records`, {
    season_id,
    agricultural_year,
    crop_id,
    cultivated_area_hectares,
    current_irrigation_method_id
  });

  if (res.status === 201) {
    const farmTitle = document.getElementById('selected-farm-title').textContent;
    await selectFarm(selectedFarmId, farmTitle, selectedFarmVillageId);
  } else {
    alert(`Failed to add crop record: ${res.data?.message || 'Conflict or error'}`);
  }
}

// ==========================================
// RECOMMENDATION ENGINE INTEGRATION
// ==========================================

async function openRecommendationForRecord(cropName, currentMethodName) {
  const villageId = currentUser?.village_id || selectedFarmVillageId || '070001';
  await requestAndRenderRecommendation(villageId, cropName, currentMethodName);
}

async function runDirectRecommendation() {
  const cropName = document.getElementById('rec-sim-crop').value;
  const currentPractice = document.getElementById('rec-sim-practice').value;
  const villageId = currentUser?.village_id || '070001';
  await requestAndRenderRecommendation(villageId, cropName, currentPractice);
}

async function runMLPrediction() {
  const payload = {
    District: document.getElementById('ml-test-district').value,
    Tehsil: document.getElementById('ml-test-tehsil').value,
    Block: document.getElementById('ml-test-block').value,
    Station: document.getElementById('ml-test-station').value,
    Latitude: parseFloat(document.getElementById('ml-test-lat').value),
    Longitude: parseFloat(document.getElementById('ml-test-lon').value),
    Year: parseInt(document.getElementById('ml-test-year').value, 10),
    Month: parseInt(document.getElementById('ml-test-month').value, 10)
  };

  const res = await apiRequest('POST', '/api/ml/predict', payload);
  const resultDiv = document.getElementById('ml-test-result');
  const valSpan = document.getElementById('ml-test-val');

  resultDiv.style.display = 'block';
  if (res.status === 200 && res.data?.predicted_gwl_meters !== undefined) {
    valSpan.innerHTML = `<span style="color: #15803d; font-weight: bold;">${res.data.predicted_gwl_meters.toFixed(2)} meters</span>`;
  } else {
    valSpan.innerHTML = `<span style="color: #b91c1c;">Error: ${res.data?.message || res.error || 'Unknown error'}</span>`;
  }
}

async function requestAndRenderRecommendation(villageId, cropName, currentPracticeName) {
  const modal = document.getElementById('rec-modal');
  const loadingEl = document.getElementById('rec-modal-loading');
  const bodyEl = document.getElementById('rec-modal-body');

  modal.style.display = 'flex';
  loadingEl.style.display = 'block';
  bodyEl.style.display = 'none';

  const res = await apiRequest('POST', '/api/recommendations', {
    villageId: String(villageId),
    cropName,
    currentPracticeName
  });

  loadingEl.style.display = 'none';
  bodyEl.style.display = 'block';

  if (res.status === 200 && res.data?.data) {
    const r = res.data.data;

    // Badges & Action
    const actionBadge = document.getElementById('rec-action-badge');
    actionBadge.textContent = r.actionRequired ? r.actionRequired.replace(/_/g, ' ') : 'RECOMMENDATION';
    actionBadge.className = 'status-badge ' + (r.actionRequired === 'CHANGE_RECOMMENDED' ? 'adopted' : 'pending');

    const gwBadge = document.getElementById('rec-gw-badge');
    gwBadge.textContent = `GW STATUS: ${r.groundwaterStatus || 'ALERT'}`;
    gwBadge.className = 'status-badge ' + (r.groundwaterStatus === 'CRITICAL' || r.groundwaterStatus === 'HIGH' ? 'not-adopted' : 'adopted');

    // Title / Transition
    document.getElementById('rec-current-text').textContent = r.currentPractice || currentPracticeName || 'Flood';
    document.getElementById('rec-recommended-text').textContent = r.recommendedPractice?.name || 'Drip Irrigation';

    // Savings
    document.getElementById('rec-water-saved-pct').textContent = `${r.waterSavingsPercentage || 0}%`;
    document.getElementById('rec-water-saved-vol').textContent = `${r.estimatedWaterSavedM3PerHa || 0} m³/ha`;
    document.getElementById('rec-energy-saved-pct').textContent = `${r.energySavedPercentage || 0}%`;

    // Diagnostics
    document.getElementById('diag-gw-val').textContent = `${r.diagnostics?.groundwaterLevelMeters || 10.5} m bgl`;
    document.getElementById('diag-gw-trend').textContent = `Trend: ${r.diagnostics?.groundwaterTrend || 'DECLINING'}`;

    document.getElementById('diag-weather-val').textContent = `Rain: ${r.diagnostics?.rainfallRecentMm || 0}mm (Fcst: ${r.diagnostics?.rainfallForecastMm || 0}mm)`;
    document.getElementById('diag-weather-temp').textContent = `Temp: ${r.diagnostics?.temperature || 28}°C | ET₀: ${r.diagnostics?.et0 || 4.2} mm/d`;

    document.getElementById('diag-soil-type').textContent = r.diagnostics?.soilType || 'Loamy Alluvium';
    document.getElementById('diag-soil-texture').textContent = `Texture: ${r.diagnostics?.soilTexture || 'Medium'}`;

    // Reasons List
    const reasonsList = document.getElementById('rec-reasons-list');
    reasonsList.innerHTML = '';
    if (Array.isArray(r.reasons)) {
      r.reasons.forEach(reason => {
        const li = document.createElement('li');
        li.textContent = reason;
        reasonsList.appendChild(li);
      });
    }
  } else {
    alert(`Failed to fetch recommendation: ${res.data?.message || 'Error occurred'}`);
    closeRecModal();
  }
}

function closeRecModal() {
  document.getElementById('rec-modal').style.display = 'none';
}

async function loadSchemesForView() {
  const res = await apiRequest('GET', '/api/schemes');
  const container = document.getElementById('vh-schemes-container');
  container.innerHTML = '';

  if (res.status === 200 && Array.isArray(res.data?.data?.schemes)) {
    const schemes = res.data.data.schemes;
    if (schemes.length === 0) {
      container.innerHTML = '<p class="text-muted">No government schemes cataloged in database.</p>';
      return;
    }

    schemes.forEach(s => {
      const card = document.createElement('div');
      card.className = 'scheme-card';
      card.innerHTML = `
        <h5>${escapeHtml(s.name)}</h5>
        <span class="scheme-level-badge">${escapeHtml(s.government_level || 'STATE')} INITIATIVE</span>
        <p><strong>Benefit:</strong> ${escapeHtml(s.benefit_description || s.description)}</p>
        <p><strong>Eligibility:</strong> ${escapeHtml(s.eligibility || 'Agricultural holdings meeting criteria')}</p>
        <p><strong>Application:</strong> ${escapeHtml(s.application_information || 'Apply via state agriculture department')}</p>
        ${s.external_link ? `<a href="${escapeHtml(s.external_link)}" target="_blank" class="btn-small btn-secondary" style="display:inline-block;text-decoration:none;">Official Portal ↗</a>` : ''}
      `;
      container.appendChild(card);
    });
  }
}

// ==========================================
// AUDITOR WORKFLOW & VERIFICATION
// ==========================================

async function loadAuditorGrid() {
  const res = await apiRequest('GET', '/api/audits');
  const tbody = document.getElementById('auditor-grid-tbody');
  tbody.innerHTML = '';

  if (res.status === 200 && Array.isArray(res.data?.data?.audits)) {
    auditorGridData = res.data.data.audits;
    if (auditorGridData.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" class="text-center">No seasonal crop records found in your assigned district. Add crop records in Village Head dashboard to verify them here.</td></tr>';
      return;
    }

    if (auditorGridData[0].district_name) {
      document.getElementById('auditor-district-name').textContent = `${auditorGridData[0].district_name} (District ID: ${auditorGridData[0].district_id})`;
    }

    auditorGridData.forEach(a => {
      let badge = '<span class="status-badge un-audited">Not Yet Audited</span>';
      let actionText = 'Record Audit';

      if (a.adoption_status === 'ADOPTED') {
        badge = '<span class="status-badge adopted">✓ Adoption Verified</span>';
        actionText = 'Update Audit';
      } else if (a.adoption_status === 'NOT_ADOPTED') {
        badge = '<span class="status-badge not-adopted">✗ Not Adopted</span>';
        actionText = 'Update Audit';
      } else if (a.adoption_status === 'PENDING') {
        badge = '<span class="status-badge pending">⏳ Pending Audit</span>';
        actionText = 'Update Audit';
      }

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>#${a.record_id}</strong></td>
        <td>${escapeHtml(a.farm_name || `Farm ${a.farm_id}`)}</td>
        <td>${escapeHtml(a.village_name || `Village ${a.village_id}`)}</td>
        <td>${escapeHtml(a.agricultural_year || '2026')}</td>
        <td>${escapeHtml(a.crop_name || 'Crop Record')}</td>
        <td>${escapeHtml(a.current_irrigation_method_name || '-')}</td>
        <td>${escapeHtml(a.actual_irrigation_method_name || '-')}</td>
        <td>${badge}</td>
        <td>
          <button onclick="openAuditModal(${a.record_id})" class="btn-small btn-verify">
            ${actionText}
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } else {
    tbody.innerHTML = `<tr><td colspan="9" class="text-center text-muted">Error loading audits: ${res.data?.message || 'Unauthorized'}</td></tr>`;
  }
}

function openAuditModal(recordId) {
  const item = auditorGridData.find(a => a.record_id === recordId);
  if (!item) return;

  document.getElementById('modal-audit-id').value = item.audit_id || '';
  document.getElementById('modal-audit-record-id').value = item.record_id;
  document.getElementById('modal-audit-farm').textContent = item.farm_name || `Farm #${item.farm_id}`;
  document.getElementById('modal-audit-village').textContent = item.village_name || `Village #${item.village_id}`;
  document.getElementById('modal-audit-season').textContent = `${item.season_name || ''} (${item.agricultural_year || '2026'})`;
  document.getElementById('modal-audit-crop').textContent = `${item.crop_name || 'Crop'} (Current: ${item.current_irrigation_method_name || 'Flood'})`;

  document.getElementById('modal-audit-method').value = item.actual_irrigation_method_id || '2';
  
  // Set adoption radio
  const adoptionRadios = document.getElementsByName('adoption_radio');
  const currentStatus = (item.adoption_status && item.adoption_status !== 'UNAUDITED') ? item.adoption_status : 'ADOPTED';
  for (const radio of adoptionRadios) {
    radio.checked = (radio.value === currentStatus);
  }

  document.getElementById('modal-audit-date').value = item.audit_date ? item.audit_date.split('T')[0] : new Date().toISOString().split('T')[0];
  document.getElementById('modal-audit-notes').value = item.notes || '';

  document.getElementById('audit-modal').style.display = 'flex';
}

function closeAuditModal() {
  document.getElementById('audit-modal').style.display = 'none';
}

async function saveAuditVerification() {
  const auditId = document.getElementById('modal-audit-id').value;
  const record_id = parseInt(document.getElementById('modal-audit-record-id').value, 10);
  const actual_irrigation_method_id = parseInt(document.getElementById('modal-audit-method').value, 10);
  
  let adoption_status = 'ADOPTED';
  const adoptionRadios = document.getElementsByName('adoption_radio');
  for (const radio of adoptionRadios) {
    if (radio.checked) {
      adoption_status = radio.value;
      break;
    }
  }

  const audit_date = document.getElementById('modal-audit-date').value || new Date().toISOString().split('T')[0];
  const notes = document.getElementById('modal-audit-notes').value.trim();

  const payload = {
    record_id,
    actual_irrigation_method_id,
    adoption_status,
    audit_date,
    notes: notes || `Field audit: ${adoption_status}`
  };

  let res;
  if (auditId) {
    res = await apiRequest('PUT', `/api/audits/${auditId}`, payload);
  } else {
    res = await apiRequest('POST', '/api/audits', payload);
  }

  if (res.status === 200 || res.status === 201) {
    closeAuditModal();
    await loadAuditorGrid();
  } else {
    alert(`Audit submission failed: ${res.data?.message || 'Error'}`);
  }
}

// ==========================================
// ADMIN SCHEME MANAGEMENT WORKFLOW
// ==========================================

let adminSchemesList = [];

async function loadAdminSchemes() {
  const res = await apiRequest('GET', '/api/schemes');
  const tbody = document.getElementById('admin-schemes-tbody');
  tbody.innerHTML = '';

  if (res.status === 200 && Array.isArray(res.data?.data?.schemes)) {
    adminSchemesList = res.data.data.schemes;
    if (adminSchemesList.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center">No government schemes in database. Click "+ Add New Scheme" to create one.</td></tr>';
      return;
    }

    adminSchemesList.forEach(s => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>#${s.scheme_id}</strong></td>
        <td><strong>${escapeHtml(s.name)}</strong></td>
        <td><span class="scheme-level-badge">${escapeHtml(s.government_level || 'STATE')}</span></td>
        <td>${escapeHtml(s.benefit_description || s.description)}</td>
        <td>${s.external_link ? `<a href="${escapeHtml(s.external_link)}" target="_blank">Portal Link</a>` : '-'}</td>
        <td>
          <button onclick="openSchemeModal('edit', ${s.scheme_id})" class="btn-small btn-secondary">Edit</button>
          <button onclick="handleDeleteScheme(${s.scheme_id}, '${escapeHtml(s.name)}')" class="btn-small btn-danger">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } else {
    tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Error loading schemes: ${res.data?.message || 'Unauthorized'}</td></tr>`;
  }
}

function openSchemeModal(mode, schemeId = null) {
  const modal = document.getElementById('scheme-modal');
  const title = document.getElementById('scheme-modal-title');
  const idInput = document.getElementById('modal-scheme-id');

  if (mode === 'create') {
    title.textContent = '+ Add New Government Scheme';
    idInput.value = '';
    document.getElementById('modal-scheme-name').value = '';
    document.getElementById('modal-scheme-desc').value = '';
    document.getElementById('modal-scheme-level').value = 'STATE';
    document.getElementById('modal-scheme-link').value = '';
    document.getElementById('modal-scheme-benefit').value = '';
    document.getElementById('modal-scheme-eligibility').value = '';
    document.getElementById('modal-scheme-appinfo').value = '';
  } else {
    title.textContent = 'Edit Government Scheme';
    idInput.value = schemeId;
    const scheme = adminSchemesList.find(s => s.scheme_id === schemeId);
    if (scheme) {
      document.getElementById('modal-scheme-name').value = scheme.name || '';
      document.getElementById('modal-scheme-desc').value = scheme.description || '';
      document.getElementById('modal-scheme-level').value = scheme.government_level || 'STATE';
      document.getElementById('modal-scheme-link').value = scheme.external_link || '';
      document.getElementById('modal-scheme-benefit').value = scheme.benefit_description || '';
      document.getElementById('modal-scheme-eligibility').value = scheme.eligibility || '';
      document.getElementById('modal-scheme-appinfo').value = scheme.application_information || '';
    }
  }

  modal.style.display = 'flex';
}

function closeSchemeModal() {
  document.getElementById('scheme-modal').style.display = 'none';
}

async function saveSchemeModal() {
  const schemeId = document.getElementById('modal-scheme-id').value;
  const name = document.getElementById('modal-scheme-name').value.trim();
  const description = document.getElementById('modal-scheme-desc').value.trim();
  const government_level = document.getElementById('modal-scheme-level').value;
  const external_link = document.getElementById('modal-scheme-link').value.trim();
  const benefit_description = document.getElementById('modal-scheme-benefit').value.trim();
  const eligibility = document.getElementById('modal-scheme-eligibility').value.trim();
  const application_information = document.getElementById('modal-scheme-appinfo').value.trim();

  if (!name || !description) {
    alert('Scheme Name and Description are required.');
    return;
  }

  const payload = {
    name,
    description,
    government_level,
    benefit_description: benefit_description || null,
    eligibility: eligibility || null,
    application_information: application_information || null,
    external_link: external_link || null
  };

  let res;
  if (!schemeId) {
    res = await apiRequest('POST', '/api/schemes', payload);
  } else {
    res = await apiRequest('PUT', `/api/schemes/${schemeId}`, payload);
  }

  if (res.status === 200 || res.status === 201) {
    closeSchemeModal();
    await loadAdminSchemes();
  } else {
    alert(`Failed to save scheme: ${res.data?.message || 'Error'}`);
  }
}

async function handleDeleteScheme(schemeId, schemeName) {
  if (!confirm(`Are you sure you want to delete scheme "${schemeName}" (#${schemeId})?`)) {
    return;
  }

  const res = await apiRequest('DELETE', `/api/schemes/${schemeId}`);
  if (res.status === 200) {
    await loadAdminSchemes();
  } else {
    alert(`Failed to delete scheme: ${res.data?.message || 'Error'}`);
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Auto-check session on DOM load
window.addEventListener('DOMContentLoaded', () => {
  checkSessionAndRoute();
});
