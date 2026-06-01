"use client";

export default function BillSummary({ items, discount, onDiscountChange }) {
  const subtotal = items.reduce((sum, item) => {
    return sum + (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0);
  }, 0);

  const discountAmount = (subtotal * (parseFloat(discount) || 0)) / 100;
  const grandTotal = subtotal - discountAmount;

  const fmt = (num) =>
    num.toLocaleString("ur-PK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div
      style={{
        padding: "0 20px 20px",
        display: "flex",
        justifyContent: "flex-end",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #f0faf3, #e8f5eb)",
          border: "1px solid var(--border)",
          borderRadius: "14px",
          padding: "20px 24px",
          minWidth: "300px",
          boxShadow: "0 4px 16px rgba(26,107,60,0.1)",
        }}
      >
        <h3
          style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            color: "var(--primary-dark)",
            fontSize: "1rem",
            marginBottom: "14px",
            textAlign: "right",
            borderBottom: "1px solid var(--border)",
            paddingBottom: "8px",
          }}
        >
          خلاصہ
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {/* Subtotal */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontWeight: "700",
                color: "var(--text-medium)",
                fontSize: "0.9rem",
                direction: "ltr",
              }}
            >
              ₨ {fmt(subtotal)}
            </span>
            <span
              style={{
                fontFamily: "'Noto Nastaliq Urdu', serif",
                color: "var(--text-medium)",
                fontSize: "0.9rem",
              }}
            >
              ذیلی کل
            </span>
          </div>

          {/* Discount */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span
                style={{
                  color: "#dc2626",
                  fontSize: "0.85rem",
                  direction: "ltr",
                }}
              >
                - ₨ {fmt(discountAmount)}
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#fff",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  overflow: "hidden",
                }}
              >
                <input
                  type="number"
                  value={discount}
                  onChange={(e) => onDiscountChange(e.target.value)}
                  min="0"
                  max="100"
                  placeholder="0"
                  className="no-print"
                  style={{
                    width: "52px",
                    border: "none",
                    padding: "4px 6px",
                    fontSize: "0.85rem",
                    textAlign: "center",
                    outline: "none",
                    direction: "ltr",
                  }}
                />
                <span
                  style={{
                    padding: "4px 6px",
                    background: "#f0faf3",
                    fontSize: "0.85rem",
                    color: "var(--text-medium)",
                    borderLeft: "1px solid var(--border)",
                  }}
                >
                  %
                </span>
              </div>
              <div
                className="print-only"
                style={{ fontSize: "0.85rem", color: "#dc2626" }}
              >
                {discount || 0}%
              </div>
            </div>
            <span
              style={{
                fontFamily: "'Noto Nastaliq Urdu', serif",
                color: "var(--text-medium)",
                fontSize: "0.9rem",
              }}
            >
              رعایت
            </span>
          </div>

          {/* Grand Total */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "var(--primary)",
              color: "#fff",
              borderRadius: "10px",
              padding: "12px 16px",
              marginTop: "6px",
            }}
          >
            <span
              style={{
                fontWeight: "700",
                fontSize: "1.15rem",
                direction: "ltr",
              }}
            >
              ₨ {fmt(grandTotal)}
            </span>
            <span
              style={{
                fontFamily: "'Noto Nastaliq Urdu', serif",
                fontSize: "1rem",
                fontWeight: "600",
              }}
            >
              کل واجب الادا
            </span>
          </div>
        </div>

        {/* Items count */}
        <div
          style={{
            marginTop: "12px",
            textAlign: "center",
            fontSize: "0.8rem",
            color: "var(--text-light)",
            fontFamily: "'Noto Nastaliq Urdu', serif",
          }}
        >
          کل اشیاء: {items.length}
        </div>
      </div>
    </div>
  );
}
