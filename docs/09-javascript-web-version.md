# 🚀 HAZARD LOG - JAVASCRIPT VERSION

Interaktywna aplikacja webowa (HTML + JavaScript) do zarządzania hazard logiem.

---

## 🎯 CO TO JEST?

Aplikacja webowa, którą otworzysz w przeglądarce, bez instalacji.

```
Zamiast Excel → Otwierasz stronę internetową
Zamiast SharePoint → Pracujesz lokalnie lub na serwerze
```

---

## ✨ MOŻLIWOŚCI

```
✅ Dodawanie/edycja zagrożeń
✅ Automatyczne wyliczanie ryzyka
✅ Formatowanie kolorowe
✅ Filtry i wyszukiwanie
✅ Export do CSV/JSON
✅ Lokalny zapis danych (Local Storage)
✅ Responsywny design (działa na telefonie)
✅ Bez logowania, bez IT
✅ Działa offline
```

---

## 🏗️ ARCHITEKTURA

```
html/
├── index.html          (struktura strony)
├── css/
│   └── style.css       (styling)
├── js/
│   ├── app.js          (główna logika)
│   ├── hazardService.js (obsługa danych)
│   ├── riskMatrix.js   (macierz ryzyka)
│   └── storage.js      (zapis danych)
└── data/
    └── sample-data.json (przykładowe dane)
```

---

## 🚀 SZYBKI START (2 MINUTY)

### **Opcja 1: Pobierz z GitHub i otwórz**

```bash
# Sklonuj repo
git clone https://github.com/miroslawmiciak/WycenaRyzyka.git
cd WycenaRyzyka/web

# Otwórz w przeglądarce
open index.html
# lub
firefox index.html
# lub
chrome index.html
```

### **Opcja 2: Otwórz online (bez pobrania)**

```
🌐 https://miroslawmiciak.github.io/WycenaRyzyka/web
```

---

## 📋 FUNKCJONALNOŚĆ

### **1. Lista zagrożeń**

```
┌────────────────────────────────────────────────────┐
│ 🔍 Szukaj...      🔽 Filtruj    ➕ Dodaj nowe     │
├────────────────────────────────────────────────────┤
│ ID │ Hazard ID │ Pillar │ Risk │ Status │ Akcje   │
├────────────────────────────────────────────────────┤
│ 1  │ HL-SSP-001 │ OPE   │🔴   │ OPEN   │ ✏️ 🗑️   │
│ 2  │ HL-SSP-002 │ ENV   │🟠   │ IMPL.. │ ✏️ 🗑️   │
│ 3  │ HL-SSP-003 │ HF    │🟡   │ VERIF. │ ✏️ 🗑️   │
└────────────────────────────────────────────────────┘
```

### **2. Formularz dodania/edycji**

```
┌─────────────────────────────────────────────┐
│ Dodaj zagrożenie                            │
├─────────────────────────────────────────────┤
│ Hazard ID:           [HL-SSP-004]          │ (auto)
│ Pillar:              [v OPE ▼]             │ (dropdown)
│ Root Cause:          [____________]        │
│ Propagation:         [____________]        │
│ External Effect:     [____________]        │
│ Initial Frequency:   [v F3 ▼]              │
│ Severity:            [v S2 ▼]              │
│ Initial Risk:        [🟠 UNDESIRABLE] (r/o)│
│ Mitigation:          [____________]        │
│ Required SIL:        [v SIL1 ▼]            │
│ Residual Frequency:  [v F1 ▼]              │
│ Residual Risk:       [🟡 TOLERABLE] (r/o)  │
│ SRAC Flag:           [v NIE ▼]             │
│ Actionee:            [____________]        │
│ Status:              [v OPEN ▼]            │
│ Verification Ev.:    [____________]        │
│ Comments:            [____________]        │
│                                             │
│       [Zapisz]  [Anuluj]                   │
└─────────────────────────────────────────────┘
```

### **3. Dashboard KPI**

