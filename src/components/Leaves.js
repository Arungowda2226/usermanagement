import React, { useMemo, useState } from "react";
import "../css/Leaves.css";

const TYPES = ["Casual", "Sick", "Earned", "Unpaid", "WFH"];
const STATUSES = ["Pending", "Approved", "Rejected"];

export default function Leaves() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [fromFilter, setFromFilter] = useState("");
  const [toFilter, setToFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [page, setPage] = useState(1);

  // Demo data (replace with API data)
  const [leaves, setLeaves] = useState([
    {
      id: "L-1027",
      type: "Casual",
      start: "2025-09-01",
      end: "2025-09-01",
      days: 1,
      reason: "Personal errand",
      status: "Pending",
      appliedOn: "2025-08-29",
    },
    {
      id: "L-1026",
      type: "Sick",
      start: "2025-08-22",
      end: "2025-08-23",
      days: 2,
      reason: "Fever",
      status: "Approved",
      appliedOn: "2025-08-21",
    },
    {
      id: "L-1025",
      type: "WFH",
      start: "2025-08-19",
      end: "2025-08-19",
      days: 1,
      reason: "Home repair",
      status: "Rejected",
      appliedOn: "2025-08-18",
    },
  ]);

  // Pagination
  const PAGE_SIZE = 6;

  const filtered = useMemo(() => {
    let data = [...leaves];

    if (query.trim()) {
      const q = query.toLowerCase();
      data = data.filter(
        (l) =>
          l.id.toLowerCase().includes(q) ||
          l.reason.toLowerCase().includes(q) ||
          l.type.toLowerCase().includes(q)
      );
    }
    if (typeFilter !== "All") data = data.filter((l) => l.type === typeFilter);
    if (statusFilter !== "All")
      data = data.filter((l) => l.status === statusFilter);

    if (fromFilter) data = data.filter((l) => l.start >= fromFilter);
    if (toFilter) data = data.filter((l) => l.end <= toFilter);

    return data.sort((a, b) => (a.start < b.start ? 1 : -1));
  }, [leaves, query, typeFilter, statusFilter, fromFilter, toFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function resetFilters() {
    setQuery("");
    setTypeFilter("All");
    setStatusFilter("All");
    setFromFilter("");
    setToFilter("");
    setPage(1);
  }

  function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const type = fd.get("type");
    const start = fd.get("start");
    const end = fd.get("end");
    const reason = fd.get("reason")?.trim();

    if (!type || !start || !end || !reason) {
      alert("Please fill all fields");
      return;
    }
    if (end < start) {
      alert("End date cannot be before start date");
      return;
    }

    const days =
      1 +
      Math.floor(
        (new Date(end).getTime() - new Date(start).getTime()) / (1000 * 60 * 60 * 24)
      );

    const newItem = {
      id: `L-${Math.floor(1000 + Math.random() * 9000)}`,
      type,
      start,
      end,
      days,
      reason,
      status: "Pending",
      appliedOn: new Date().toISOString().slice(0, 10),
    };

    setLeaves((prev) => [newItem, ...prev]);
    setShowForm(false);
    e.currentTarget.reset();
    setPage(1);
  }

  function statusClass(s) {
    return `status-badge ${
      s === "Approved" ? "status-approved" : s === "Rejected" ? "status-rejected" : "status-pending"
    }`;
  }

  return (
    <div className="leaves-wrap">
      {/* Header */}
      <div className="leaves-header">
        <div>
          <h2 className="leaves-title">Leave Management</h2>
          <p className="leaves-subtitle">Apply, track, and manage your leaves</p>
        </div>
        <div className="leaves-actions">
          <button className="btn ghost" onClick={resetFilters}>Reset</button>
          <button className="btn primary" onClick={() => setShowForm(true)}>+ Apply Leave</button>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="field">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search by ID, type, reason…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="field">
          <label>Type</label>
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setPage(1);
            }}
          >
            <option>All</option>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Status</label>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
          >
            <option>All</option>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>From</label>
          <input
            type="date"
            value={fromFilter}
            onChange={(e) => {
              setFromFilter(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="field">
          <label>To</label>
          <input
            type="date"
            value={toFilter}
            onChange={(e) => {
              setToFilter(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Leave ID</th>
                <th>Type</th>
                <th>Period</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Applied On</th>
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty">No leaves found</td>
                </tr>
              ) : (
                pageData.map((l) => (
                  <tr key={l.id}>
                    <td>{l.id}</td>
                    <td>{l.type}</td>
                    <td>
                      <div className="period">
                        <span>{l.start}</span>
                        <span className="sep">→</span>
                        <span>{l.end}</span>
                      </div>
                    </td>
                    <td>{l.days}</td>
                    <td className="reason">{l.reason}</td>
                    <td>
                      <span className={statusClass(l.status)}>{l.status}</span>
                    </td>
                    <td>{l.appliedOn}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination">
          <button
            className="btn ghost"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ← Prev
          </button>
          <span className="page-indicator">
            Page {page} of {totalPages}
          </span>
          <button
            className="btn ghost"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next →
          </button>
        </div>
      </div>

      {/* Apply Leave Modal */}
      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Apply for Leave</h3>
              <button className="icon-btn" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form className="modal-body" onSubmit={onSubmit}>
              <div className="grid-2">
                <div className="field">
                  <label>Type</label>
                  <select name="type" defaultValue="">
                    <option value="" disabled>Select type</option>
                    {TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Days (auto)</label>
                  <input disabled placeholder="Calculated after selecting dates" />
                </div>
                <div className="field">
                  <label>Start Date</label>
                  <input name="start" type="date" />
                </div>
                <div className="field">
                  <label>End Date</label>
                  <input name="end" type="date" />
                </div>
                <div className="field grid-span-2">
                  <label>Reason</label>
                  <textarea
                    name="reason"
                    rows={3}
                    placeholder="Brief reason for leave"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn ghost" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
