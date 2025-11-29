import { db } from '../db/db';
import seedData from '../../seed_data.json';

export interface MedicalCondition {
    id?: number;
    condition_id: string;
    name: string;
    icd_10_code: string;
    onset_date: string;
    age_at_onset: number;
    status: 'Active' | 'Resolved';
    severity?: string;
    resolution_date?: string;
    notes: string;
}

export interface MedicationRecord {
    id?: number;
    med_id: string;
    name: string;
    condition_ref: string;
    start_date: string;
    end_date: string | null;
    dosage: string;
    frequency: string;
    status: 'Active' | 'Discontinued' | 'Completed';
    reason?: string;
}

export interface PatientProfile {
    patient_id: string;
    first_name: string;
    last_name: string;
    dob: string;
    gender: string;
    current_age: number;
    blood_type: string;
    metrics: {
        height_cm: number;
        weight_kg: number;
        bmi: number;
        smoking_status: string;
    };
}

export class MedicalHistoryService {
    // Load seed data into Dexie database
    static async loadSeedData() {
        try {
            // Clear existing data
            await db.conditions.clear();
            await db.medications.clear();

            // Load conditions
            const conditions = seedData.medical_conditions.map((condition: any) => ({
                ...condition,
                familyMemberId: 1, // Default to primary user
            }));

            await db.conditions.bulkAdd(conditions as any);

            // Load medications
            const medications = seedData.medication_log.map((med: any) => ({
                ...med,
                familyMemberId: 1,
                active: med.status === 'Active',
            }));

            await db.medications.bulkAdd(medications as any);

            console.log('Seed data loaded successfully');
            return true;
        } catch (error) {
            console.error('Error loading seed data:', error);
            return false;
        }
    }

    // Get patient profile
    static getPatientProfile(): PatientProfile {
        return seedData.patient_profile as PatientProfile;
    }

    // Get all conditions
    static async getAllConditions(): Promise<MedicalCondition[]> {
        const conditions = await db.conditions.toArray();
        return conditions as any;
    }

    // Get active conditions only
    static async getActiveConditions(): Promise<MedicalCondition[]> {
        const conditions = await db.conditions.toArray();
        return conditions.filter((c: any) => c.status === 'Active') as any;
    }

    // Get all medications
    static async getAllMedications(): Promise<MedicationRecord[]> {
        const meds = await db.medications.toArray();
        return meds as any;
    }

    // Get active medications only
    static async getActiveMedications(): Promise<MedicationRecord[]> {
        const meds = await db.medications.toArray();
        return meds.filter((m: any) => m.status === 'Active') as any;
    }

    // Get timeline events (conditions + medications sorted by date)
    static async getTimelineEvents() {
        const conditions = await this.getAllConditions();
        const medications = await this.getAllMedications();

        const events = [
            ...conditions.map(c => ({
                type: 'condition' as const,
                date: c.onset_date,
                title: c.name,
                description: c.notes,
                status: c.status,
                severity: c.severity,
                icd_code: c.icd_10_code,
            })),
            ...medications.map(m => ({
                type: 'medication' as const,
                date: m.start_date,
                title: `Started ${m.name}`,
                description: `${m.dosage} - ${m.frequency}`,
                status: m.status,
                endDate: m.end_date,
                reason: m.reason,
            })),
        ];

        // Sort by date (newest first)
        return events.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    // Calculate next appointment based on rules
    static calculateNextAppointment(age: number, conditions: MedicalCondition[]) {
        const rules = seedData.appointment_rules;
        const hasComplexConditions = conditions.some(
            c => c.status === 'Active' && (c.name.includes('Diabetes') || c.name.includes('Hypertension'))
        );

        let rule;
        if (age >= 35 && hasComplexConditions) {
            rule = rules.complex_care;
        } else if (age >= 19 && age <= 34) {
            rule = rules.adult_maintenance;
        } else if (age >= 15 && age <= 18) {
            rule = rules.adolescent_phase;
        } else {
            rule = rules.pediatric_phase;
        }

        const nextDate = new Date();
        nextDate.setMonth(nextDate.getMonth() + rule.frequency_months);

        return {
            specialty: rule.specialty,
            nextDate: nextDate.toISOString().split('T')[0],
            frequencyMonths: rule.frequency_months,
            requiredLabs: (rule as any).required_labs || [],
        };
    }

    // Get health insights based on patient data
    static async getHealthInsights() {
        const profile = this.getPatientProfile();
        const activeConditions = await this.getActiveConditions();
        const activeMeds = await this.getActiveMedications();

        const insights = [];

        // BMI insight
        if (profile.metrics.bmi > 30) {
            insights.push({
                type: 'warning',
                category: 'Weight Management',
                title: 'Obesity Detected',
                message: `Your BMI is ${profile.metrics.bmi}, which is in the Obese range. Consider lifestyle modifications.`,
                priority: 'high',
            });
        }

        // Diabetes + Hypertension insight
        const hasDiabetes = activeConditions.some(c => c.name.includes('Diabetes'));
        const hasHypertension = activeConditions.some(c => c.name.includes('Hypertension'));

        if (hasDiabetes && hasHypertension) {
            insights.push({
                type: 'alert',
                category: 'Cardiovascular Risk',
                title: 'High Risk Profile',
                message: 'You have both Diabetes and Hypertension. Regular monitoring is essential.',
                priority: 'high',
            });
        }

        // Medication adherence
        if (activeMeds.length > 0) {
            insights.push({
                type: 'info',
                category: 'Medication',
                title: `${activeMeds.length} Active Medications`,
                message: 'Ensure you take all medications as prescribed. Set reminders if needed.',
                priority: 'medium',
            });
        }

        // Next appointment
        const appointment = this.calculateNextAppointment(profile.current_age, activeConditions);
        insights.push({
            type: 'reminder',
            category: 'Appointment',
            title: 'Schedule Follow-up',
            message: `Next ${appointment.specialty} visit recommended within ${appointment.frequencyMonths} months.`,
            priority: 'medium',
        });

        return insights;
    }
}
