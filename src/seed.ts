import { db } from './lib/firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

const seedData = async () => {
    try {
        // Users
        const userRef = await addDoc(collection(db, 'users'), {
            firstName: "Prathamesh",
            lastName: "Salunkhe",
            email: "prathamesh@example.com",
            phone: "+91XXXXXXXXXX",
            profileComplete: true,
            preferences: {
                onboardingSeen: true,
                locale: "en",
                notifications: true
            },
            createdAt: Timestamp.now()
        });
        console.log("User created with ID: ", userRef.id);

        // Prescriptions
        await addDoc(collection(db, 'prescriptions'), {
            userId: userRef.id,
            source: "ocr",
            rawText: "Metformin 500mg BID",
            medicines: [
                { name: "Metformin", dose: "500 mg", frequency: "BID", duration: "30 days" }
            ],
            createdAt: Timestamp.now()
        });
        console.log("Prescription created");

        // Reminders
        await addDoc(collection(db, 'reminders'), {
            userId: userRef.id,
            title: "Take Metformin",
            time: "2025-08-01T07:00:00Z",
            recurrence: "daily",
            active: true
        });
        console.log("Reminder created");

        console.log("Seed data generated successfully!");
    } catch (e) {
        console.error("Error adding document: ", e);
    }
};

// To run this, you would typically execute it within the app context or a script that initializes Firebase
// e.g., call seedData() from a temporary button or a node script
export default seedData;
