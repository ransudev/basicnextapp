"use client";

import React, { useState } from "react";
import ExcelJS from "exceljs";
import ConfirmModal from "@/components/ConfirmModal";

interface ExcelColumn {
  header: string;
  key: string;
  width?: number;
}

interface DownloadExcelButtonProps {
  filename: string;
  sheetName: string;
  columns: ExcelColumn[];
  data: Record<string, string | number | null | undefined>[];
}

export default function DownloadExcelButton({
  filename,
  sheetName,
  columns,
  data,
}: DownloadExcelButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    const confirmed = await ConfirmModal(`Download ${sheetName} to Excel?`, {
      okText: "Yes, Download",
      cancelText: "Cancel",
      okColor: "bg-green-600 hover:bg-green-700",
    });
    if (!confirmed) return;
    setIsGenerating(true);
    try {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet(sheetName);
      worksheet.columns = columns.map((c) => ({
        header: c.header,
        key: c.key,
        width: c.width ?? 15,
      }));
      data.forEach((row) => worksheet.addRow(row));
      worksheet.getRow(1).font = { bold: true };
      const buffer = await workbook.xlsx.writeBuffer();
      const blob = new Blob([buffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="rounded-md bg-green-600 px-5 py-2 text-sm font-semibold text-white hover:bg-green-700 transition-colors shadow-sm whitespace-nowrap"
      disabled={isGenerating}
      title="Download Excel"
    >
      {isGenerating ? "Preparing Excel..." : "Download Excel"}
    </button>
  );
}
