// Main Application Logic
let currentEditId = null;
let currentFilters = {};

// Initialize app
function init() {
    loadSampleData();
    showDashboard();
}

// Load sample data on first run
function loadSampleData() {
    if (hazardService.getAllHazards().length === 0) {
        const samples = [
            {
                pillar: 'OPE',
                rootCause: 'Brak procedury bezpieczeństwa dla operatorów',
                propagation: 'Pracownicy nie znają procedur, działają ad-hoc',
                externalEffect: 'Zagrożenie dla zdrowia i bezpieczeństwa personelu',
                initialFrequency: 'F3',
                severity: 'S2',
                mitigation: 'Opracować i wdrożyć procedury operacyjne, szkolenia',
                requiredSIL: 'SIL1',
                residualFrequency: 'F1',
                sracFlag: 'TAK',
                actionee: 'Jan Kowalski',
                status: 'OPEN',
                comments: 'Procedury w przygotowaniu'
            },
            {
                pillar: 'ENV',
                rootCause: 'Brak systemu oczyszczania emisji',
                propagation: 'Zwiększona emisja dwutlenku węgla',
                externalEffect: 'Zagrozenie dla środowiska naturalnego',
                initialFrequency: 'F2',
                severity: 'S3',
                mitigation: 'Zainstalować system filtracji i oczyszczania',
                requiredSIL: 'SIL2',
                residualFrequency: 'F1',
                sracFlag: 'NIE',
                actionee: 'Maria Nowak',
                status: 'IMPLEMENTED',
                verificationEvidence: 'Test nr 2024/06/001'
            },
            {
                pillar: 'HW/SW',
                rootCause: 'Oprogramowanie ma usterkę w obsłudze błędów',
                propagation: 'System awaryjnie przerywa pracę',
                externalEffect: 'Zagrożenie dla operacyjności',
                initialFrequency: 'F4',
                severity: 'S2',
                mitigation: 'Aktualizacja oprogramowania, patch bezpieczeństwa',
                requiredSIL: 'SIL1',
                residualFrequency: 'F2',
                sracFlag: 'TAK',
                actionee: 'Piotr Lewandowski',
                status: 'VERIFIED',
                verificationEvidence: 'Test nr 2024/06/002'
            }
        ];

        samples.forEach(s => hazardService.addHazard(s));
    }
}

