import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Auth } from './pages/Auth';

import { HealthLocker } from './pages/HealthLocker';
import { Timeline } from './pages/Timeline';
import { Settings } from './pages/Settings';
import { AiAssistant } from './pages/AiAssistant';
import { FindDoctor } from './pages/FindDoctor';
import { Reminders } from './pages/Reminders';
import { PrescriptionScanner } from './pages/PrescriptionScanner';
import { DrugInformation } from './pages/DrugInformation';
import { PillIdentifier } from './pages/PillIdentifier';
import { HealthInsights } from './pages/HealthInsights';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider>
          <Router>
            <Routes>
              {/* Auth route - standalone without Layout */}
              <Route path="/auth" element={<Auth />} />

              {/* Main app routes with Layout (sidebar, topbar) */}
              <Route path="/" element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="/locker" element={<HealthLocker />} />
                <Route path="/timeline" element={<Timeline />} />
                <Route path="/settings" element={<Settings />} />

                {/* Feature Pages */}
                <Route path="/ai-assistant" element={<AiAssistant />} />
                <Route path="/find-doctor" element={<FindDoctor />} />
                <Route path="/reminders" element={<Reminders />} />
                <Route path="/scanner" element={<PrescriptionScanner />} />
                <Route path="/pill-identifier" element={<PillIdentifier />} />
                <Route path="/drug-info" element={<DrugInformation />} />
                <Route path="/insights" element={<HealthInsights />} />

                <Route path="*" element={<div>Page not found</div>} />
              </Route>
            </Routes>
          </Router>
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
