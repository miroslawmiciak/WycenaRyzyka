// Dictionary Definitions
const DICTIONARIES = {
    pillar: [
        { value: 'OPE', label: 'OPE - Operacyjne' },
        { value: 'ENV', label: 'ENV - Środowiskowe' },
        { value: 'HF', label: 'HF - Czynnik ludzki' },
        { value: 'INT', label: 'INT - Integracja systemów' },
        { value: 'HW/SW', label: 'HW/SW - Sprzęt/Oprogramowanie' },
        { value: 'CYBER', label: 'CYBER - Cyberbezpieczeństwo' }
    ],
    frequency: [
        { value: 'F1', label: 'F1 - Bardzo rzadko' },
        { value: 'F2', label: 'F2 - Rzadko' },
        { value: 'F3', label: 'F3 - Czasami' },
        { value: 'F4', label: 'F4 - Często' },
        { value: 'F5', label: 'F5 - Bardzo często' },
        { value: 'F6', label: 'F6 - Permanentnie' }
    ],
    severity: [
        { value: 'S1', label: 'S1 - Niewielki' },
        { value: 'S2', label: 'S2 - Poważny' },
        { value: 'S3', label: 'S3 - Bardzo poważny' },
        { value: 'S4', label: 'S4 - Katastrofalny' }
    ],
    sil: [
        { value: 'SIL4', label: 'SIL 4' },
        { value: 'SIL3', label: 'SIL 3' },
        { value: 'SIL2', label: 'SIL 2' },
        { value: 'SIL1', label: 'SIL 1' },
        { value: 'BI', label: 'BI (Built-In)' },
        { value: 'N/A', label: 'N/A (Not Applicable)' }
    ],
    status: [
        { value: 'OPEN', label: 'Otwarte' },
        { value: 'IMPLEMENTED', label: 'Wdrożone' },
        { value: 'VERIFIED', label: 'Zweryfikowane' },
        { value: 'CLOSED', label: 'Zamknięte' }
    ],
    srac: [
        { value: 'TAK', label: 'TAK' },
        { value: 'NIE', label: 'NIE' }
    ]
};

// Get dictionary label by value
function getDictionaryLabel(type, value) {
    const dict = DICTIONARIES[type];
    if (!dict) return value;
    const item = dict.find(d => d.value === value);
    return item ? item.label : value;
}

// Get all values for a dictionary
function getDictionaryValues(type) {
    return DICTIONARIES[type] ? DICTIONARIES[type].map(d => d.value) : [];
}
