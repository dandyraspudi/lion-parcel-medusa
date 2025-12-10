import {
  convertDecimalWithComma,
  dateToDateString,
  ellipsisString
} from "@/app/infrastructures/misc/Utils";
import { CargoData } from "@/domain/entities/Cargo";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import capitalize from "lodash/capitalize";

let doc: any;

const drawCellDataConditions = (cell: any): Array<boolean> => [
  cell.column.dataKey === "pieces" &&
    (cell.row.section === "head" || cell.row.section === "body"),
  cell.column.dataKey === "grossWeight" &&
    (cell.row.section === "head" || cell.row.section === "body"),
  cell.column.dataKey === "volumeWeight" &&
    (cell.row.section === "head" || cell.row.section === "body"),
  cell.column.dataKey === "productType" && cell.row.section === "body",
  cell.column.dataKey === "origin" && cell.row.section === "body",
  cell.column.dataKey === "destination" && cell.row.section === "body"
];

const drawCellData = (cell: any) => {
  if (drawCellDataConditions(cell)[0]) {
    cell.row.cells[3].styles = {
      ...cell.row.cells[3].styles,
      halign: "center"
    };
  }
  if (drawCellDataConditions(cell)[1]) {
    cell.row.cells[4].styles = {
      ...cell.row.cells[4].styles,
      halign: "center"
    };
  }
  if (drawCellDataConditions(cell)[2]) {
    cell.row.cells[5].styles = {
      ...cell.row.cells[5].styles,
      halign: "center"
    };
  }
  // rectangle behind product
  if (drawCellDataConditions(cell)[3]) {
    const highestCell =
      cell.row.cells[7].text.length > cell.row.cells[6].text.length
        ? cell.row.cells[7].text.length
        : cell.row.cells[6].text.length;
    doc.setFillColor("#ebecf0");
    doc.roundedRect(
      cell.row.cells[6].x,
      cell.row.cells[6].y + (1.275 * highestCell + 2.0333),
      cell.row.cells[6].contentWidth,
      4,
      1,
      1,
      "F"
    );
    doc.setFillColor("#fff");
  }
  // rectangle behind origin
  if (drawCellDataConditions(cell)[4]) {
    const highestCell =
      cell.row.cells[7].text.length > cell.row.cells[6].text.length
        ? cell.row.cells[7].text.length
        : cell.row.cells[6].text.length;
    doc.setFillColor("#ebecf0");
    doc.roundedRect(
      cell.row.cells[8].x,
      cell.row.cells[8].y + (1.275 * highestCell + 2.0333),
      cell.row.cells[8].contentWidth,
      4,
      1,
      1,
      "F"
    );
    doc.setFillColor("#fff");
  }
  // rectangle behind origin
  if (drawCellDataConditions(cell)[5]) {
    const highestCell =
      cell.row.cells[7].text.length > cell.row.cells[6].text.length
        ? cell.row.cells[7].text.length
        : cell.row.cells[6].text.length;
    doc.setFillColor("#ebecf0");
    doc.roundedRect(
      cell.row.cells[9].x,
      cell.row.cells[9].y + (1.275 * highestCell + 2.0333),
      cell.row.cells[9].contentWidth,
      4,
      1,
      1,
      "F"
    );
    doc.setFillColor("#fff");
  }
};
const manifestPdf = async (
  dataHead: CargoData,
  data: any[],
  logo: string,
  barcode: string,
  qrcode: string
) => {
  doc = new jsPDF("p", "mm", "a4", true);
  const columns = [
    { header: "No.", dataKey: "no" },
    { header: "No. Bag", dataKey: "bagNo" },
    {
      header: "No. STT",
      dataKey: "sttNo"
    },
    { header: "Total\nKoli", dataKey: "pieces" },
    { header: "Berat\nKotor", dataKey: "grossWeight" },
    { header: "Berat\nDimensi", dataKey: "volumeWeight" },
    { header: "Produk", dataKey: "productType" },
    { header: "Komoditas", dataKey: "commodity" },
    { header: "Origin", dataKey: "origin" },
    { header: "Dest.", dataKey: "destination" }
  ];

  const columnStyles = {
    0: { cellWidth: 8 },
    1: { cellWidth: 28 },
    2: { cellWidth: 28 },
    3: { cellWidth: 13 },
    4: { cellWidth: 13 },
    5: { cellWidth: 13 },
    6: { cellWidth: 20 },
    7: { cellWidth: 37 },
    8: { cellWidth: 15 },
    9: { cellWidth: 15 }
  };

  doc.addImage(logo, "PNG", 160, 11, 40, 9, "logo", "FAST");
  doc.addImage(barcode, "PNG", 158, 63, 42, 12.49, "barcode", "FAST");
  doc.addImage(qrcode, "PNG", 158, 30, 29, 29, "qrcode", "FAST", 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor("#4d4d4d");
  doc.text("Cargo Manifest", 10, 18);
  doc.setFillColor("#e0e0e0");
  doc.rect(10, 25, 190, 0.2, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);

  // left column
  doc.setTextColor("#4d4d4d");
  doc.setFillColor("#ebecf0");

  doc.text("Kota Asal", 10, 35);
  doc.text(`: ${dataHead.originCityCode} - ${dataHead.originCityName}`, 38, 35);

  doc.text("Kota Tujuan", 10, 42);
  doc.text(
    `: ${dataHead.destinationCityCode} - ${dataHead.destinationCityName}`,
    38,
    42
  );

  doc.text("No. Kargo", 10, 49);
  doc.text(`: ${dataHead.cargoNumber}`, 38, 49);

  doc.text("Tipe Kargo", 10, 56);
  doc.text(`: ${capitalize(dataHead.cargoType)}`, 38, 56);

  doc.text("Nama Partner", 10, 63);
  doc.text(`: ${ellipsisString(dataHead.partnerName, 41)}`, 38, 63);

  doc.text("Komoditas Kargo", 10, 70);
  doc.text(`: ${dataHead.cargoCommodity}`, 38, 70);

  doc.text("Produk Kargo", 10, 77);
  doc.text(`: ${dataHead.cargoProduct}`, 38, 77);

  doc.text("Tanggal Keberangkatan", 10, 84);
  doc.text(`: ${dateToDateString(dataHead.departureDate)}`, 38, 84);

  doc.text("Tanggal Kedatangan", 10, 91);
  doc.text(`: ${dateToDateString(dataHead.arrivalDate)}`, 38, 91);

  // right column
  doc.setTextColor("#4d4d4d");
  doc.setFillColor("#ebecf0");

  doc.text("Total STT", 85, 35);
  doc.text(`: ${dataHead.totalStt}`, 125, 35);

  doc.text("Total Koli", 85, 42);
  doc.text(`: ${dataHead.totalPieces}`, 125, 42);

  doc.text("Total Berat Kotor", 85, 49);
  doc.text(
    `: ${convertDecimalWithComma(dataHead.totalGrossWeight, 2)} Kg`,
    125,
    49
  );

  doc.text("Total Berat Dimensi", 85, 56);
  doc.text(
    `: ${convertDecimalWithComma(dataHead.totalVolumeWeight, 2)} Kg`,
    125,
    56
  );

  doc.text("Total Aktual Kargo Berat Kotor", 85, 63);
  doc.text(
    `: ${convertDecimalWithComma(dataHead.totalActualCargoGrossWeight, 2)} Kg`,
    125,
    63
  );

  doc.text("Total Aktual Kargo Berat Dimensi", 85, 70);
  doc.text(
    `: ${convertDecimalWithComma(dataHead.totalActualCargoVolumeWeight, 2)} Kg`,
    125,
    70
  );

  doc.text("Total Est. Kargo Berat Kotor", 85, 77);
  doc.text(
    `: ${convertDecimalWithComma(dataHead.totalEstCargoGrossWeight, 2)} Kg`,
    125,
    77
  );

  doc.text("Total Est. Kargo Berat Dimensi", 85, 84);
  doc.text(
    `: ${convertDecimalWithComma(dataHead.totalEstCargoVolumeWeight, 2)} Kg`,
    125,
    84
  );

  let lastPage = 0;
  let lastY = 0;
  let lastHeight = 0;
  const dataLength = data.length;
  doc.autoTable({
    body: data,
    columns: columns,
    theme: "plain",
    startY: doc.internal.getCurrentPageInfo().pageNumber === 1 ? 101 : 0,
    margin: { top: 7, left: 10, right: 10, bottom: 7 },
    headStyles: {
      font: "helvetica",
      fontStyle: "bold",
      fillColor: "#f5f6f7",
      textColor: "#1a1421",
      fontSize: 6,
      halign: "left",
      cellPadding: { top: 4, right: 2, bottom: 4, left: 2 }
    },
    bodyStyles: {
      font: "helvetica",
      fontStyle: "normal",
      textColor: "#1a1421",
      fontSize: 7,
      halign: "left",
      valign: "middle",
      cellPadding: { top: 4, right: 2, bottom: 4, left: 2 },
      cellWidth: "auto"
    },
    columnStyles: columnStyles,
    didDrawCell: (cell: any) => {
      // top-border
      if (cell.row.cells[0].text[0] !== "" && cell.section === "body") {
        doc.setFillColor("#e0e0e0");
        doc.rect(
          cell.row.cells[0].x - 0.05,
          cell.row.cells[0].y - 0.05,
          190,
          0.2,
          "F"
        );
        doc.setFillColor("#fff");
      }
    },
    willDrawCell: (cell: any) => {
      drawCellData(cell);
      lastPage = cell.pageNumber;
      lastY = cell.cursor.y;
      lastHeight = cell.row.height;
      if (cell.row.index === dataLength - 2 && lastY + lastHeight + 20 > 270) {
        cell.cell.contentHeight = 100;
        cell.row.height = 100;
      }
    }
  });
  lastY = lastY + lastHeight + 20;
  lastY = lastY > 270 ? 270 : lastY;
  doc.setPage(lastPage);
  doc.setFontSize(8);
  doc.text("Kurir", 50 + 90, lastY);
  doc.text("(.................................)", 40 + 90, lastY + 20);
  doc.text("Operations Supervisor", 80 + 90, lastY);
  doc.text("(.................................)", 80 + 90, lastY + 20);

  doc.setProperties({
    title: "Cargo Manifest"
  });

  doc.autoPrint();

  window.open(doc.output("bloburl"), "_blank");
};

export default manifestPdf;
