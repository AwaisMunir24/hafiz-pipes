"use client";

export default function BillTable({
  items,
  onItemChange,
  onAddRow,
  onDeleteRow,
}) {
  return (
    <div style={{ padding: "20px" }}>
      <div
        style={{
          overflowX: "auto",
          borderRadius: "12px",
          border: "1px solid var(--border)",
          boxShadow: "0 2px 12px rgba(26,107,60,0.08)",
        }}
      >
        <table
          className="bill-table"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              {[
                { label: "سر نمبر", width: "60px" },
                { label: "آئٹم کا نام", width: "auto" },
                { label: "سائز", width: "100px" },
                { label: "مقدار", width: "80px" },
                { label: "قیمت (فی یونٹ)", width: "120px" },
                { label: "کل رقم", width: "120px" },
                { label: "", width: "50px" },
              ].map((col, i) => (
                <th
                  key={i}
                  style={{
                    background: "var(--primary)",
                    color: "#fff",
                    padding: "12px 10px",
                    fontSize: "0.88rem",
                    fontWeight: "600",
                    fontFamily: "'Noto Nastaliq Urdu', serif",
                    textAlign: "center",
                    width: col.width,
                    borderBottom: "2px solid var(--primary-dark)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr
                key={item.id}
                className={index % 2 === 0 ? "row-even" : ""}
                style={{
                  background:
                    index % 2 === 0 ? "var(--row-even)" : "var(--row-odd)",
                  transition: "background 0.15s",
                }}
              >
                {/* Sr # */}
                <td
                  style={{
                    textAlign: "center",
                    padding: "8px 6px",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                    color: "var(--primary)",
                    borderBottom: "1px solid var(--border-light)",
                  }}
                >
                  {index + 1}
                </td>

                {/* Item Name */}
                <td
                  style={{
                    padding: "6px 8px",
                    borderBottom: "1px solid var(--border-light)",
                  }}
                >
                  <input
                    type="text"
                    value={item.itemName}
                    onChange={(e) =>
                      onItemChange(item.id, "itemName", e.target.value)
                    }
                    placeholder="آئٹم کا نام"
                    className="no-print"
                    style={{
                      width: "100%",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      padding: "6px 10px",
                      fontSize: "0.9rem",
                      fontFamily: "'Noto Nastaliq Urdu', serif",
                      background: "#fff",
                      color: "var(--text-dark)",
                      outline: "none",
                      direction: "rtl",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--primary-light)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "var(--border)")
                    }
                  />
                  <div
                    className="print-only"
                    style={{
                      textAlign: "right",
                      fontSize: "0.9rem",
                      padding: "4px 10px",
                    }}
                  >
                    {item.itemName}
                  </div>
                </td>

                {/* Size - English */}
                <td
                  style={{
                    padding: "6px 8px",
                    borderBottom: "1px solid var(--border-light)",
                  }}
                >
                  <input
                    type="text"
                    value={item.size}
                    onChange={(e) =>
                      onItemChange(item.id, "size", e.target.value)
                    }
                    placeholder='e.g. 1/2"'
                    className="size-input no-print"
                    style={{
                      width: "100%",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      padding: "6px 8px",
                      fontSize: "0.85rem",
                      fontFamily: "'Courier New', monospace",
                      background: "#fff",
                      color: "var(--text-dark)",
                      outline: "none",
                      direction: "ltr",
                      textAlign: "center",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--primary-light)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "var(--border)")
                    }
                  />
                  <div
                    className="print-only"
                    style={{
                      textAlign: "center",
                      fontSize: "0.85rem",
                      fontFamily: "monospace",
                      padding: "4px",
                    }}
                  >
                    {item.size}
                  </div>
                </td>

                {/* Quantity */}
                <td
                  style={{
                    padding: "6px 8px",
                    borderBottom: "1px solid var(--border-light)",
                  }}
                >
                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) =>
                      onItemChange(item.id, "qty", e.target.value)
                    }
                    placeholder="0"
                    min="0"
                    className="no-print"
                    style={{
                      width: "100%",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      padding: "6px 8px",
                      fontSize: "0.9rem",
                      background: "#fff",
                      color: "var(--text-dark)",
                      outline: "none",
                      direction: "ltr",
                      textAlign: "center",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--primary-light)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "var(--border)")
                    }
                  />
                  <div
                    className="print-only"
                    style={{
                      textAlign: "center",
                      fontSize: "0.9rem",
                      padding: "4px",
                    }}
                  >
                    {item.qty}
                  </div>
                </td>

                {/* Rate */}
                <td
                  style={{
                    padding: "6px 8px",
                    borderBottom: "1px solid var(--border-light)",
                  }}
                >
                  <input
                    type="number"
                    value={item.rate}
                    onChange={(e) =>
                      onItemChange(item.id, "rate", e.target.value)
                    }
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="no-print"
                    style={{
                      width: "100%",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      padding: "6px 8px",
                      fontSize: "0.9rem",
                      background: "#fff",
                      color: "var(--text-dark)",
                      outline: "none",
                      direction: "ltr",
                      textAlign: "center",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--primary-light)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "var(--border)")
                    }
                  />
                  <div
                    className="print-only"
                    style={{
                      textAlign: "center",
                      fontSize: "0.9rem",
                      padding: "4px",
                    }}
                  >
                    {parseFloat(item.rate || 0).toFixed(2)}
                  </div>
                </td>

                {/* Total */}
                <td
                  style={{
                    textAlign: "center",
                    padding: "8px 10px",
                    fontWeight: "700",
                    fontSize: "0.95rem",
                    color: "var(--primary-dark)",
                    borderBottom: "1px solid var(--border-light)",
                    background: index % 2 === 0 ? "#e8f5eb" : "#f0faf3",
                  }}
                >
                  ₨{" "}
                  {(
                    (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0)
                  ).toLocaleString("ur-PK", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>

                {/* Delete */}
                <td
                  style={{
                    textAlign: "center",
                    padding: "6px",
                    borderBottom: "1px solid var(--border-light)",
                  }}
                  className="delete-row-btn no-print"
                >
                  <button
                    onClick={() => onDeleteRow(item.id)}
                    title="حذف کریں"
                    style={{
                      background: "#fee2e2",
                      border: "none",
                      borderRadius: "6px",
                      width: "30px",
                      height: "30px",
                      cursor: "pointer",
                      color: "#dc2626",
                      fontSize: "1rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "auto",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.background = "#fca5a5")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.background = "#fee2e2")
                    }
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Row Button */}
      <div
        className="add-row-btn no-print"
        style={{
          marginTop: "12px",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <button
          onClick={onAddRow}
          style={{
            background: "var(--primary)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "10px 22px",
            fontSize: "0.95rem",
            fontFamily: "'Noto Nastaliq Urdu', serif",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 2px 8px rgba(26,107,60,0.2)",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--primary-light)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "var(--primary)")
          }
        >
          <span style={{ fontSize: "1.2rem" }}>+</span>
          نئی قطار شامل کریں
        </button>
      </div>
    </div>
  );
}
