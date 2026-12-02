import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ShopProvider } from './context/ShopContext';
import { AppShell } from './components/layout/AppShell';
import { LandingPage } from './pages/LandingPage';
import { PortalPage } from './pages/PortalPage';
import { DashboardPage } from './pages/DashboardPage';
import { ComingSoonStage } from './pages/ComingSoonStage';

export function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(15, 23, 42, 0.92)',
              color: '#f8fafc',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(12px)',
            },
          }}
        />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/portal" element={<PortalPage />} />
          <Route
            path="/dashboard"
            element={
              <AppShell>
                <DashboardPage />
              </AppShell>
            }
          />
          <Route
            path="/risk-radar"
            element={
              <AppShell>
                <ComingSoonStage
                  stepNumber={3}
                  title="AI Retail Risk Radar"
                  description="Proactive Stockout, Overstock, and Expiry risk detection with explainable risk scores and estimated ৳ financial loss."
                  plannedEffects="Crimson & Amber theme + Three.js 3D radar + GSAP gauge sweep"
                />
              </AppShell>
            }
          />
          <Route
            path="/expiry-rescue"
            element={
              <AppShell>
                <ComingSoonStage
                  stepNumber={4}
                  title="Dynamic Dead-Stock & Expiry Rescue"
                  description="Actionable markdown %, combo bundles, and surplus transfer recommendations with live Taka recovery simulation."
                  plannedEffects="Teal & Lime theme + Motion shared-layout transitions"
                />
              </AppShell>
            }
          />
          <Route
            path="/stock-exchange"
            element={
              <AppShell>
                <ComingSoonStage
                  stepNumber={5}
                  title="Neighbourhood Stock Exchange"
                  description="Shop A <-> Shop B live surplus matching and transfer confirmation with expired-product safety lock."
                  plannedEffects="Ocean Cyan & Indigo theme + interactive network route"
                />
              </AppShell>
            }
          />
          <Route
            path="/inventory"
            element={
              <AppShell>
                <ComingSoonStage
                  stepNumber={6}
                  title="Smart Batch Inventory & Anomaly Check"
                  description="FIFO batch expiry tracking, barcode scan simulator with laser sweep, and supplier anomaly flagging."
                  plannedEffects="Violet & Slate theme + Aceternity spotlight rows + scanner modal"
                />
              </AppShell>
            }
          />
          <Route
            path="/forecast"
            element={
              <AppShell>
                <ComingSoonStage
                  stepNumber={7}
                  title="Demand Forecast & Bangla Voice Drawer"
                  description="Recharts animated weekly/weekend demand curves + interactive Bangla voice-to-stock confirmation drawer."
                  plannedEffects="Golden Amber & Cyan theme + Recharts curves + Bangla voice drawer"
                />
              </AppShell>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ShopProvider>
  );
}

export default App;
