import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#FFFFFF",
    padding: 30,
    fontFamily: "Helvetica",
    fontSize: 10,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  pageNumber: {
    fontSize: 10,
    color: "#000000",
  },
  filterInfo: {
    fontSize: 10,
    marginBottom: 15,
  },
  table: {
    display: "flex",
    width: "auto",
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomColor: "#000000",
    borderBottomWidth: 0.5,
    minHeight: 20,
    alignItems: "center",
  },
  tableHeaderRow: {
    flexDirection: "row",
    borderBottomColor: "#000000",
    borderBottomWidth: 1,
    paddingBottom: 2,
    marginBottom: 2,
  },
  tableCol: {
    paddingLeft: 4,
    paddingRight: 4,
  },
  tableCellHeader: {
    fontWeight: "bold",
    fontSize: 10,
  },
  tableCell: {
    fontSize: 10,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 30,
    right: 30,
    borderTopWidth: 1,
    borderTopColor: "#000000",
    paddingTop: 5,
  },
});

export interface PdfColumn {
  key: string;
  label: string;
}

interface GenericPdfDocumentProps {
  title: string;
  columns: PdfColumn[];
  data: Record<string, string | number | null | undefined>[];
  totalCount: number;
  searchQuery?: string;
}

export default function GenericPdfDocument({
  title,
  columns,
  data,
  totalCount,
  searchQuery,
}: GenericPdfDocumentProps) {
  const getColWidth = (key: string) => {
    if (key === "rowNumber") return "8%";
    const otherColsCount = columns.filter((c) => c.key !== "rowNumber").length;
    return `${92 / otherColsCount}%`;
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View fixed>
          <View style={styles.headerContainer}>
            <Text style={styles.title}>{title}</Text>
            <Text
              style={styles.pageNumber}
              render={({ pageNumber, totalPages }) =>
                `Page ${pageNumber} of ${totalPages}`
              }
            />
          </View>
          <Text style={styles.filterInfo}>
            Filtered by: {searchQuery || "None"}
          </Text>
        </View>

        <View style={styles.tableHeaderRow} fixed>
          {columns.map((col) => (
            <View
              key={col.key}
              style={{ ...styles.tableCol, width: getColWidth(col.key) }}
            >
              <Text
                style={[
                  styles.tableCellHeader,
                  col.key === "rowNumber"
                    ? { textAlign: "right", paddingRight: 8 }
                    : {},
                ]}
              >
                {col.label}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.table}>
          {data.map((row, index) => (
            <View key={index} style={styles.tableRow}>
              {columns.map((col) => (
                <View
                  key={`${index}-${col.key}`}
                  style={{ ...styles.tableCol, width: getColWidth(col.key) }}
                >
                  <Text
                    style={[
                      styles.tableCell,
                      col.key === "rowNumber"
                        ? { textAlign: "right", paddingRight: 8 }
                        : {},
                    ]}
                  >
                    {col.key === "rowNumber"
                      ? index + 1
                      : (row[col.key] ?? "-")}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.footer} fixed>
          <Text>
            {data.length} of {totalCount} records
          </Text>
        </View>
      </Page>
    </Document>
  );
}
