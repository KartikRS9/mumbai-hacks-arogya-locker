import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();
const db = admin.firestore();

// 1. OCR Processing Function (Mock)
export const processPrescription = functions.storage.object().onFinalize(async (object) => {
    const filePath = object.name;
    const contentType = object.contentType;

    // Exit if this is triggered on a file that is not an image.
    if (!contentType?.startsWith("image/")) {
        return console.log("This is not an image.");
    }

    // Exit if this is not in the user_uploads directory
    if (!filePath?.startsWith("user_uploads/")) {
        return console.log("Not a user upload.");
    }

    const fileName = filePath.split("/").pop();
    const userId = filePath.split("/")[1]; // user_uploads/{userId}/{fileName}

    console.log(`Processing OCR for file: ${fileName} for user: ${userId}`);

    // Mock OCR processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock extracted data
    const extractedData = {
        userId: userId,
        source: "ocr",
        rawText: "Rx: Metformin 500mg BID for 30 days.",
        medicines: [
            { name: "Metformin", dose: "500 mg", frequency: "BID", duration: "30 days" }
        ],
        status: "processed",
        originalFile: filePath,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    // Save to Firestore
    await db.collection("prescriptions").add(extractedData);
    console.log("Prescription saved to Firestore.");
});

// 2. Reminder Scheduler (Triggered via HTTP or PubSub)
export const scheduleReminder = functions.https.onRequest(async (req, res) => {
    if (req.method !== "POST") {
        res.status(405).send("Method Not Allowed");
        return;
    }

    const { userId, title, time, fcmToken } = req.body;

    try {
        // Save reminder to Firestore
        const reminderRef = await db.collection("reminders").add({
            userId,
            title,
            time,
            active: true,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        // In a real app, you would schedule a task here using Cloud Tasks
        // For this demo, we'll just send an immediate confirmation notification
        if (fcmToken) {
            await admin.messaging().send({
                token: fcmToken,
                notification: {
                    title: "Reminder Set",
                    body: `We will remind you to ${title} at ${new Date(time).toLocaleTimeString()}`,
                },
            });
        }

        res.status(200).json({ success: true, reminderId: reminderRef.id });
    } catch (error) {
        console.error("Error scheduling reminder:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// 3. Drug Interactions Check (HTTP Callable)
export const checkInteractions = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "The function must be called while authenticated.");
    }

    const { meds } = data; // Array of medication names

    if (!meds || !Array.isArray(meds)) {
        throw new functions.https.HttpsError("invalid-argument", "The function must be called with an array of medicines.");
    }

    console.log("Checking interactions for:", meds);

    // Mock Interaction Engine Logic
    const interactions = [];

    // Simple mock rule
    const lowerMeds = meds.map(m => m.toLowerCase());
    if (lowerMeds.includes("aspirin") && lowerMeds.includes("warfarin")) {
        interactions.push({
            severity: "high",
            description: "Taking Aspirin with Warfarin increases the risk of bleeding.",
        });
    } else if (lowerMeds.includes("metformin") && lowerMeds.includes("prednisone")) {
        interactions.push({
            severity: "moderate",
            description: "Prednisone may increase blood sugar, counteracting Metformin.",
        });
    }

    return {
        interactions,
        timestamp: new Date().toISOString(),
    };
});

// 4. Pill Identifier (Mock)
export const identifyPill = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "User must be logged in.");
    }

    // Mock ML model response
    return {
        matches: [
            { name: "Ibuprofen 200mg", confidence: 0.95 },
            { name: "Acetaminophen 500mg", confidence: 0.82 }
        ]
    };
});
