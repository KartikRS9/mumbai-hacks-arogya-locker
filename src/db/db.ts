import Dexie, { type Table } from 'dexie';
import type {
    User,
    FamilyMember,
    Medication,
    Reminder,
    HealthMetric,
    Doctor,
    Appointment,
    SymptomLog,
    Document,
    Conversation,
    AIChat,
    Drug,
    Condition,
    Interaction,
} from '../types';

export class ArogyaLockerDB extends Dexie {
    users!: Table<User>;
    familyMembers!: Table<FamilyMember>;
    medications!: Table<Medication>;
    reminders!: Table<Reminder>;
    healthMetrics!: Table<HealthMetric>;
    doctors!: Table<Doctor>;
    appointments!: Table<Appointment>;
    symptomLogs!: Table<SymptomLog>;
    documents!: Table<Document>;
    conversations!: Table<Conversation>;
    aiChats!: Table<AIChat>;
    drugs!: Table<Drug>;
    conditions!: Table<Condition>;
    interactions!: Table<Interaction>;

    constructor() {
        super('ArogyaLocker');
        this.version(1).stores({
            users: '++id, email',
            familyMembers: '++id, name, relationship',
            medications: '++id, name, familyMemberId, active',
            reminders: '++id, type, relatedId, active, time',
            healthMetrics: '++id, type, familyMemberId, date',
            doctors: '++id, name, specialty',
            appointments: '++id, doctorId, familyMemberId, date',
            symptomLogs: '++id, familyMemberId, date, severity',
            documents: '++id, type, familyMemberId, dateUploaded, *tags',
            conversations: '++id, familyMemberId, updatedAt, title',
            aiChats: '++id, conversationId, timestamp, role',
            drugs: '++id, name, genericName, category, *brandNames',
            conditions: '++id, name, *symptoms',
            interactions: '++id, drug1, drug2',
        });
    }
}

export const db = new ArogyaLockerDB();
