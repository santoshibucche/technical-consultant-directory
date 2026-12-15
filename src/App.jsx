import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Consultants from './pages/Consultants';
import ConsultantProfile from './pages/ConsultantProfile';
import MembershipPlans from './pages/MembershipPlans';
import ContactUs from './pages/ContactUs';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/consultants" element={<Consultants />} />
      <Route path="/consultant/:id" element={<ConsultantProfile />} />
      <Route path="/membership" element={<MembershipPlans />} />
      <Route path="/contact" element={<ContactUs />} />
    </Routes>
  );
}

export default App;