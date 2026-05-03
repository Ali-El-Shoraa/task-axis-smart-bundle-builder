import { useMemo } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useItems } from "../../hooks/useItems";
import { useSelectedItems, useTotal } from "../../store/selectors";
import type { Item } from "../../types";

export const useBuilderTableLogic = () => {
  const { data, isLoading } = useItems();
  const selected = useSelectedItems();
  const total = useTotal();

  // تحسين الأداء: لا نعيد حساب الصفوف إلا إذا تغيرت البيانات أو الاختيارات
  const rows = useMemo(() => {
    const categories = Array.from(
      new Set(data?.map((item: Item) => item.category)),
    );
    return categories.map((category) => ({
      key: category,
      category,
      item: selected[category as keyof typeof selected] || null,
    }));
  }, [data, selected]);

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("PC Build Summary", 14, 20);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

    const tableData: string[][] = rows.map((row) => [
      String(row?.category),
      String(row?.item?.name || "Not Selected"),
      row?.item ? `${row?.item?.price} $` : "-",
    ]);
    autoTable(doc, {
      startY: 40,
      head: [["Component", "Product Name", "Price"]],
      body: tableData,
      theme: "grid", // أو 'striped' لشكل احترافي
      headStyles: { fillColor: [22, 119, 255] }, // لون أزرق (نفس لون Ant Design)
      styles: { font: "helvetica", fontSize: 10 },
    });

    // const finalY = (doc as any).lastAutoTable.finalY;
    const finalY = (doc as jsPDF & { lastAutoTable: { finalY: number } })
      .lastAutoTable.finalY;

    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text(`Total Estimation: ${total} $`, 14, finalY + 15);

    doc.save("my-pc-build.pdf");
  };

  return { rows, total, isLoading, exportPDF };
};
