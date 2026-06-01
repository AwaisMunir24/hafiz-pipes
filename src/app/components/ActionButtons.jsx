"use client";
import { useState } from "react";

export default function ActionButtons({
  onSave,
  onPrint,
  onNewBill,
  onViewBills,
}) {
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave();
    setSaving(false);
  };

  const btnBase = {
    border: "none",
    borderRadius: "10px",
    padding: "12px 22px",
    fontSize: "0.95rem",
    fontFamily: "'Noto Nastaliq Urdu', serif",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontWeight: "600",
    transition: "all 0.2s",
    boxShadow: "0 3px 10px rgba(0,0,0,0.12)",
  };

  return (
    <div
      className="action-buttons-row no-print"
      style={{
        display: "flex",
        gap: "12px",
        padding: "16px 20px 20px",
        justifyContent: "center",
        flexWrap: "wrap",
        borderTop: "1px solid var(--border-light)",
      }}
    >
      {/* New Bill */}
      <button
        onClick={onNewBill}
        style={{
          ...btnBase,
          background: "#fff",
          color: "var(--primary)",
          border: "2px solid var(--primary)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#f0faf3";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#fff";
        }}
      >
        <span>📄</span>
        نیا بل
      </button>

      {/* View Bills */}
      <button
        onClick={onViewBills}
        style={{
          ...btnBase,
          background: "#fff",
          color: "#6366f1",
          border: "2px solid #6366f1",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#eef2ff";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#fff";
        }}
      >
        <span>📋</span>
        بلوں کی فہرست
      </button>

      {/* Print */}
      <button
        onClick={onPrint}
        style={{
          ...btnBase,
          background: "#0ea5e9",
          color: "#fff",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#0284c7";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#0ea5e9";
        }}
      >
        <span>🖨️</span>
        پرنٹ کریں
      </button>

      {/* Save as PDF */}
      <button
        onClick={handleSave}
        disabled={saving}
        style={{
          ...btnBase,
          background: saving ? "#6b8f73" : "var(--primary)",
          color: "#fff",
          opacity: saving ? 0.8 : 1,
        }}
        onMouseEnter={(e) => {
          if (!saving)
            e.currentTarget.style.background = "var(--primary-light)";
        }}
        onMouseLeave={(e) => {
          if (!saving) e.currentTarget.style.background = "var(--primary)";
        }}
      >
        <span>{saving ? "⏳" : "💾"}</span>
        {saving ? "محفوظ ہو رہا ہے..." : "محفوظ کریں (PDF)"}
      </button>
    </div>
  );
}
