# ArogyaLocker

ArogyaLocker is a health-vault web + mobile application designed to help users manage their medical records, track vitals, and get AI-driven health insights.

## Features

- **Dashboard**: Overview of health status, quick actions, and reminders.
- **Health Locker**: Secure storage for prescriptions and reports.
- **Timeline**: Chronological view of health events.
- **Vitals Tracking**: Monitor blood pressure, heart rate, etc.
- **Reminders**: Medication adherence tracking.
- **Prescription Scanner**: OCR-based prescription digitization (Mock).
- **AI Assistant**: Health queries (Placeholder).

## Tech Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage, Functions)
- **State Management**: React Query, React Context
- **Icons**: Lucide React

## Setup & Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd arogyalocker
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Variables**
    Create a `.env` file in the root directory with your Firebase config:
    ```env
    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    ```

4.  **Run Locally**
    ```bash
    npm run dev
    ```

## Deployment

1.  **Build**
    ```bash
    npm run build
    ```

2.  **Deploy to Firebase**
    ```bash
    firebase deploy
    ```

## Testing

Run E2E tests (requires Cypress setup):
```bash
npm run test:e2e
```
