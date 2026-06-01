"use client";

export default function BillFooter() {
  return (
    <div
      style={{
        padding: "16px 20px",
        borderTop: "1px solid var(--border-light)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: "'Noto Nastaliq Urdu', serif",
          fontSize: "0.85rem",
          color: "var(--text-light)",
          lineHeight: "1.7",
        }}
      >
        <p style={{ fontWeight: "600", color: "var(--primary)" }}>
          حافظ برادرز پائپس اسٹور
        </p>
        <p>خریداری کا شکریہ — دوبارہ تشریف لائیں</p>
        <p style={{ fontSize: "0.78rem", marginTop: "4px" }}>
          یہ ایک کمپیوٹر سے تیار کردہ رسید ہے
        </p>
      </div>
    </div>
  );
}
