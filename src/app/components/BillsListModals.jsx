"use client";
import { getAllBills, deleteBill } from "../utils/storage";
import { useState, useEffect } from "react";

export default function BillsListModal({ onClose, onLoad }) {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    setBills(getAllBills().sort((a, b) => b.billNumber - a.billNumber));
  }, []);

  const handleDelete = (billNumber) => {
    if (confirm("کیا آپ واقعی یہ بل حذف کرنا چاہتے ہیں؟")) {
      deleteBill(billNumber);
      setBills((prev) => prev.filter((b) => b.billNumber !== billNumber));
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "700px",
          maxHeight: "80vh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "var(--primary)",
            color: "#fff",
            padding: "16px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "none",
              color: "#fff",
              borderRadius: "6px",
              padding: "4px 10px",
              cursor: "pointer",
              fontSize: "1.1rem",
            }}
          >
            ✕
          </button>
          <h2
            style={{
              fontFamily: "'Noto Nastaliq Urdu', serif",
              fontSize: "1.2rem",
              fontWeight: "700",
            }}
          >
            محفوظ شدہ بلوں کی فہرست
          </h2>
        </div>

        {/* List */}
        <div style={{ overflowY: "auto", padding: "16px", flex: 1 }}>
          {bills.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "40px",
                color: "var(--text-light)",
                fontFamily: "'Noto Nastaliq Urdu', serif",
                fontSize: "1rem",
              }}
            >
              کوئی محفوظ بل نہیں ملا
            </div>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {bills.map((bill) => (
                <div
                  key={bill.billNumber}
                  style={{
                    background: "var(--row-even)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    padding: "14px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => handleDelete(bill.billNumber)}
                      style={{
                        background: "#fee2e2",
                        border: "none",
                        borderRadius: "6px",
                        padding: "6px 12px",
                        cursor: "pointer",
                        color: "#dc2626",
                        fontFamily: "'Noto Nastaliq Urdu', serif",
                        fontSize: "0.85rem",
                      }}
                    >
                      حذف
                    </button>
                    <button
                      onClick={() => {
                        onLoad(bill);
                        onClose();
                      }}
                      style={{
                        background: "var(--primary)",
                        border: "none",
                        borderRadius: "6px",
                        padding: "6px 12px",
                        cursor: "pointer",
                        color: "#fff",
                        fontFamily: "'Noto Nastaliq Urdu', serif",
                        fontSize: "0.85rem",
                      }}
                    >
                      کھولیں
                    </button>
                  </div>
                  <div style={{ textAlign: "right", flex: 1 }}>
                    <div
                      style={{
                        fontFamily: "'Noto Nastaliq Urdu', serif",
                        fontWeight: "700",
                        color: "var(--primary-dark)",
                        fontSize: "0.95rem",
                      }}
                    >
                      {bill.customerName || "نامعلوم گاہک"}
                    </div>
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--text-light)",
                        direction: "ltr",
                        textAlign: "right",
                      }}
                    >
                      #{String(bill.billNumber).padStart(4, "0")} — {bill.date}
                    </div>
                    <div
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: "700",
                        color: "var(--primary)",
                      }}
                    >
                      ₨{" "}
                      {(bill.grandTotal || 0).toLocaleString("ur-PK", {
                        minimumFractionDigits: 2,
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
