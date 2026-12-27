
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Regular imports
import LoginRegister from "./pages/LoginRegister";
import ConsultantOnboarding from "./pages/ConsultantOnboarding";
import ConsultantDashboard from "./pages/ConsultantDashboard";
import ConsultantPortfolio from "./pages/ConsultantPortfolio";
import ClientDashboard from "./pages/ClientDashboard";
import CategoryHierarchy from "./pages/CategoryHierarchy";
import MembershipManagement from "./pages/MembershipManagement";
import MembershipTesting from "./pages/MembershipTesting";
import AccessRestrictionTesting from "./pages/AccessRestrictionTesting";
import UpgradeEmailPreview from "./pages/UpgradeEmailPreview";

// Lazy-loaded pages
const Home = lazy(() => import("./pages/Home"));
const Consultants = lazy(() => import("./pages/Consultants"));
const ConsultantProfile = lazy(() => import("./pages/ConsultantProfile"));
const MembershipPlans = lazy(() => import("./pages/MembershipPlans"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const GetMatched = lazy(() => import("./pages/GetMatched"));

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
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Consultant Pages */}
        <Route path="/consultants" element={<Consultants />} />
        <Route path="/consultant/:id" element={<ConsultantProfile />} />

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

        {/* Client Pages */}
        <Route path="/client-dashboard" element={<ClientDashboard />} />

        {/* Get Matched */}
        <Route path="/get-matched" element={<GetMatched />} />

        {/* Membership Pages */}
        <Route path="/membership" element={<MembershipPlans />} />

        <Route
          path="/membership-management"
          element={<MembershipManagement />}
        />

        <Route
          path="/membership-testing"
          element={<MembershipTesting />}
        />

        <Route
          path="/access-restriction-testing"
          element={<AccessRestrictionTesting />}
        />

        <Route
          path="/upgrade-email-preview"
          element={<UpgradeEmailPreview />}
        />

        {/* Other Pages */}
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/auth" element={<LoginRegister />} />
        <Route path="/categories" element={<CategoryHierarchy />} />
      </Routes>
    </Suspense>
  );
}

export default App;
