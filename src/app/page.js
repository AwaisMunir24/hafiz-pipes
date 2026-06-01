"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import BillHeader from "./components/BillHeader";
import BillTable from "./components/BillTable";
import BillSummary from "./components/BillSummary";
import ActionButtons from "./components/ActionButtons";
import BillFooter from "./components/BillFooter";
import BillsListModal from "./components/BillsListModals";
import { getNextBillNumber, saveBill } from "./utils/storage";

function createEmptyItem() {
  return {
    id: Date.now() + Math.random(),
    itemName: "",
    size: "",
    qty: "",
    rate: "",
  };
}

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

export default function Home() {
  const billRef = useRef(null);
  const [showBillsList, setShowBillsList] = useState(false);
  const [toast, setToast] = useState(null);
  const [discount, setDiscount] = useState("");

  const [billData, setBillData] = useState({
    customerName: "",
    customerPhone: "",
    billNumber: 1,
    date: getTodayDate(),
  });

  const [items, setItems] = useState([
    createEmptyItem(),
    createEmptyItem(),
    createEmptyItem(),
  ]);

  useEffect(() => {
    const next = getNextBillNumber();
    setBillData((prev) => ({ ...prev, billNumber: next }));
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleBillDataChange = (field, value) => {
    setBillData((prev) => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (id, field, value) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleAddRow = () => {
    setItems((prev) => [...prev, createEmptyItem()]);
  };

  const handleDeleteRow = (id) => {
    setItems((prev) =>
      prev.length > 1 ? prev.filter((item) => item.id !== id) : prev,
    );
  };

  const getGrandTotal = useCallback(() => {
    const subtotal = items.reduce(
      (sum, item) =>
        sum + (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0),
      0,
    );
    const discountAmount = (subtotal * (parseFloat(discount) || 0)) / 100;
    return subtotal - discountAmount;
  }, [items, discount]);

  const handleSave = async () => {
    try {
      const billToSave = {
        ...billData,
        items,
        discount,
        grandTotal: getGrandTotal(),
        savedAt: new Date().toISOString(),
      };
      saveBill(billToSave);

      const { generatePDF } = await import("./utils/pdfGenerator");
      const pdf = await generatePDF(billRef);
      pdf.save(
        `بل-${String(billData.billNumber).padStart(4, "0")}-${billData.customerName || "گاہک"}.pdf`,
      );

      showToast("بل کامیابی سے محفوظ ہو گیا اور PDF ڈاؤن لوڈ ہو گئی");
    } catch (err) {
      console.error(err);
      showToast("خرابی آئی — دوبارہ کوشش کریں", "error");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNewBill = () => {
    if (confirm("کیا آپ نیا بل بنانا چاہتے ہیں؟ موجودہ بل محفوظ نہیں ہوگا۔")) {
      const nextNum = billData.billNumber + 1;
      setBillData({
        customerName: "",
        customerPhone: "",
        billNumber: nextNum,
        date: getTodayDate(),
      });
      setItems([createEmptyItem(), createEmptyItem(), createEmptyItem()]);
      setDiscount("");
    }
  };

  const handleLoadBill = (bill) => {
    setBillData({
      customerName: bill.customerName,
      customerPhone: bill.customerPhone,
      billNumber: bill.billNumber,
      date: bill.date,
    });
    setItems(bill.items || [createEmptyItem()]);
    setDiscount(bill.discount || "");
  };

  return (
    <div
      className="page-wrapper"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #e8f5eb 0%, #f8fdf9 50%, #e0f2e8 100%)",
        padding: "20px",
        direction: "rtl",
      }}
    >
      {/* Nav Bar */}
      <div
        className="nav-bar no-print"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
          padding: "0 4px",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "10px",
            padding: "8px 16px",
            fontSize: "0.85rem",
            color: "var(--text-light)",
            fontFamily: "'Noto Nastaliq Urdu', serif",
            border: "1px solid var(--border)",
            boxShadow: "0 2px 8px rgba(26,107,60,0.06)",
          }}
        >
          بلنگ سسٹم v1.0
        </div>
        <div
          style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            fontWeight: "700",
            fontSize: "1.1rem",
            color: "var(--primary)",
          }}
        >
          حافظ برادرز پائپس اسٹور
        </div>
      </div>

      {/* Main Bill Card */}
      <div
        ref={billRef}
        className="bill-container"
        style={{
          maxWidth: "850px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "20px",
          boxShadow: "0 8px 40px rgba(26,107,60,0.15)",
          overflow: "hidden",
          border: "1px solid var(--border)",
        }}
      >
        <BillHeader billData={billData} onChange={handleBillDataChange} />
        <BillTable
          items={items}
          onItemChange={handleItemChange}
          onAddRow={handleAddRow}
          onDeleteRow={handleDeleteRow}
        />
        <BillSummary
          items={items}
          discount={discount}
          onDiscountChange={setDiscount}
        />
        <BillFooter />
        <ActionButtons
          onSave={handleSave}
          onPrint={handlePrint}
          onNewBill={handleNewBill}
          onViewBills={() => setShowBillsList(true)}
        />
      </div>

      {/* Bills List Modal */}
      {showBillsList && (
        <BillsListModal
          onClose={() => setShowBillsList(false)}
          onLoad={handleLoadBill}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            background: toast.type === "error" ? "#dc2626" : "var(--primary)",
            color: "#fff",
            padding: "14px 20px",
            borderRadius: "12px",
            fontFamily: "'Noto Nastaliq Urdu', serif",
            fontSize: "0.95rem",
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
            zIndex: 9999,
            animation: "fadeIn 0.3s ease",
            maxWidth: "320px",
            direction: "rtl",
          }}
        >
          {toast.msg}
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
