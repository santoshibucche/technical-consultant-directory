
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import LoginRegister from "./pages/LoginRegister";
import ConsultantOnboarding from "./pages/ConsultantOnboarding";
import ConsultantDashboard from "./pages/ConsultantDashboard";
import ConsultantPortfolio from "./pages/ConsultantPortfolio";
import ClientDashboard from "./pages/ClientDashboard";

const Home = lazy(() => import("./pages/Home"));
const Consultants = lazy(() => import("./pages/Consultants"));
const ConsultantProfile = lazy(() => import("./pages/ConsultantProfile"));
const MembershipPlans = lazy(() => import("./pages/MembershipPlans"));
const ContactUs = lazy(() => import("./pages/ContactUs"));

function App() {
  return (
    <Suspense
      fallback={
        <div className="page-loader">
          Loading...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/consultants" element={<Consultants />} />
        <Route path="/consultant/:id" element={<ConsultantProfile />} />
        <Route path="/membership" element={<MembershipPlans />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/auth" element={<LoginRegister />} />
        <Route
          path="/consultant-onboarding"
          element={<ConsultantOnboarding />}
        />
        <Route
          path="/consultant-dashboard"
          element={<ConsultantDashboard />}
        />
        <Route
          path="/consultant-portfolio"
          element={<ConsultantPortfolio />}
        />
        <Route path="/client-dashboard" element={<ClientDashboard />} />

      </Routes>
    </Suspense>
  );
}

export default App;
