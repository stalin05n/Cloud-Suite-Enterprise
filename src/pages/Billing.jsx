import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import BillingChart from "../components/BillingChart";
import useFakeWebSocket from "../hooks/useFakeWebSocket";

export default function Billing() {
  const { user } = useAuth();

  /* ===============================
     LIVE USAGE STATES
  =============================== */
  const [compute, setCompute] = useState(75);
  const [storage, setStorage] = useState(60);
  const [bandwidth, setBandwidth] = useState(45);

  const [monthlyCost, setMonthlyCost] = useState(2430);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [autoScale, setAutoScale] = useState(false);

  /* ===============================
     WEBSOCKET (SIMULATION)
  =============================== */
  useFakeWebSocket((data) => {
    setCompute(data.compute);
    setStorage(data.storage);
    setBandwidth(data.bandwidth);
  });

  /* ===============================
     AUTO COST INCREASE
  =============================== */
  useEffect(() => {
    const interval = setInterval(() => {
      setMonthlyCost((prev) => prev + Math.floor(Math.random() * 20));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* ===============================
     AUTO SCALE TRIGGER
  =============================== */
  useEffect(() => {
    if (compute > 90 || storage > 90 || bandwidth > 90) {
      setAutoScale(true);
      setTimeout(() => setAutoScale(false), 3000);
    }
  }, [compute, storage, bandwidth]);

  /* ===============================
     HELPERS
  =============================== */
  const isCritical = compute > 90 || storage > 90 || bandwidth > 90;
  const forecast = Math.floor(monthlyCost * 1.12); // 12% next month estimate

  const handlePayment = () => {
    alert("Redirecting to Stripe Checkout...");
  };

  const downloadInvoice = (id) => {
    alert(`Invoice ${id} PDF downloaded`);
  };

  /* ===============================
     UI
  =============================== */
  return (
    <>
      <h1>Billing & Subscription</h1>

      {/* ===============================
          PLAN SUMMARY
      =============================== */}
      <div className="cards">
        <div className="card">
          <p>Current Plan</p>
          <h2>Enterprise</h2>
          <small>Unlimited users • Priority support</small>
        </div>

        <div className="card">
          <p>Billing Cycle</p>
          <h2>Monthly</h2>
          <small>Next bill on 30 Apr 2025</small>
        </div>

        <div className="card">
          <p>Total Usage (LIVE)</p>
          <h2>${monthlyCost}</h2>
          <small>Auto updating in real-time</small>
        </div>
      </div>

      {/* ===============================
          ADMIN ONLY – UPGRADE
      =============================== */}
      {user?.role === "admin" && (
        <button className="btn edit" onClick={() => setShowUpgrade(true)}>
          Upgrade Plan
        </button>
      )}

      {/* ===============================
          USAGE BREAKDOWN
      =============================== */}
      <div className="billing-section">
        <h2>
          Usage Breakdown{" "}
          {isCritical && <span className="alert-red">⚠️ HIGH USAGE</span>}
          <span className="live-dot">LIVE</span>
        </h2>

        <div className="usage-row">
          <span>☁️ Compute</span>
          <progress
            value={compute}
            max="100"
            className={compute > 90 ? "critical" : ""}
          />
          <span>${Math.floor(compute * 13)}</span>
        </div>

        <div className="usage-row">
          <span>💾 Storage</span>
          <progress
            value={storage}
            max="100"
            className={storage > 90 ? "critical" : ""}
          />
          <span>${Math.floor(storage * 10)}</span>
        </div>

        <div className="usage-row">
          <span>🌐 Bandwidth</span>
          <progress
            value={bandwidth}
            max="100"
            className={bandwidth > 90 ? "critical" : ""}
          />
          <span>${Math.floor(bandwidth * 9)}</span>
        </div>

        {autoScale && (
          <div className="autoscale">
            ⚙️ Auto-scaling resources to handle high usage…
          </div>
        )}
      </div>

      {/* ===============================
          BILLING TREND
      =============================== */}
      <div className="billing-section">
        <h2>
          Monthly Billing Trend <span className="live-dot">LIVE</span>
        </h2>
        <BillingChart />
      </div>

      {/* ===============================
          FORECAST
      =============================== */}
      <div className="forecast">
        <h3>📈 Next Month Forecast</h3>
        <p>
          Estimated cost: <strong>${forecast}</strong>
        </p>
        <small>
          Calculated using current usage, auto-scaling & growth trend
        </small>
      </div>

      {/* ===============================
          INVOICES
      =============================== */}
      <div className="billing-section">
        <h2>Invoices</h2>

        <table className="table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>#INV-2025-03</td>
              <td>01-Mar-2025</td>
              <td>$2,300</td>
              <td className="paid">Paid</td>
              <td>
                <button
                  className="btn edit"
                  onClick={() => downloadInvoice("INV-2025-03")}
                >
                  Download PDF
                </button>
              </td>
            </tr>

            <tr>
              <td>#INV-2025-04</td>
              <td>01-Apr-2025</td>
              <td>${monthlyCost}</td>
              <td className="pending">Pending</td>
              <td>
                <button className="btn delete" onClick={handlePayment}>
                  Pay Now
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ===============================
          PLAN UPGRADE MODAL
      =============================== */}
      {showUpgrade && (
        <div className="modal">
          <div className="modal-box">
            <h2>Upgrade Plan</h2>

            <button className="btn edit">Pro – $99 / month</button>
            <button className="btn edit">Enterprise – $299 / month</button>

            <button
              className="btn delete"
              onClick={() => setShowUpgrade(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