// Show Dashboard
function showDashboard() {
    const stats = hazardService.getStatistics();

    let html = `
        <div class="dashboard">
            <div class="dashboard-header">
                <h2>📊 Hazard Log Dashboard</h2>
                <p>SPARK-X Risk Management System Overview</p>
            </div>

            <div class="stats-grid">
                <div class="stat-card total">
                    <h3>Total Hazards</h3>
                    <p class="stat-number">${stats.total}</p>
                </div>

                <div class="stat-card intolerable">
                    <h3>🔴 INTOLERABLE</h3>
                    <p class="stat-number">${stats.intolerable}</p>
                </div>

                <div class="stat-card undesirable">
                    <h3>🟠 UNDESIRABLE</h3>
                    <p class="stat-number">${stats.undesirable}</p>
                </div>

                <div class="stat-card tolerable">
                    <h3>🟡 TOLERABLE</h3>
                    <p class="stat-number">${stats.tolerable}</p>
                </div>

                <div class="stat-card negligible">
                    <h3>🟢 NEGLIGIBLE</h3>
                    <p class="stat-number">${stats.negligible}</p>
                </div>
            </div>

            <div class="status-section">
                <h3>Status Overview</h3>
                <div class="status-grid">
                    <div class="status-item">
                        <span class="status-label">🔵 OPEN</span>
                        <span class="status-count">${stats.open}</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">🔧 IMPLEMENTED</span>
                        <span class="status-count">${stats.implemented}</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">✓ VERIFIED</span>
                        <span class="status-count">${stats.verified}</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">✅ CLOSED</span>
                        <span class="status-count">${stats.closed}</span>
                    </div>
                </div>
            </div>

            <div class="additional-info">
                <h3>Additional Information</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <span>SRAC Flagged:</span>
                        <span class="info-value">${stats.sracCount}</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('app').innerHTML = html;
}

// Show Hazard List
function showList() {
    const hazards = hazardService.getAllHazards();

    let html = `
        <div class="list-container">
            <div class="list-header">
                <h2>📋 Hazard Log</h2>
                <button class="btn-primary" onclick="showAddForm()">➕ Add New Hazard</button>
            </div>

            <div class="filters-section">
                <input type="text" id="searchInput" placeholder="🔍 Search by ID, Root Cause, Actionee..." 
                       onkeyup="filterList()" class="search-input">
                
                <div class="filter-chips">
                    <select onchange="filterList()" id="filterStatus" class="filter-select">
                        <option value="">All Status</option>
                        <option value="OPEN">OPEN</option>
                        <option value="IMPLEMENTED">IMPLEMENTED</option>
                        <option value="VERIFIED">VERIFIED</option>
                        <option value="CLOSED">CLOSED</option>
                    </select>

                    <select onchange="filterList()" id="filterRisk" class="filter-select">
                        <option value="">All Risks</option>
                        <option value="INTOLERABLE">INTOLERABLE</option>
                        <option value="UNDESIRABLE">UNDESIRABLE</option>
                        <option value="TOLERABLE">TOLERABLE</option>
                        <option value="NEGLIGIBLE">NEGLIGIBLE</option>
                    </select>

                    <select onchange="filterList()" id="filterPillar" class="filter-select">
                        <option value="">All Pillars</option>
                        <option value="OPE">OPE</option>
                        <option value="ENV">ENV</option>
                        <option value="HF">HF</option>
                        <option value="INT">INT</option>
                        <option value="HW/SW">HW/SW</option>
                        <option value="CYBER">CYBER</option>
                    </select>
                </div>
            </div>

            <div class="table-wrapper">
                <table class="hazard-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Hazard ID</th>
                            <th>Pillar</th>
                            <th>Root Cause</th>
                            <th>Init. Risk</th>
                            <th>Status</th>
                            <th>Actionee</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    if (hazards.length === 0) {
        html += `
                        <tr class="empty-row">
                            <td colspan="8" style="text-align: center; padding: 30px;">
                                No hazards found. <button onclick="showAddForm()" class="link-btn">Create first hazard</button>
                            </td>
                        </tr>
        `;
    } else {
        hazards.forEach(h => {
            const riskStyle = getRiskStyle(h.initialRisk);
            html += `
                        <tr>
                            <td>${h.id}</td>
                            <td class="hazard-id">${h.hazardId}</td>
                            <td><span class="badge badge-pillar">${h.pillar}</span></td>
                            <td class="truncate" title="${h.rootCause}">${h.rootCause}</td>
                            <td><span style="${riskStyle}">${h.initialRisk}</span></td>
                            <td><span class="badge badge-${h.status.toLowerCase()}">${h.status}</span></td>
                            <td>${h.actionee || '-'}</td>
                            <td class="actions">
                                <button class="btn-icon" onclick="showEditForm(${h.id})" title="Edit">✏️</button>
                                <button class="btn-icon danger" onclick="deleteHazard(${h.id})" title="Delete">🗑️</button>
                            </td>
                        </tr>
            `;
        });
    }

    html += `
                    </tbody>
                </table>
            </div>
        </div>
    `;

    document.getElementById('app').innerHTML = html;
}