```
┌─────────────────────────────────────────────┐
│ 📊 HAZARD LOG DASHBOARD                     │
├─────────────────────────────────────────────┤
│                                             │
│  Zagrożenia wg statusu:                    │
│  📂 OPEN: 5        🟢 VERIFIED: 2          │
│  🔧 IMPL: 3        ✅ CLOSED: 1            │
│                                             │
│  Zagrożenia wg ryzyka:                     │
│  🔴 INTOLERABLE: 2   🟠 UNDESIRABLE: 4    │
│  🟡 TOLERABLE: 3     🟢 NEGLIGIBLE: 2     │
│                                             │
│  SRAC Flagged: 6 / 12                      │
│                                             │
│  Wykresy (Charts):                         │
│  [📈 Pie Chart]    [📊 Bar Chart]          │
│                                             │
└─────────────────────────────────────────────┘
```

### **4. Filtry i wyszukiwanie**

```
Wyszukaj:  [_____________] 🔍

Filtry:
☑️ Status: OPEN  IMPLEMENTED  VERIFIED  CLOSED
☑️ Risk:   INTOLERABLE  UNDESIRABLE  TOLERABLE  NEGLIGIBLE
☑️ Pillar: OPE  ENV  HF  INT  HW/SW  CYBER
☑️ SRAC:   TAK  NIE
```

### **5. Eksport**

```
[📥 Pobierz CSV]  [📥 Pobierz JSON]  [🖨️ Drukuj]
```

---

## 💻 STRUKTURA KODU

### **index.html** (Struktura HTML)

```html
<!DOCTYPE html>
<html>
<head>
    <title>Hazard Log - Risk Management</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <!-- Navigation -->
    <nav class="navbar">
        <h1>🚨 Hazard Log Management</h1>
        <div class="nav-buttons">
            <button onclick="showDashboard()">📊 Dashboard</button>
            <button onclick="showList()">📋 List</button>
            <button onclick="exportData()">📥 Export</button>
        </div>
    </nav>

    <!-- Main Content -->
    <div id="app" class="container">
        <!-- Dynamic content loaded by JavaScript -->
    </div>

    <!-- Modals -->
    <div id="formModal" class="modal">
        <div class="modal-content">
            <span class="close">&times;</span>
            <form id="hazardForm">
                <!-- Form fields -->
            </form>
        </div>
    </div>

    <script src="js/riskMatrix.js"></script>
    <script src="js/storage.js"></script>
    <script src="js/hazardService.js"></script>
    <script src="js/app.js"></script>
</body>
</html>
```

---

## 📊 GŁÓWNE MODUŁY JAVASCRIPT

### **riskMatrix.js** (Logika macierzy ryzyka)

```javascript
// Risk Matrix Configuration
const RISK_MATRIX = {
    F1: { S1: 'TOLERABLE', S2: 'TOLERABLE', S3: 'UNDESIRABLE', S4: 'UNDESIRABLE' },
    F2: { S1: 'TOLERABLE', S2: 'UNDESIRABLE', S3: 'UNDESIRABLE', S4: 'INTOLERABLE' },
    F3: { S1: 'TOLERABLE', S2: 'UNDESIRABLE', S3: 'INTOLERABLE', S4: 'INTOLERABLE' },
    F4: { S1: 'UNDESIRABLE', S2: 'UNDESIRABLE', S3: 'INTOLERABLE', S4: 'INTOLERABLE' },
    F5: { S1: 'UNDESIRABLE', S2: 'INTOLERABLE', S3: 'INTOLERABLE', S4: 'INTOLERABLE' },
    F6: { S1: 'UNDESIRABLE', S2: 'INTOLERABLE', S3: 'INTOLERABLE', S4: 'INTOLERABLE' }
};

// Calculate risk based on Frequency and Severity
function calculateRisk(frequency, severity) {
    if (RISK_MATRIX[frequency] && RISK_MATRIX[frequency][severity]) {
        return RISK_MATRIX[frequency][severity];
    }
    return 'UNKNOWN';
}

// Color mapping
const RISK_COLORS = {
    'INTOLERABLE': '#C00000',    // Red
    'UNDESIRABLE': '#FFC000',    // Orange
    'TOLERABLE': '#FFFF00',      // Yellow
    'NEGLIGIBLE': '#92D050'      // Green
};

function getRiskColor(risk) {
    return RISK_COLORS[risk] || '#FFFFFF';
}
```

