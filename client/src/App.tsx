import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import DashboardLayout from "./components/DashboardLayout";
import PharmacyAuthGuard from "./components/PharmacyAuthGuard";
import Dashboard from "./pages/Dashboard";
import ApiServices from "./pages/ApiServices";
import Patients from "./pages/Patients";
import Prescriptions from "./pages/Prescriptions";
import Inventory from "./pages/Inventory";
import PharmacySetup from "./pages/PharmacySetup";
import PharmacyLogin from "./pages/PharmacyLogin";
import AdminPasswordReset from "./pages/AdminPasswordReset";

function Router() {
  return (
    <Switch>
      {/* Pharmacy auth setup and login routes (no guard) */}
      <Route path="/pharmacy-setup" component={PharmacySetup} />
      <Route path="/pharmacy-login" component={PharmacyLogin} />
      <Route path="/admin/reset-password" component={AdminPasswordReset} />
      
      {/* Protected routes - require pharmacy authentication */}
      <Route path="/">
        <PharmacyAuthGuard>
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        </PharmacyAuthGuard>
      </Route>
      <Route path="/services">
        <PharmacyAuthGuard>
          <DashboardLayout>
            <ApiServices />
          </DashboardLayout>
        </PharmacyAuthGuard>
      </Route>
      <Route path="/patients">
        <PharmacyAuthGuard>
          <DashboardLayout>
            <Patients />
          </DashboardLayout>
        </PharmacyAuthGuard>
      </Route>
      <Route path="/prescriptions">
        <PharmacyAuthGuard>
          <DashboardLayout>
            <Prescriptions />
          </DashboardLayout>
        </PharmacyAuthGuard>
      </Route>
      <Route path="/inventory">
        <PharmacyAuthGuard>
          <DashboardLayout>
            <Inventory />
          </DashboardLayout>
        </PharmacyAuthGuard>
      </Route>
      
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
