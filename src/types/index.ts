export interface User {
    id?: number;
    email: string;
    name?: string;
    password?: string; // For local auth only
}

export interface FamilyMember {
    id?: number;
    name: string;
    relationship: string;
    age?: number;
    gender?: string;
}

export interface Medication {
    id?: number;
    name: string;
    familyMemberId: number;
    active: boolean;
    dosage?: string;
    frequency?: string;
    startDate?: Date;
    endDate?: Date;
}

export interface Reminder {
    id?: number;
    type: 'medication' | 'appointment' | 'refill';
    relatedId: number; // ID of medication or appointment
    active: boolean;
    time: string; // ISO string or specific time format
    days?: number[]; // Days of week (0-6)
}

export interface HealthMetric {
    id?: number;
    type: 'blood_pressure' | 'heart_rate' | 'weight' | 'glucose' | 'temperature';
    familyMemberId: number;
    date: Date;
    value: number | string; // string for BP "120/80"
    unit: string;
}

export interface Doctor {
    id?: number;
    name: string;
    specialty: string;
    phone?: string;
    address?: string;
    email?: string;
}

export interface Appointment {
    id?: number;
    doctorId: number;
    familyMemberId: number;
    date: Date;
    reason?: string;
    status: 'scheduled' | 'completed' | 'cancelled';
}

export interface SymptomLog {
    id?: number;
    familyMemberId: number;
    date: Date;
    symptoms: string[];
    severity: 1 | 2 | 3 | 4 | 5; // 1-5 scale
    notes?: string;
}

export interface Document {
    id?: number;
    type: 'prescription' | 'lab_report' | 'insurance' | 'other';
    familyMemberId: number;
    dateUploaded: Date;
    tags: string[];
    fileName: string;
    fileData?: Blob; // Storing small files in IndexedDB, or reference to cloud
    fileUrl?: string;
}

// AI & Chat
export interface Conversation {
    id?: number;
    familyMemberId: number; // or userId
    updatedAt: Date;
    title: string;
}

export interface AIChat {
    id?: number;
    conversationId: number;
    timestamp: Date;
    role: 'user' | 'model';
    content: string;
}

// Medical Knowledge Base
export interface Drug {
    id?: number;
    name: string;
    genericName: string;
    category: string;
    brandNames: string[];
    description?: string;
}

export interface Condition {
    id?: number;
    name: string;
    symptoms: string[];
    description?: string;
}

export interface Interaction {
    id?: number;
    drug1: string;
    drug2: string;
    severity: 'high' | 'moderate' | 'low';
    description: string;
}