---

### **hazardService.js** (CRUD operacje)

```javascript
class HazardService {
    constructor() {
        this.hazards = StorageService.loadHazards();
        this.nextId = this.calculateNextId();
    }

    // Create
    addHazard(hazard) {
        const newHazard = {
            id: this.nextId++,
            hazardId: this.generateHazardId(),
            ...hazard,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.hazards.push(newHazard);
        StorageService.saveHazards(this.hazards);
        return newHazard;
    }

    // Read
    getHazard(id) {
        return this.hazards.find(h => h.id === id);
    }

    getAllHazards() {
        return this.hazards;
    }

    // Update
    updateHazard(id, updates) {
        const hazard = this.getHazard(id);
        if (hazard) {
            // Calculate Initial Risk if frequency or severity changed
            if (updates.initialFrequency || updates.severity) {
                const freq = updates.initialFrequency || hazard.initialFrequency;
                const sev = updates.severity || hazard.severity;
                updates.initialRisk = calculateRisk(freq, sev);
            }

            // Calculate Residual Risk if residual frequency changed
            if (updates.residualFrequency) {
                const sev = hazard.severity; // Severity doesn't change
                updates.residualRisk = calculateRisk(updates.residualFrequency, sev);
            }

            Object.assign(hazard, updates);
            hazard.updatedAt = new Date().toISOString();
            StorageService.saveHazards(this.hazards);
            return hazard;
        }
        return null;
    }

    // Delete
    deleteHazard(id) {
        this.hazards = this.hazards.filter(h => h.id !== id);
        StorageService.saveHazards(this.hazards);
    }

    // Filter
    filterHazards(filters) {
        return this.hazards.filter(h => {
            if (filters.status && h.status !== filters.status) return false;
            if (filters.risk && h.initialRisk !== filters.risk) return false;
            if (filters.pillar && h.pillar !== filters.pillar) return false;
            if (filters.srac && h.sracFlag !== filters.srac) return false;
            if (filters.search && !h.rootCause.toLowerCase().includes(filters.search.toLowerCase())) return false;
            return true;
        });
    }

    // Generate Hazard ID
    generateHazardId() {
        return `HL-SSP-${String(this.nextId).padStart(3, '0')}`;
    }

    calculateNextId() {
        if (this.hazards.length === 0) return 1;
        return Math.max(...this.hazards.map(h => h.id)) + 1;
    }
}
```

---

### **storage.js** (Zapis/odczyt danych)

```javascript
class StorageService {
    static STORAGE_KEY = 'hazard_log_data';

    static saveHazards(hazards) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(hazards));
    }

    static loadHazards() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    }

    static clearAll() {
        localStorage.removeItem(this.STORAGE_KEY);
    }

    static exportToCSV(hazards) {
        const headers = ['ID', 'Hazard ID', 'Pillar', 'Root Cause', 'Severity', 
                        'Initial Risk', 'Status', 'Actionee'];
        const csv = [
            headers.join(','),
            ...hazards.map(h => [
                h.id,
                h.hazardId,
                h.pillar,
                `"${h.rootCause}"`,
                h.severity,
                h.initialRisk,
                h.status,
                h.actionee
            ].join(','))
        ].join('\n');

        return csv;
    }

    static downloadCSV(hazards, filename = 'hazard-log.csv') {
        const csv = this.exportToCSV(hazards);
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
    }

    static downloadJSON(hazards, filename = 'hazard-log.json') {
        const json = JSON.stringify(hazards, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
    }
}
```