// Filter list based on search and filters
function filterList() {
    const search = document.getElementById('searchInput')?.value || '';
    const status = document.getElementById('filterStatus')?.value || '';
    const risk = document.getElementById('filterRisk')?.value || '';
    const pillar = document.getElementById('filterPillar')?.value || '';

    currentFilters = { search, status, risk, pillar };

    const filtered = hazardService.filterHazards(currentFilters);

    let html = `<div class="list-container">
        <div class="list-header">
            <h2>📋 Hazard Log</h2>
            <button class="btn-primary" onclick="showAddForm()">➕ Add New Hazard</button>
        </div>

        <div class="filters-section">
            <input type="text" id="searchInput" placeholder="🔍 Search..." 
                   value="${search}" onkeyup="filterList()" class="search-input">
            
            <div class="filter-chips">
                <select onchange="filterList()" id="filterStatus" class="filter-select" value="${status}">
                    <option value="">All Status</option>
                    <option value="OPEN" ${status === 'OPEN' ? 'selected' : ''}>OPEN</option>
                    <option value="IMPLEMENTED" ${status === 'IMPLEMENTED' ? 'selected' : ''}>IMPLEMENTED</option>
                    <option value="VERIFIED" ${status === 'VERIFIED' ? 'selected' : ''}>VERIFIED</option>
                    <option value="CLOSED" ${status === 'CLOSED' ? 'selected' : ''}>CLOSED</option>
                </select>

                <select onchange="filterList()" id="filterRisk" class="filter-select" value="${risk}">
                    <option value="">All Risks</option>
                    <option value="INTOLERABLE" ${risk === 'INTOLERABLE' ? 'selected' : ''}>INTOLERABLE</option>
                    <option value="UNDESIRABLE" ${risk === 'UNDESIRABLE' ? 'selected' : ''}>UNDESIRABLE</option>
                    <option value="TOLERABLE" ${risk === 'TOLERABLE' ? 'selected' : ''}>TOLERABLE</option>
                    <option value="NEGLIGIBLE" ${risk === 'NEGLIGIBLE' ? 'selected' : ''}>NEGLIGIBLE</option>
                </select>

                <select onchange="filterList()" id="filterPillar" class="filter-select" value="${pillar}">
                    <option value="">All Pillars</option>
                    <option value="OPE" ${pillar === 'OPE' ? 'selected' : ''}>OPE</option>
                    <option value="ENV" ${pillar === 'ENV' ? 'selected' : ''}>ENV</option>
                    <option value="HF" ${pillar === 'HF' ? 'selected' : ''}>HF</option>
                    <option value="INT" ${pillar === 'INT' ? 'selected' : ''}>INT</option>
                    <option value="HW/SW" ${pillar === 'HW/SW' ? 'selected' : ''}>HW/SW</option>
                    <option value="CYBER" ${pillar === 'CYBER' ? 'selected' : ''}>CYBER</option>
                </select>
            </div>
        </div>

        <div class="table-wrapper">
            <table class="hazard-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Hazard ID</th>
                        <th>Pillar</th>
                        <th>Root Cause</th>
                        <th>Init. Risk</th>
                        <th>Status</th>
                        <th>Actionee</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;

    if (filtered.length === 0) {
        html += `
                    <tr class="empty-row">
                        <td colspan="8" style="text-align: center; padding: 30px;">
                            No hazards match your filters
                        </td>
                    </tr>
        `;
    } else {
        filtered.forEach(h => {
            const riskStyle = getRiskStyle(h.initialRisk);
            html += `
                    <tr>
                        <td>${h.id}</td>
                        <td class="hazard-id">${h.hazardId}</td>
                        <td><span class="badge badge-pillar">${h.pillar}</span></td>
                        <td class="truncate" title="${h.rootCause}">${h.rootCause}</td>
                        <td><span style="${riskStyle}">${h.initialRisk}</span></td>
                        <td><span class="badge badge-${h.status.toLowerCase()}">${h.status}</span></td>
                        <td>${h.actionee || '-'}</td>
                        <td class="actions">
                            <button class="btn-icon" onclick="showEditForm(${h.id})" title="Edit">✏️</button>
                            <button class="btn-icon danger" onclick="deleteHazard(${h.id})" title="Delete">🗑️</button>
                        </td>
                    </tr>
            `;
        });
    }

    html += `
                </tbody>
            </table>
        </div>
    </div>`;

    document.getElementById('app').innerHTML = html;
}

// Show Add Form
function showAddForm() {
    currentEditId = null;
    showHazardForm(null);
}

// Show Edit Form
function showEditForm(id) {
    currentEditId = id;
    const hazard = hazardService.getHazard(id);
    showHazardForm(hazard);
}

// Show Hazard Form
function showHazardForm(hazard) {
    const isEdit = !!hazard;
    const title = isEdit ? `Edit Hazard: ${hazard.hazardId}` : 'Add New Hazard';

    let html = `
        <div class="form-container">
            <h2>${title}</h2>
            <form id="hazardForm" onsubmit="saveHazard(event)">
                <div class="form-sections">
                    <!-- Section A: Identification -->
                    <fieldset>
                        <legend>A. Metryka i Identyfikacja</legend>
                        
                        <div class="form-group">
                            <label>Hazard ID (auto-generated):</label>
                            <input type="text" value="${hazard?.hazardId || 'auto'}" disabled class="form-control-disabled">
                        </div>

                        <div class="form-group">
                            <label>Pillar: <span class="required">*</span></label>
                            <select name="pillar" required class="form-control">
                                <option value="">Select pillar...</option>
                                ${DICTIONARIES.pillar.map(p => `<option value="${p.value}" ${hazard?.pillar === p.value ? 'selected' : ''}>${p.label}</option>`).join('')}
                            </select>
                        </div>
                    </fieldset>

                    <!-- Section B: Hazard Scenario -->
                    <fieldset>
                        <legend>B. Scenariusz Wypadkowy</legend>
                        
                        <div class="form-group">
                            <label>Root Cause (Przyczyna pierwotna): <span class="required">*</span></label>
                            <textarea name="rootCause" required class="form-control" rows="3">${hazard?.rootCause || ''}</textarea>
                            <small>Describe the root cause of the hazard</small>
                        </div>

                        <div class="form-group">
                            <label>Propagation (Skutek lokalny/funkcjonalny): <span class="required">*</span></label>
                            <textarea name="propagation" required class="form-control" rows="3">${hazard?.propagation || ''}</textarea>
                            <small>How does this hazard propagate?</small>
                        </div>

                        <div class="form-group">
                            <label>External Effect (Skutek dla otoczenia): <span class="required">*</span></label>
                            <textarea name="externalEffect" required class="form-control" rows="3">${hazard?.externalEffect || ''}</textarea>
                            <small>Impact on external environment</small>
                        </div>
                    </fieldset>

                    <!-- Section C: Initial Risk Assessment -->
                    <fieldset>
                        <legend>C. Ryzyko Początkowe</legend>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label>Initial Frequency: <span class="required">*</span></label>
                                <select name="initialFrequency" required class="form-control" onchange="updateRiskDisplay()">
                                    <option value="">Select...</option>
                                    ${DICTIONARIES.frequency.map(f => `<option value="${f.value}" ${hazard?.initialFrequency === f.value ? 'selected' : ''}>${f.label}</option>`).join('')}
                                </select>
                            </div>

                            <div class="form-group">
                                <label>Severity: <span class="required">*</span></label>
                                <select name="severity" required class="form-control" onchange="updateRiskDisplay()">
                                    <option value="">Select...</option>
                                    ${DICTIONARIES.severity.map(s => `<option value="${s.value}" ${hazard?.severity === s.value ? 'selected' : ''}>${s.label}</option>`).join('')}
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label>Initial Risk (calculated): <span class="required">*</span></label>
                            <input type="text" id="initialRisk" value="${hazard?.initialRisk || ''}" disabled class="form-control-disabled">
                            <small style="color: #666;">Automatically calculated from Frequency and Severity</small>
                        </div>
                    </fieldset>

                    <!-- Section D: Mitigation -->
                    <fieldset>
                        <legend>D. Kontrola Zagrożenia i Mitygacja</legend>
                        
                        <div class="form-group">
                            <label>Mitigation (Działania zmniejszające ryzyko):</label>
                            <textarea name="mitigation" class="form-control" rows="3">${hazard?.mitigation || ''}</textarea>
                            <small>Required if Initial Risk is INTOLERABLE or UNDESIRABLE</small>
                        </div>

                        <div class="form-group">
                            <label>Required SIL:</label>
                            <select name="requiredSIL" class="form-control">
                                <option value="">Select...</option>
                                ${DICTIONARIES.sil.map(s => `<option value="${s.value}" ${hazard?.requiredSIL === s.value ? 'selected' : ''}>${s.label}</option>`).join('')}
                            </select>
                        </div>
                    </fieldset>

                    <!-- Section E: Residual Risk -->
                    <fieldset>
                        <legend>E. Ryzyko Resztkowe</legend>
                        
                        <div class="form-group">
                            <label>Residual Frequency (after mitigation):</label>
                            <select name="residualFrequency" class="form-control" onchange="updateRiskDisplay()">
                                <option value="">Select...</option>
                                ${DICTIONARIES.frequency.map(f => `<option value="${f.value}" ${hazard?.residualFrequency === f.value ? 'selected' : ''}>${f.label}</option>`).join('')}
                            </select>
                        </div>

                        <div class="form-group">
                            <label>Residual Risk (calculated):</label>
                            <input type="text" id="residualRisk" value="${hazard?.residualRisk || ''}" disabled class="form-control-disabled">
                            <small style="color: #666;">Automatically calculated</small>
                        </div>
                    </fieldset>

                    <!-- Section F: Responsibility & Status -->
                    <fieldset>
                        <legend>F. Śledzalność i Odpowiedzialność</legend>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label>SRAC Flag: <span class="required">*</span></label>
                                <select name="sracFlag" required class="form-control">
                                    <option value="">Select...</option>
                                    ${DICTIONARIES.srac.map(s => `<option value="${s.value}" ${hazard?.sracFlag === s.value ? 'selected' : ''}>${s.label}</option>`).join('')}
                                </select>
                            </div>

                            <div class="form-group">
                                <label>Actionee (Person responsible):</label>
                                <input type="text" name="actionee" class="form-control" value="${hazard?.actionee || ''}">
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label>Status: <span class="required">*</span></label>
                                <select name="status" required class="form-control">
                                    ${DICTIONARIES.status.map(st => `<option value="${st.value}" ${hazard?.status === st.value ? 'selected' : ''}>${st.label}</option>`).join('')}
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label>Verification Evidence:</label>
                            <input type="text" name="verificationEvidence" class="form-control" value="${hazard?.verificationEvidence || ''}">
                            <small>Test report number, reference, etc.</small>
                        </div>

                        <div class="form-group">
                            <label>Comments:</label>
                            <textarea name="comments" class="form-control" rows="2">${hazard?.comments || ''}</textarea>
                        </div>

                        <div class="form-group">
                            <label>Closure Justification:</label>
                            <textarea name="closureJustification" class="form-control" rows="2">${hazard?.closureJustification || ''}</textarea>
                            <small>Required if Required SIL = N/A</small>
                        </div>
                    </fieldset>
                </div>

                <div class="form-actions">
                    <button type="submit" class="btn-primary">💾 Save</button>
                    <button type="button" class="btn-secondary" onclick="showList()">Cancel</button>
                </div>
            </form>
        </div>
    `;

    document.getElementById('app').innerHTML = html;
}

// Update risk display
function updateRiskDisplay() {
    const form = document.getElementById('hazardForm');
    if (!form) return;

    const freq = form.elements['initialFrequency']?.value;
    const sev = form.elements['severity']?.value;
    const resFr = form.elements['residualFrequency']?.value;

    if (freq && sev) {
        const initialRisk = calculateInitialRisk(freq, sev);
        const initialRiskField = document.getElementById('initialRisk');
        if (initialRiskField) {
            initialRiskField.value = initialRisk;
            initialRiskField.style.backgroundColor = getRiskColor(initialRisk);
        }
    }

    if (resFr && sev) {
        const residualRisk = calculateResidualRisk(resFr, sev);
        const residualRiskField = document.getElementById('residualRisk');
        if (residualRiskField) {
            residualRiskField.value = residualRisk;
            residualRiskField.style.backgroundColor = getRiskColor(residualRisk);
        }
    }
}

// Save hazard
function saveHazard(event) {
    event.preventDefault();
    const form = event.target;

    const data = {
        pillar: form.elements['pillar'].value,
        rootCause: form.elements['rootCause'].value,
        propagation: form.elements['propagation'].value,
        externalEffect: form.elements['externalEffect'].value,
        initialFrequency: form.elements['initialFrequency'].value,
        severity: form.elements['severity'].value,
        mitigation: form.elements['mitigation'].value,
        requiredSIL: form.elements['requiredSIL'].value,
        residualFrequency: form.elements['residualFrequency'].value,
        sracFlag: form.elements['sracFlag'].value,
        actionee: form.elements['actionee'].value,
        status: form.elements['status'].value,
        verificationEvidence: form.elements['verificationEvidence'].value,
        comments: form.elements['comments'].value,
        closureJustification: form.elements['closureJustification'].value
    };

    if (currentEditId) {
        hazardService.updateHazard(currentEditId, data);
        alert('Hazard updated successfully!');
    } else {
        hazardService.addHazard(data);
        alert('Hazard created successfully!');
    }

    showList();
}

// Delete hazard
function deleteHazard(id) {
    if (confirm('Are you sure you want to delete this hazard?')) {
        hazardService.deleteHazard(id);
        alert('Hazard deleted successfully!');
        showList();
    }
}

// Export menu
function exportMenu() {
    const menu = document.getElementById('exportMenu');
    menu.classList.toggle('hidden');
}

function closeExportMenu() {
    document.getElementById('exportMenu').classList.add('hidden');
}

function exportToCSV() {
    const hazards = hazardService.getAllHazards();
    StorageService.downloadCSV(hazards, `hazard-log-${new Date().toISOString().split('T')[0]}.csv`);
    closeExportMenu();
}

function exportToJSON() {
    const hazards = hazardService.getAllHazards();
    StorageService.downloadJSON(hazards, `hazard-log-${new Date().toISOString().split('T')[0]}.json`);
    closeExportMenu();
}

// Settings
function toggleSettings() {
    document.getElementById('settingsPanel').classList.toggle('hidden');
}

function clearAllData() {
    StorageService.clearAll();
}

function editRiskMatrix() {
    alert('Risk Matrix editor - coming soon!');
}

function editDictionaries() {
    alert('Dictionaries editor - coming soon!');
}

function importData() {
    alert('Import data - coming soon!');
}

// Initialize on page load
window.addEventListener('load', init);
