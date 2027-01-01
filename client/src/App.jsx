import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import {
  Activity,
  Server,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Plus,
  Clock,
  LayoutDashboard,
  Trash2,
  Pencil,
  X
} from "lucide-react";

import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [services, setServices] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Monitoring history
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [historyServiceName, setHistoryServiceName] = useState("");

  // Add/Edit service form
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    url: "",
    description: ""
  });

  // Fetch dashboard data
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

  // Dashboard statistics
  const healthy = services.filter(
    (service) => service.status === "Healthy"
  ).length;

  const unhealthy = services.filter(
    (service) => service.status === "Unhealthy"
  ).length;

  const activeIncidents = incidents.filter(
    (incident) => incident.status !== "Resolved"
  ).length;

  // Run health check
  const runCheck = async (id) => {
    try {
      await axios.post(`${API}/health-checks/${id}/check`);
      await fetchDashboard();
      alert("Health check completed!");
    } catch (error) {
      console.error("Health check failed:", error);
      alert(
        error.response?.data?.message ||
        "Health check failed. Please check the backend."
      );
    }
  };

  // Open form for adding service
  const openAddForm = () => {
    setEditingId(null);

    setFormData({
      name: "",
      url: "",
      description: ""
    });

    setShowForm(true);
  };

  // Add or update service
  const addService = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`${API}/services/${editingId}`, formData);
        alert("Service updated successfully!");
      } else {
        await axios.post(`${API}/services`, formData);
        alert("Service added successfully!");
      }

      setFormData({
        name: "",
        url: "",
        description: ""
      });

      setEditingId(null);
      setShowForm(false);

      await fetchDashboard();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to save service"
      );
    }
  };

  // Edit service
  const editService = (service) => {
    setEditingId(service._id);

    setFormData({
      name: service.name,
      url: service.url,
      description: service.description || ""
    });

    setShowForm(true);
  };

  // Cancel form
  const cancelForm = () => {
    setShowForm(false);
    setEditingId(null);

    setFormData({
      name: "",
      url: "",
      description: ""
    });
  };

  // Delete service
  const deleteService = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/services/${id}`);
      await fetchDashboard();

      alert("Service deleted successfully!");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete service."
      );
    }
  };

  // Acknowledge incident
  const acknowledgeIncident = async (id) => {
    try {
      await axios.patch(`${API}/incidents/${id}/acknowledge`);
      await fetchDashboard();

      alert("Incident acknowledged!");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to acknowledge incident"
      );
    }
  };

  // Resolve incident
  const resolveIncident = async (id) => {
    try {
      await axios.patch(`${API}/incidents/${id}/resolve`);
      await fetchDashboard();

      alert("Incident resolved!");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to resolve incident"
      );
    }
  };

  // View monitoring history
  const viewHistory = async (id) => {
    try {
      const response = await axios.get(
        `${API}/health-checks/${id}/history`
      );

      console.log("History API response:", response.data);
      setHistory(
        response.data.healthChecks ||
        response.data.data ||
        response.data ||
       []
      );;

      const selectedService = services.find(
        (service) => service._id === id
      );

      setHistoryServiceName(
        selectedService?.name || "Service"
      );

      setShowHistory(true);

    } catch (error) {
      console.error("History loading failed:", error);

      alert(
        error.response?.data?.message ||
        "Unable to load monitoring history"
      );
    }
  };

  return (
    <div className="app">

      {/* Sidebar */}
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

      {/* Main Dashboard */}
      <main className="main">

        {/* Header */}
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Monitor your application health and incidents.</p>
          </div>

          <div className="header-actions">
            <button
              className="add-btn"
              onClick={openAddForm}
            >
              <Plus size={16} />
              Add Service
            </button>

            <button
              className="refresh-btn"
              onClick={fetchDashboard}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </header>

        {/* Add / Edit Service Form */}
        {showForm && (
          <form className="service-form" onSubmit={addService}>

            <div className="form-heading">
              <h2>
                {editingId ? "Edit Service" : "Register New Service"}
              </h2>

              <button
                type="button"
                className="close-btn"
                onClick={cancelForm}
                title="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <input
              type="text"
              placeholder="Service Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value
                })
              }
              required
            />

            <input
              type="url"
              placeholder="Service URL (https://example.com)"
              value={formData.url}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  url: e.target.value
                })
              }
              required
            />

            <textarea
              placeholder="Service Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value
                })
              }
            />

            <div className="form-actions">
              <button type="submit" className="add-btn">
                {editingId ? "Update Service" : "Save Service"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={cancelForm}
              >
                Cancel
              </button>
            </div>

          </form>
        )}

        {/* Welcome Section */}
        <section className="welcome">
          <div>
            <h2>Welcome to CloudPulse</h2>
            <p>
              Keep track of your services. Detect issues before they grow.
            </p>
          </div>

          <Activity size={55} />
        </section>

        {/* Statistics */}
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

        {/* Monitored Services */}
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
            <p>No services found. Add a service to get started.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>URL</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {services.map((service) => (
                    <tr key={service._id}>
                      <td>{service.name}</td>

                      <td className="url">
                        {service.url}
                      </td>

                      <td>
                        <span
                          className={`status ${service.status.toLowerCase()}`}
                        >
                          {service.status}
                        </span>
                      </td>

                      <td>
                        <div className="service-actions">

                          <button
                            className="check-btn"
                            onClick={() => runCheck(service._id)}
                          >
                            Check Now
                          </button>

                          <button
                            className="edit-btn"
                            onClick={() => editService(service)}
                          >
                            <Pencil size={15} />
                            Edit
                          </button>

                          <button
                            className="history-btn"
                            onClick={() => viewHistory(service._id)}
                          >
                            <Clock size={15} />
                            History
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => deleteService(service._id)}
                          >
                            <Trash2 size={15} />
                            Delete
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </section>

        {/* Monitoring History */}
        {showHistory && (
          <section className="content-card">

            <div className="section-heading">
              <div>
                <h2>Monitoring History - {historyServiceName}</h2>
                <p>Previous health check records</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowHistory(false)}
                title="Close history"
              >
                <X size={20} />
              </button>
            </div>

            {history.length === 0 ? (
              <p>No monitoring history available.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Status</th>
                      <th>HTTP Code</th>
                      <th>Response Time</th>
                      <th>Checked At</th>
                    </tr>
                  </thead>

                  <tbody>
                    {history.map((item) => (
                      <tr key={item._id}>
                        <td>
                          <span
                            className={`status ${item.status.toLowerCase()}`}
                          >
                            {item.status}
                          </span>
                        </td>

                        <td>{item.statusCode ?? "N/A"}</td>

                        <td>{item.responseTime} ms</td>

                        <td>
                          {new Date(item.checkedAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </section>
        )}
        <div className="chart-container">
  <h3>Response Time Trend</h3>

  <ResponsiveContainer width="100%" height={280}>
    <LineChart
      data={[...history].reverse().map((item, index) => ({
        check: `Check ${index + 1}`,
        responseTime: item.responseTime
      }))}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="check" />
      <YAxis />
      <Tooltip />
      <Line
        type="monotone"
        dataKey="responseTime"
        stroke="#2563eb"
        strokeWidth={3}
      />
    </LineChart>
  </ResponsiveContainer>
</div>
        {/* Recent Incidents */}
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

                <div className="incident-info">
                  <strong>{incident.title}</strong>
                  <p>{incident.description}</p>
                </div>

                <span
                  className={`status ${incident.status.toLowerCase()}`}
                >
                  {incident.status}
                </span>

                <div className="incident-actions">

                  {incident.status === "Open" && (
                    <button
                      className="edit-btn"
                      onClick={() => acknowledgeIncident(incident._id)}
                    >
                      Acknowledge
                    </button>
                  )}

                  {incident.status !== "Resolved" && (
                    <button
                      className="delete-btn"
                      onClick={() => resolveIncident(incident._id)}
                    >
                      Resolve
                    </button>
                  )}

                </div>
              </div>
            ))
          )}

        </section>

        {/* Footer */}
        <footer>
          CloudPulse © 2027 | Application Health & Incident Intelligence
        </footer>

      </main>
    </div>
  );
}

export default App;