---

### **app.js** (UI logika)

```javascript
const hazardService = new HazardService();

// Initialize app
function init() {
    loadSampleData();
    showDashboard();
}

// Load sample data
function loadSampleData() {
    if (hazardService.getAllHazards().length === 0) {
        const samples = [
            {
                pillar: 'OPE',
                rootCause: 'Brak procedury bezpieczeństwa',
                propagation: 'Pracownik nie wie jak bezpiecznie pracować',
                externalEffect: 'Zagrożenie dla zdrowia',
                initialFrequency: 'F3',
                severity: 'S2',
                mitigation: 'Opracować procedurę',
                requiredSIL: 'SIL1',
                residualFrequency: 'F1',
                sracFlag: 'TAK',
                actionee: 'Jan Kowalski',
                status: 'OPEN'
            },
            // ... more samples
        ];
        samples.forEach(s => hazardService.addHazard(s));
    }
}

// Show Dashboard
function showDashboard() {
    const hazards = hazardService.getAllHazards();
    const stats = {
        total: hazards.length,
        open: hazards.filter(h => h.status === 'OPEN').length,
        implemented: hazards.filter(h => h.status === 'IMPLEMENTED').length,
        verified: hazards.filter(h => h.status === 'VERIFIED').length,
        closed: hazards.filter(h => h.status === 'CLOSED').length,
        intolerable: hazards.filter(h => h.initialRisk === 'INTOLERABLE').length,
        undesirable: hazards.filter(h => h.initialRisk === 'UNDESIRABLE').length,
    };

    document.getElementById('app').innerHTML = `
        <div class="dashboard">
            <h2>📊 Hazard Log Dashboard</h2>
            <div class="stats-grid">
                <div class="stat-card">
                    <h3>Total Hazards</h3>
                    <p class="big-number">${stats.total}</p>
                </div>
                <div class="stat-card">
                    <h3>🔴 INTOLERABLE</h3>
                    <p class="big-number red">${stats.intolerable}</p>
                </div>
                <div class="stat-card">
                    <h3>Status: OPEN</h3>
                    <p class="big-number">${stats.open}</p>
                </div>
                <div class="stat-card">
                    <h3>Status: CLOSED</h3>
                    <p class="big-number green">${stats.closed}</p>
                </div>
            </div>
        </div>
    `;
}

// Show List
function showList() {
    const hazards = hazardService.getAllHazards();
    let html = `
        <div class="list-container">
            <div class="list-controls">
                <input type="text" id="searchInput" placeholder="🔍 Search..." onkeyup="handleSearch()">
                <button onclick="showAddForm()">➕ Add Hazard</button>
            </div>
            <table class="hazard-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Hazard ID</th>
                        <th>Pillar</th>
                        <th>Risk</th>
                        <th>Status</th>
                        <th>Actionee</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
    `;

    hazards.forEach(h => {
        const riskColor = getRiskColor(h.initialRisk);
        html += `
            <tr>
                <td>${h.id}</td>
                <td>${h.hazardId}</td>
                <td>${h.pillar}</td>
                <td><span style="background-color: ${riskColor}; padding: 5px 10px; border-radius: 3px;">${h.initialRisk}</span></td>
                <td>${h.status}</td>
                <td>${h.actionee || '-'}</td>
                <td>
                    <button onclick="showEditForm(${h.id})">✏️</button>
                    <button onclick="deleteHazard(${h.id})">🗑️</button>
                </td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>
        </div>
    `;

    document.getElementById('app').innerHTML = html;
}

// Add/Edit Form
function showAddForm() {
    showForm(null);
}

function showEditForm(id) {
    showForm(id);
}

function showForm(id) {
    const hazard = id ? hazardService.getHazard(id) : null;

    let html = `
        <div class="form-container">
            <h2>${id ? 'Edit' : 'Add'} Hazard</h2>
            <form id="hazardForm" onsubmit="saveHazard(event, ${id})">
                <div class="form-group">
                    <label>Hazard ID:</label>
                    <input type="text" value="${hazard?.hazardId || 'auto-generated'}" disabled>
                </div>
                <div class="form-group">
                    <label>Pillar:</label>
                    <select name="pillar" required>
                        <option value="">Select...</option>
                        <option value="OPE" ${hazard?.pillar === 'OPE' ? 'selected' : ''}>OPE</option>
                        <option value="ENV" ${hazard?.pillar === 'ENV' ? 'selected' : ''}>ENV</option>
                        <option value="HF" ${hazard?.pillar === 'HF' ? 'selected' : ''}>HF</option>
                        <option value="INT" ${hazard?.pillar === 'INT' ? 'selected' : ''}>INT</option>
                        <option value="HW/SW" ${hazard?.pillar === 'HW/SW' ? 'selected' : ''}>HW/SW</option>
                        <option value="CYBER" ${hazard?.pillar === 'CYBER' ? 'selected' : ''}>CYBER</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Root Cause:</label>
                    <textarea name="rootCause" required>${hazard?.rootCause || ''}</textarea>
                </div>
                <div class="form-group">
                    <label>Initial Frequency:</label>
                    <select name="initialFrequency" onchange="updateRisk()" required>
                        <option value="">Select...</option>
                        <option value="F1" ${hazard?.initialFrequency === 'F1' ? 'selected' : ''}>F1</option>
                        <option value="F2" ${hazard?.initialFrequency === 'F2' ? 'selected' : ''}>F2</option>
                        <option value="F3" ${hazard?.initialFrequency === 'F3' ? 'selected' : ''}>F3</option>
                        <option value="F4" ${hazard?.initialFrequency === 'F4' ? 'selected' : ''}>F4</option>
                        <option value="F5" ${hazard?.initialFrequency === 'F5' ? 'selected' : ''}>F5</option>
                        <option value="F6" ${hazard?.initialFrequency === 'F6' ? 'selected' : ''}>F6</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Severity:</label>
                    <select name="severity" onchange="updateRisk()" required>
                        <option value="">Select...</option>
                        <option value="S1" ${hazard?.severity === 'S1' ? 'selected' : ''}>S1</option>
                        <option value="S2" ${hazard?.severity === 'S2' ? 'selected' : ''}>S2</option>
                        <option value="S3" ${hazard?.severity === 'S3' ? 'selected' : ''}>S3</option>
                        <option value="S4" ${hazard?.severity === 'S4' ? 'selected' : ''}>S4</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Initial Risk:</label>
                    <input type="text" id="initialRisk" value="${hazard?.initialRisk || ''}" disabled>
                </div>
                <div class="form-group">
                    <label>Status:</label>
                    <select name="status" required>
                        <option value="OPEN" ${hazard?.status === 'OPEN' ? 'selected' : ''}>OPEN</option>
                        <option value="IMPLEMENTED" ${hazard?.status === 'IMPLEMENTED' ? 'selected' : ''}>IMPLEMENTED</option>
                        <option value="VERIFIED" ${hazard?.status === 'VERIFIED' ? 'selected' : ''}>VERIFIED</option>
                        <option value="CLOSED" ${hazard?.status === 'CLOSED' ? 'selected' : ''}>CLOSED</option>
                    </select>
                </div>
                <button type="submit">Save</button>
                <button type="button" onclick="showList()">Cancel</button>
            </form>
        </div>
    `;

    document.getElementById('app').innerHTML = html;
}

function updateRisk() {
    const form = document.getElementById('hazardForm');
    const freq = form.elements['initialFrequency'].value;
    const sev = form.elements['severity'].value;
    const risk = calculateRisk(freq, sev);
    const riskField = document.getElementById('initialRisk');
    riskField.value = risk;
    riskField.style.backgroundColor = getRiskColor(risk);
}

function saveHazard(event, id) {
    event.preventDefault();
    const form = event.target;
    const data = {
        pillar: form.elements['pillar'].value,
        rootCause: form.elements['rootCause'].value,
        initialFrequency: form.elements['initialFrequency'].value,
        severity: form.elements['severity'].value,
        initialRisk: calculateRisk(form.elements['initialFrequency'].value, form.elements['severity'].value),
        status: form.elements['status'].value
    };

    if (id) {
        hazardService.updateHazard(id, data);
    } else {
        hazardService.addHazard(data);
    }

    showList();
}

function deleteHazard(id) {
    if (confirm('Are you sure?')) {
        hazardService.deleteHazard(id);
        showList();
    }
}

function exportData() {
    const hazards = hazardService.getAllHazards();
    StorageService.downloadCSV(hazards);
}

// Initialize on page load
window.onload = init;
```

