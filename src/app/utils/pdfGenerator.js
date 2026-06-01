export async function generatePDF(billRef) {
  if (typeof window === "undefined") return;
  const html2canvas = (await import("html2canvas")).default;
  const jsPDF = (await import("jspdf")).default;

  const element = billRef.current;
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    logging: false,
    width: element.scrollWidth,
    height: element.scrollHeight,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight) * 3.78;
  const scaledWidth = (imgWidth * ratio) / 3.78;
  const scaledHeight = (imgHeight * ratio) / 3.78;

  const x = (pdfWidth - scaledWidth) / 2;
  const y = 5;

  pdf.addImage(
    imgData,
    "PNG",
    x,
    y,
    scaledWidth,
    Math.min(scaledHeight, pdfHeight - 10),
  );

  if (scaledHeight > pdfHeight - 10) {
    let remainingHeight = scaledHeight - (pdfHeight - 10 - y);
    let currentY = -(pdfHeight - 10 - y);
    while (remainingHeight > 0) {
      pdf.addPage();
      pdf.addImage(imgData, "PNG", x, currentY, scaledWidth, scaledHeight);
      currentY -= pdfHeight;
      remainingHeight -= pdfHeight;
    }
  }

  return pdf;
}
