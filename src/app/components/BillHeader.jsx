"use client";

export default function BillHeader({ billData, onChange }) {
  return (
    <div className="bill-header-gradient text-white p-6 rounded-t-2xl">
      {/* Store Name */}
      <div className="text-center mb-6">
        <h1
          style={{
            fontSize: "2.2rem",
            fontWeight: "700",
            fontFamily: "'Noto Nastaliq Urdu', serif",
            textShadow: "0 2px 8px rgba(0,0,0,0.3)",
            color: "#fff",
            lineHeight: "2",
          }}
        >
          حافظ برادرز پائپس اسٹور
        </h1>

        <p
          style={{
            fontSize: "0.95rem",
            color: "#a8e6bf",
            marginTop: "10px",
            fontFamily: "'Noto Nastaliq Urdu', serif",
          }}
        >
          پائپس، فٹنگز اور پلمبنگ کا سامان
        </p>
        <div
          style={{
            width: "80px",
            height: "3px",
            background:
              "linear-gradient(90deg, transparent, #f0a500, transparent)",
            margin: "10px auto 0",
          }}
        />
      </div>

      {/* Bill Info Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "12px",
          background: "rgba(255,255,255,0.12)",
          borderRadius: "12px",
          padding: "16px",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.2)",
        }}
      >
        {/* Customer Name */}
        <div>
          <label
            style={{
              fontSize: "0.78rem",
              color: "#a8e6bf",
              display: "block",
              marginBottom: "4px",
            }}
          >
            گاہک کا نام
          </label>
          <input
            type="text"
            value={billData.customerName}
            onChange={(e) => onChange("customerName", e.target.value)}
            placeholder="نام لکھیں"
            className="no-print"
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "8px",
              padding: "8px 12px",
              color: "#fff",
              fontSize: "0.95rem",
              fontFamily: "'Noto Nastaliq Urdu', serif",
              outline: "none",
              direction: "rtl",
            }}
          />
          <div
            className="print-only"
            style={{ color: "#fff", fontSize: "1rem", fontWeight: "600" }}
          >
            {billData.customerName || "—"}
          </div>
        </div>

        {/* Customer Phone */}
        <div>
          <label
            style={{
              fontSize: "0.78rem",
              color: "#a8e6bf",
              display: "block",
              marginBottom: "4px",
            }}
          >
            فون نمبر
          </label>
          <input
            type="tel"
            value={billData.customerPhone}
            onChange={(e) => onChange("customerPhone", e.target.value)}
            placeholder="03XX-XXXXXXX"
            className="no-print"
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "8px",
              padding: "8px 12px",
              color: "#fff",
              fontSize: "0.95rem",
              fontFamily: "'Noto Nastaliq Urdu', serif",
              outline: "none",
              direction: "ltr",
              textAlign: "right",
            }}
          />
          <div
            className="print-only"
            style={{ color: "#fff", fontSize: "1rem", fontWeight: "600" }}
          >
            {billData.customerPhone || "—"}
          </div>
        </div>

        {/* Bill Number */}
        <div>
          <label
            style={{
              fontSize: "0.78rem",
              color: "#a8e6bf",
              display: "block",
              marginBottom: "4px",
            }}
          >
            بل نمبر
          </label>
          <div
            style={{
              background: "rgba(240,165,0,0.25)",
              border: "1px solid rgba(240,165,0,0.5)",
              borderRadius: "8px",
              padding: "8px 12px",
              color: "#ffd166",
              fontSize: "1.1rem",
              fontWeight: "700",
              direction: "ltr",
              textAlign: "center",
            }}
          >
            #{String(billData.billNumber).padStart(4, "0")}
          </div>
        </div>

        {/* Date */}
        <div>
          <label
            style={{
              fontSize: "0.78rem",
              color: "#a8e6bf",
              display: "block",
              marginBottom: "4px",
            }}
          >
            تاریخ
          </label>
          <input
            type="date"
            value={billData.date}
            onChange={(e) => onChange("date", e.target.value)}
            className="no-print"
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "8px",
              padding: "8px 12px",
              color: "#fff",
              fontSize: "0.95rem",
              fontFamily: "'Noto Nastaliq Urdu', serif",
              outline: "none",
              direction: "ltr",
            }}
          />
          <div
            className="print-only"
            style={{ color: "#fff", fontSize: "1rem", fontWeight: "600" }}
          >
            {billData.date || "—"}
          </div>
        </div>
      </div>
    </div>
  );
}