---

## 🎨 CSS (style.css)

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f5f5f5;
}

.navbar {
    background-color: #2c3e50;
    color: white;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.nav-buttons button {
    margin-left: 10px;
    padding: 8px 16px;
    background-color: #3498db;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
}

.nav-buttons button:hover {
    background-color: #2980b9;
}

.container {
    max-width: 1200px;
    margin: 20px auto;
    padding: 20px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.dashboard {
    text-align: center;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.stat-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px;
    border-radius: 8px;
    text-align: center;
}

.big-number {
    font-size: 36px;
    font-weight: bold;
    margin-top: 10px;
}

.big-number.red {
    color: #ffcccc;
}

.big-number.green {
    color: #ccffcc;
}

.list-controls {
    margin-bottom: 20px;
    display: flex;
    gap: 10px;
}

.list-controls input {
    flex: 1;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
}

.list-controls button {
    padding: 10px 20px;
    background-color: #27ae60;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.list-controls button:hover {
    background-color: #229954;
}

.hazard-table {
    width: 100%;
    border-collapse: collapse;
}

.hazard-table th {
    background-color: #34495e;
    color: white;
    padding: 12px;
    text-align: left;
}

.hazard-table td {
    padding: 12px;
    border-bottom: 1px solid #ddd;
}

.hazard-table tr:hover {
    background-color: #f9f9f9;
}

.form-container {
    max-width: 600px;
}

.form-group {
    margin-bottom: 15px;
}

.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}

.form-group input,
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
}

