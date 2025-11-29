import React, { useState, useEffect } from 'react';
import { Hero } from '../components/dashboard/Hero';
import { QuickActions } from '../components/dashboard/QuickActions';
import { HealthScore } from '../components/dashboard/HealthScore';
import { VitalTrends } from '../components/dashboard/VitalTrends';
import { TodaysSchedule } from '../components/dashboard/TodaysSchedule';
import { LatestVitals } from '../components/dashboard/LatestVitals';
import { DailyTip } from '../components/dashboard/DailyTip';
import { RecentDocuments } from '../components/dashboard/RecentDocuments';
import { OnboardingModal } from '../components/OnboardingModal';
import { ModalWrapper } from '../components/ModalWrapper';
import { Scanner } from '../components/Scanner';
import { UploadDocumentModal } from '../components/UploadDocumentModal';
import { Interactions } from '../components/Interactions';
import { RemindersModal } from '../components/RemindersModal';
import { FloatingActionMenu } from '../components/FloatingActionMenu';
import { AddVitalsModal } from '../components/AddVitalsModal';

export const Dashboard: React.FC = () => {
    const [showOnboarding, setShowOnboarding] = useState(false);
    const [activeModal, setActiveModal] = useState<string | null>(null);

    useEffect(() => {
        const seen = localStorage.getItem('onboardingSeen');
        if (!seen) {
            setShowOnboarding(true);
        }
    }, []);

    const handleCloseOnboarding = () => {
        setShowOnboarding(false);
        localStorage.setItem('onboardingSeen', 'true');
    };

    const handleQuickAction = (action: string) => {
        setActiveModal(action);
    };

    return (
        <div className="space-y-6">
            <OnboardingModal isOpen={showOnboarding} onClose={handleCloseOnboarding} />

            <ModalWrapper isOpen={!!activeModal && activeModal !== 'upload'} onClose={() => setActiveModal(null)}>
                {activeModal === 'scan' && <Scanner />}
                {activeModal === 'reminder' && <RemindersModal />}
                {activeModal === 'interactions' && <Interactions />}
                {activeModal === 'drug-info' && <Interactions />}
            </ModalWrapper>

            {activeModal === 'upload' && (
                <UploadDocumentModal
                    isOpen={true}
                    onClose={() => setActiveModal(null)}
                />
            )}

            {/* Hero Banner */}
            <Hero userName="Admin User" />

            {/* Quick Actions and Daily Tip Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <QuickActions onAction={handleQuickAction} />
                </div>
                <div>
                    <DailyTip />
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Health Overview (2/3 width) */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-dark">Health Overview</h2>

                    {/* Health Score */}
                    <HealthScore score={100} />

                    {/* Vital Trends */}
                    <VitalTrends />
                </div>

                {/* Right Column - Sidebar (1/3 width) */}
                <div className="space-y-6">
                    <TodaysSchedule />
                    <LatestVitals />
                </div>
            </div>

            {/* Recent Documents */}
            <RecentDocuments />

            {/* Floating Action Menu */}
            <FloatingActionMenu onAction={handleQuickAction} />

            {/* Add Vitals Modal */}
            {activeModal === 'add-vitals' && (
                <AddVitalsModal
                    isOpen={true}
                    onClose={() => setActiveModal(null)}
                />
            )}

            {/* Add Medication Modal - uses reminders in ModalWrapper */}
            {activeModal === 'add-medication' && (
                <ModalWrapper isOpen={true} onClose={() => setActiveModal(null)}>
                    <RemindersModal />
                </ModalWrapper>
            )}

            {/* Book Appointment - handled by navigation in FloatingActionMenu */}
        </div>
    );
};
