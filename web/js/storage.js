// Storage Service - Save and Load data from LocalStorage
class StorageService {
    static HAZARDS_KEY = 'hazard_log_hazards';
    static AUDIT_LOG_KEY = 'hazard_log_audit';

    // Save hazards
    static saveHazards(hazards) {
        localStorage.setItem(this.HAZARDS_KEY, JSON.stringify(hazards));
    }

    // Load hazards
    static loadHazards() {
        const data = localStorage.getItem(this.HAZARDS_KEY);
        return data ? JSON.parse(data) : [];
    }

    // Save audit log
    static saveAuditLog(auditLog) {
        localStorage.setItem(this.AUDIT_LOG_KEY, JSON.stringify(auditLog));
    }

    // Load audit log
    static loadAuditLog() {
        const data = localStorage.getItem(this.AUDIT_LOG_KEY);
        return data ? JSON.parse(data) : [];
    }

    // Add audit entry
    static addAuditEntry(hazardId, action, changes, user = 'Anonymous') {
        const auditLog = this.loadAuditLog();
        auditLog.push({
            timestamp: new Date().toISOString(),
            hazardId,
            action,
            changes,
            user
        });
        this.saveAuditLog(auditLog);
    }

    // Export to CSV
    static exportToCSV(hazards) {
        const headers = ['ID', 'Hazard ID', 'Pillar', 'Root Cause', 'Propagation', 'External Effect',
                        'Init. Freq', 'Severity', 'Init. Risk', 'Mitigation', 'Req. SIL',
                        'Res. Freq', 'Res. Risk', 'SRAC', 'Actionee', 'Status', 'Evidence', 'Comments'];
        
        const rows = hazards.map(h => [
            h.id,
            h.hazardId,
            h.pillar,
            h.rootCause,
            h.propagation,
            h.externalEffect,
            h.initialFrequency,
            h.severity,
            h.initialRisk,
            h.mitigation,
            h.requiredSIL,
            h.residualFrequency,
            h.residualRisk,
            h.sracFlag,
            h.actionee,
            h.status,
            h.verificationEvidence,
            h.comments
        ]);

        const csv = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
        ].join('\n');

        return csv;
    }

    // Download CSV
    static downloadCSV(hazards, filename = 'hazard-log.csv') {
        const csv = this.exportToCSV(hazards);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // Download JSON
    static downloadJSON(hazards, filename = 'hazard-log.json') {
        const json = JSON.stringify(hazards, null, 2);
        const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // Clear all data
    static clearAll() {
        if (confirm('Are you sure? This will delete all data permanently!')) {
            localStorage.removeItem(this.HAZARDS_KEY);
            localStorage.removeItem(this.AUDIT_LOG_KEY);
            location.reload();
        }
    }
}
