// Risk Matrix Configuration
const RISK_MATRIX = {
    F1: { S1: 'TOLERABLE', S2: 'TOLERABLE', S3: 'UNDESIRABLE', S4: 'UNDESIRABLE' },
    F2: { S1: 'TOLERABLE', S2: 'UNDESIRABLE', S3: 'UNDESIRABLE', S4: 'INTOLERABLE' },
    F3: { S1: 'TOLERABLE', S2: 'UNDESIRABLE', S3: 'INTOLERABLE', S4: 'INTOLERABLE' },
    F4: { S1: 'UNDESIRABLE', S2: 'UNDESIRABLE', S3: 'INTOLERABLE', S4: 'INTOLERABLE' },
    F5: { S1: 'UNDESIRABLE', S2: 'INTOLERABLE', S3: 'INTOLERABLE', S4: 'INTOLERABLE' },
    F6: { S1: 'UNDESIRABLE', S2: 'INTOLERABLE', S3: 'INTOLERABLE', S4: 'INTOLERABLE' }
};

// Risk Colors
const RISK_COLORS = {
    'INTOLERABLE': '#C00000',    // Red
    'UNDESIRABLE': '#FFC000',    // Orange
    'TOLERABLE': '#FFFF00',      // Yellow
    'NEGLIGIBLE': '#92D050'      // Green
};

// Calculate Initial Risk based on Frequency and Severity
function calculateInitialRisk(frequency, severity) {
    if (RISK_MATRIX[frequency] && RISK_MATRIX[frequency][severity]) {
        return RISK_MATRIX[frequency][severity];
    }
    return 'UNKNOWN';
}

// Calculate Residual Risk (Severity stays same, Frequency can change)
function calculateResidualRisk(residualFrequency, severity) {
    if (RISK_MATRIX[residualFrequency] && RISK_MATRIX[residualFrequency][severity]) {
        return RISK_MATRIX[residualFrequency][severity];
    }
    return 'UNKNOWN';
}

// Get color for risk level
function getRiskColor(risk) {
    return RISK_COLORS[risk] || '#FFFFFF';
}

// Get background style for risk
function getRiskStyle(risk) {
    return `background-color: ${getRiskColor(risk)}; color: ${risk === 'TOLERABLE' || risk === 'NEGLIGIBLE' ? '#000' : '#fff'}; padding: 5px 10px; border-radius: 3px; font-weight: bold;`;
}