.form-group textarea {
    resize: vertical;
    min-height: 80px;
}

.form-container button {
    padding: 10px 20px;
    margin-right: 10px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
}

.form-container button[type="submit"] {
    background-color: #27ae60;
    color: white;
}

.form-container button[type="submit"]:hover {
    background-color: #229954;
}

.form-container button[type="button"] {
    background-color: #95a5a6;
    color: white;
}

.form-container button[type="button"]:hover {
    background-color: #7f8c8d;
}
```

---

## 🚀 URUCHOMIENIE

```bash
# 1. Klonuj repo
git clone https://github.com/miroslawmiciak/WycenaRyzyka.git

# 2. Przejdź do folderu web
cd WycenaRyzyka/web

# 3. Uruchom prosty serwer (jeśli potrzebujesz)
python -m http.server 8000
# lub
npx http-server

# 4. Otwórz w przeglądarce
http://localhost:8000
```

---

## ✨ CECHY

- ✅ **Brak serwera** - działa offline
- ✅ **Brak bazy danych** - LocalStorage
- ✅ **Automatyczne wyliczanie ryzyka**
- ✅ **Export CSV/JSON**
- ✅ **Responsywny design**
- ✅ **Szybki i lekki**

---

## 🎯 NASTĘPNY KROK

Po testowaniu JavaScript wersji:
1. Dodaj Power Automate do SharePoint
2. Lub rozbuduj JavaScript z backendem (Node.js)
3. Lub wdróż na Azure

---

## 📞 PYTANIA?

Jeśli coś nie jasne - daj znać! 🚀
