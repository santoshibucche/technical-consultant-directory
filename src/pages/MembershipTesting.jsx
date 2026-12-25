
import { useState } from "react";
import { CheckCircle, XCircle, ClipboardCheck } from "lucide-react";

const TESTS = [
  ["TC01", "Standard Member", "Free membership"],
  ["TC02", "Verified Consultant", "$29/month, $5 per lead"],
  ["TC03", "Premium Consultant", "$59/month, direct messaging enabled"],
  ["TC04", "Exclusive Partner", "$149/month, unlimited leads"],
  ["TC05", "Standard Messaging", "Direct messaging disabled"],
  ["TC06", "Premium Messaging", "Direct messaging enabled"],
  ["TC07", "Exclusive Messaging", "Direct messaging enabled"],
  ["TC08", "Client Free", "Free plan and chat restriction"],
  ["TC09", "Client Verified", "$9/month"],
  ["TC10", "Client Business", "$29/month"],
  ["TC11", "Client Enterprise", "$79/month"],
  ["TC12", "Upgrade Eligibility", "Eligible tier and upgrade offer displayed"],
  ["TC13", "Subscription Expiration", "Expired paid plan moves to Standard"],
];

function MembershipTesting() {
  const [results, setResults] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("membershipTestResults") || "{}"
      );
    } catch {
      return {};
    }
  });

  const updateResult = (id, value) => {
    const updated = { ...results, [id]: value };
    setResults(updated);
    localStorage.setItem(
      "membershipTestResults",
      JSON.stringify(updated)
    );
  };

  const passed = Object.values(results).filter(
    (value) => value === "Pass"
  ).length;

  const failed = Object.values(results).filter(
    (value) => value === "Fail"
  ).length;

  const pending = TESTS.length - passed - failed;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f4f8fa",
      padding: "35px 5%",
      color: "#16324f"
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 25
      }}>
        <ClipboardCheck size={32} color="#159a9c" />
        <div>
          <h1 style={{ margin: 0 }}>Membership Assignment Testing</h1>
          <p style={{ color: "#71808d" }}>
            Test membership plans, permissions and subscription workflows.
          </p>
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
        gap: 15,
        marginBottom: 25
      }}>
        {[
          ["Total Tests", TESTS.length],
          ["Passed", passed],
          ["Failed", failed],
          ["Pending", pending]
        ].map(([label, value]) => (
          <div key={label} style={{
            background: "white",
            padding: 20,
            borderRadius: 12,
            border: "1px solid #e5edf1"
          }}>
            <p style={{ color: "#71808d", margin: 0 }}>{label}</p>
            <h2 style={{ margin: "8px 0" }}>{value}</h2>
          </div>
        ))}
      </div>

      <div style={{
        background: "white",
        borderRadius: 12,
        padding: 20,
        overflowX: "auto"
      }}>
        <h2>Test Cases</h2>

        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
          minWidth: 650
        }}>
          <thead>
            <tr style={{ background: "#f4f8fa" }}>
              <th style={{ padding: 13 }}>Test ID</th>
              <th style={{ padding: 13 }}>Test Case</th>
              <th style={{ padding: 13 }}>Expected Result</th>
              <th style={{ padding: 13 }}>Actual Status</th>
            </tr>
          </thead>

          <tbody>
            {TESTS.map(([id, name, expected]) => (
              <tr key={id} style={{
                borderBottom: "1px solid #e5edf1"
              }}>
                <td style={{ padding: 13 }}>{id}</td>
                <td style={{ padding: 13, fontWeight: 600 }}>{name}</td>
                <td style={{ padding: 13 }}>{expected}</td>
                <td style={{ padding: 13 }}>
                  <select
                    value={results[id] || "Pending"}
                    onChange={(e) => updateResult(id, e.target.value)}
                    style={{
                      padding: "9px 12px",
                      borderRadius: 7,
                      border: "1px solid #d5e0e5",
                      background: "white"
                    }}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Pass">Pass</option>
                    <option value="Fail">Fail</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{
          marginTop: 22,
          display: "flex",
          gap: 20,
          flexWrap: "wrap"
        }}>
          <span style={{ color: "#159a76" }}>
            <CheckCircle size={15} /> Passed: {passed}
          </span>
          <span style={{ color: "#d34d4d" }}>
            <XCircle size={15} /> Failed: {failed}
          </span>
        </div>

        <p style={{ color: "#71808d", fontSize: 13, marginTop: 15 }}>
          Results are saved in browser localStorage. Mark Pass only after
          verifying the feature and Fail when the actual result does not
          match the expected result.
        </p>
      </div>
    </div>
  );
}

export default MembershipTesting;
