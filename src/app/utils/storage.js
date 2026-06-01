const BILL_NUMBER_KEY = "hafiz_bill_number";
const BILLS_KEY = "hafiz_bills";

export function getNextBillNumber() {
  if (typeof window === "undefined") return 1;
  const current = parseInt(localStorage.getItem(BILL_NUMBER_KEY) || "0", 10);
  return current + 1;
}

export function saveBillNumber(num) {
  if (typeof window === "undefined") return;
  localStorage.setItem(BILL_NUMBER_KEY, String(num));
}

export function getCurrentBillNumber() {
  if (typeof window === "undefined") return 1;
  const val = parseInt(localStorage.getItem(BILL_NUMBER_KEY) || "0", 10);
  return val === 0 ? 1 : val;
}

export function saveBill(billData) {
  if (typeof window === "undefined") return;
  const bills = getAllBills();
  const existing = bills.findIndex((b) => b.billNumber === billData.billNumber);
  if (existing >= 0) {
    bills[existing] = billData;
  } else {
    bills.push(billData);
    saveBillNumber(billData.billNumber);
  }
  localStorage.setItem(BILLS_KEY, JSON.stringify(bills));
}

export function getAllBills() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(BILLS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function getBillByNumber(num) {
  return getAllBills().find((b) => b.billNumber === num) || null;
}

export function deleteBill(billNumber) {
  if (typeof window === "undefined") return;
  const bills = getAllBills().filter((b) => b.billNumber !== billNumber);
  localStorage.setItem(BILLS_KEY, JSON.stringify(bills));
}
