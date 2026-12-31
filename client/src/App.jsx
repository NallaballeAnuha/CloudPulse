import { useEffect, useState } from "react";
import axios from "axios";
import {
  Activity,
  Server,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Plus,
  Clock,
  LayoutDashboard
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [services, setServices] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const [serviceResponse, incidentResponse] = await Promise.all([
        axios.get(`${API}/services`),
        axios.get(`${API}/incidents`)
      ]);

      setServices(serviceResponse.data.data || []);
      setIncidents(incidentResponse.data.data || []);
    } catch (error) {
      console.error("Dashboard loading failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const healthy = services.filter(
    (service) => service.status === "Healthy"
  ).length;

  const unhealthy = services.filter(
    (service) => service.status === "Unhealthy"
  ).length;

  const activeIncidents = incidents.filter(
    (incident) => incident.status !== "Resolved"
  ).length;

  const runCheck = async (id) => {
    try {
      await axios.post(`${API}/health-checks/${id}/check`);
      await fetchDashboard();
    } catch (error) {
      alert("Health check failed. Please check the backend.");
    }
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="brand">
          <Activity /> CloudPulse
        </h2>

        <div className="nav-item active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div className="nav-item">
          <Server size={19} />
          Services
        </div>

        <div className="sidebar-bottom">
          CloudPulse Monitoring
          <span>Application Health Platform</span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Monitor your application health and incidents.</p>
          </div>

          <button className="refresh-btn" onClick={fetchDashboard}>
            <RefreshCw size={16} /> Refresh
          </button>
        </header>

        <section className="welcome">
          <div>
            <h2>Welcome to CloudPulse</h2>
            <p>Keep track of your services. Detect issues before they grow.</p>
          </div>
          <Activity size={55} />
        </section>

        <section className="stats">
          <div className="stat-card">
            <Server />
            <p>Total Services</p>
            <h2>{services.length}</h2>
          </div>

          <div className="stat-card">
            <CheckCircle />
            <p>Healthy Services</p>
            <h2>{healthy}</h2>
          </div>

          <div className="stat-card">
            <AlertTriangle />
            <p>Unhealthy Services</p>
            <h2>{unhealthy}</h2>
          </div>

          <div className="stat-card">
            <Activity />
            <p>Active Incidents</p>
            <h2>{activeIncidents}</h2>
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Monitored Services</h2>
              <p>Current health status of registered services</p>
            </div>
            <span>{services.length} Services</span>
          </div>

          {loading ? (
            <p>Loading services...</p>
          ) : services.length === 0 ? (
            <p>No services found. Add a service through the API first.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>URL</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {services.map((service) => (
                    <tr key={service._id}>
                      <td>{service.name}</td>
                      <td className="url">{service.url}</td>
                      <td>
                        <span className={`status ${service.status.toLowerCase()}`}>
                          {service.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="check-btn"
                          onClick={() => runCheck(service._id)}
                        >
                          Check Now
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Recent Incidents</h2>
              <p>Review service failures and recovery events</p>
            </div>
            <Clock size={20} />
          </div>

          {incidents.length === 0 ? (
            <p>No incidents recorded.</p>
          ) : (
            incidents.slice(0, 5).map((incident) => (
              <div className="incident-row" key={incident._id}>
                <AlertTriangle size={19} />
                <div>
                  <strong>{incident.title}</strong>
                  <p>{incident.description}</p>
                </div>
                <span className={`status ${incident.status.toLowerCase()}`}>
                  {incident.status}
                </span>
              </div>
            ))
          )}
        </section>

        <footer>CloudPulse © 2027 | Application Health & Incident Intelligence</footer>
      </main>
    </div>
  );
}

export default App;