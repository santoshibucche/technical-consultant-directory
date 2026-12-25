
import { useState } from "react";
import {
  ShieldCheck,
  Lock,
  MessageCircle,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import "./AccessRestrictionTesting.css";

const permissions = {
  "Standard Member": {
    leadCharge: "$25 per lead",
    messaging: false,
    unlimitedLeads: false,
  },
  "Verified Consultant": {
    leadCharge: "$5 per lead",
    messaging: false,
    unlimitedLeads: false,
  },
  "Premium Consultant": {
    leadCharge: "$5 per lead",
    messaging: true,
    unlimitedLeads: false,
  },
  "Exclusive Partner": {
    leadCharge: "No per-lead charge",
    messaging: true,
    unlimitedLeads: true,
  },
  "Client Free": {
    leadCharge: "Not applicable",
    messaging: false,
    unlimitedLeads: false,
  },
};

function AccessRestrictionTesting() {
  const [account, setAccount] = useState("Standard Member");

  const current = permissions[account];

  return (
    <div className="access-testing">
      <div className="access-header">
        <div>
          <span>TECH CONNECT · QA TESTING</span>
          <h1>Access Restriction Testing</h1>
          <p>Verify membership-based feature permissions.</p>
        </div>
        <ShieldCheck size={38} />
      </div>

      <div className="access-panel">
        <label>Select Test Account</label>

        <select
          value={account}
          onChange={(e) => setAccount(e.target.value)}
        >
          {Object.keys(permissions).map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>

        <h2>{account}</h2>

        <div className="access-result">
          <span>Lead Access / Charges</span>
          <strong>{current.leadCharge}</strong>
        </div>

        <div className="access-result">
          <span>Direct Messaging</span>
          {current.messaging ? (
            <strong className="access-allowed">
              <CheckCircle size={17} /> Enabled
            </strong>
          ) : (
            <strong className="access-blocked">
              <Lock size={17} /> Restricted
            </strong>
          )}
        </div>

        <div className="access-result">
          <span>Unlimited Lead Access</span>
          {current.unlimitedLeads ? (
            <strong className="access-allowed">
              <CheckCircle size={17} /> Enabled
            </strong>
          ) : (
            <strong className="access-blocked">
              <AlertCircle size={17} /> Not Available
            </strong>
          )}
        </div>

        <div className="access-message">
          <MessageCircle size={22} />
          <div>
            <strong>
              {current.messaging
                ? "Direct messaging is available"
                : "Direct messaging is restricted"}
            </strong>
            <p>
              {current.messaging
                ? "This membership allows direct communication."
                : "Upgrade to an eligible membership to access direct messaging."}
            </p>
          </div>
        </div>
      </div>

      <p className="access-demo-note">
        Demo permission preview for testing. This selector does not
        change actual account permissions or enforce backend security.
      </p>
    </div>
  );
}

export default AccessRestrictionTesting;
