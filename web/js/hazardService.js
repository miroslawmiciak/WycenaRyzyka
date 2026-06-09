// Hazard Service - CRUD operations
class HazardService {
    constructor() {
        this.hazards = StorageService.loadHazards();
        this.nextId = this.calculateNextId();
    }

    // Generate Hazard ID
    generateHazardId() {
        return `HL-SSP-${String(this.nextId).padStart(3, '0')}`;
    }

    // Calculate next ID
    calculateNextId() {
        if (this.hazards.length === 0) return 1;
        return Math.max(...this.hazards.map(h => h.id)) + 1;
    }

    // Create
    addHazard(hazardData) {
        const newHazard = {
            id: this.nextId++,
            hazardId: this.generateHazardId(),
            ...hazardData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // Calculate risks if frequency and severity provided
        if (newHazard.initialFrequency && newHazard.severity) {
            newHazard.initialRisk = calculateInitialRisk(newHazard.initialFrequency, newHazard.severity);
        }

        if (newHazard.residualFrequency && newHazard.severity) {
            newHazard.residualRisk = calculateResidualRisk(newHazard.residualFrequency, newHazard.severity);
        }

        this.hazards.push(newHazard);
        StorageService.saveHazards(this.hazards);
        StorageService.addAuditEntry(newHazard.hazardId, 'CREATE', { ...newHazard });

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
        if (!hazard) return null;

        const oldValues = { ...hazard };

        // Calculate Initial Risk if frequency or severity changed
        if (updates.initialFrequency || updates.severity) {
            const freq = updates.initialFrequency || hazard.initialFrequency;
            const sev = updates.severity || hazard.severity;
            updates.initialRisk = calculateInitialRisk(freq, sev);
        }

        // Calculate Residual Risk if residual frequency changed
        if (updates.residualFrequency || updates.severity) {
            const freq = updates.residualFrequency || hazard.residualFrequency;
            const sev = updates.severity || hazard.severity;
            if (freq) {
                updates.residualRisk = calculateResidualRisk(freq, sev);
            }
        }

        // Update hazard
        Object.assign(hazard, updates);
        hazard.updatedAt = new Date().toISOString();

        StorageService.saveHazards(this.hazards);
        StorageService.addAuditEntry(hazard.hazardId, 'UPDATE', { old: oldValues, new: updates });

        return hazard;
    }

    // Delete
    deleteHazard(id) {
        const hazard = this.getHazard(id);
        if (!hazard) return false;

        this.hazards = this.hazards.filter(h => h.id !== id);
        StorageService.saveHazards(this.hazards);
        StorageService.addAuditEntry(hazard.hazardId, 'DELETE', { ...hazard });

        return true;
    }

    // Filter hazards
    filterHazards(filters) {
        return this.hazards.filter(h => {
            if (filters.status && h.status !== filters.status) return false;
            if (filters.risk && h.initialRisk !== filters.risk) return false;
            if (filters.pillar && h.pillar !== filters.pillar) return false;
            if (filters.srac && h.sracFlag !== filters.srac) return false;
            if (filters.search) {
                const searchLower = filters.search.toLowerCase();
                return h.hazardId.toLowerCase().includes(searchLower) ||
                       h.rootCause.toLowerCase().includes(searchLower) ||
                       h.pillar.toLowerCase().includes(searchLower) ||
                       (h.actionee && h.actionee.toLowerCase().includes(searchLower));
            }
            return true;
        });
    }

    // Get statistics
    getStatistics() {
        const hazards = this.hazards;
        return {
            total: hazards.length,
            open: hazards.filter(h => h.status === 'OPEN').length,
            implemented: hazards.filter(h => h.status === 'IMPLEMENTED').length,
            verified: hazards.filter(h => h.status === 'VERIFIED').length,
            closed: hazards.filter(h => h.status === 'CLOSED').length,
            intolerable: hazards.filter(h => h.initialRisk === 'INTOLERABLE').length,
            undesirable: hazards.filter(h => h.initialRisk === 'UNDESIRABLE').length,
            tolerable: hazards.filter(h => h.initialRisk === 'TOLERABLE').length,
            negligible: hazards.filter(h => h.initialRisk === 'NEGLIGIBLE').length,
            sracCount: hazards.filter(h => h.sracFlag === 'TAK').length
        };
    }
}

// Global instance
const hazardService = new HazardService();
