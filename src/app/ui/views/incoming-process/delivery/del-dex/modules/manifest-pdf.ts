import { jsPDF } from "jspdf";
import "jspdf-autotable";

let doc: any;

const drawCellData = (cell: any) => {
  if (
    cell.column.dataKey === "grossWeight" &&
    (cell.row.section === "head" || cell.row.section === "body")
  ) {
    cell.row.cells[7].styles = {
      ...cell.row.cells[7].styles,
      halign: "center"
    };
  }
  if (
    cell.column.dataKey === "volumeWeight" &&
    (cell.row.section === "head" || cell.row.section === "body")
  ) {
    cell.row.cells[8].styles = {
      ...cell.row.cells[8].styles,
      halign: "center"
    };
  }
  // rectangle behind product
  if (cell.column.dataKey === "product" && cell.row.section === "body") {
    doc.setFillColor("#ebecf0");
    cell.row.cells[4].raw.split("\n\n").map(() => {
      doc.roundedRect(
        cell.row.cells[4].x,
        cell.row.cells[4].y +
          cell.row.cells[5].contentHeight /
            (3.2883 * Math.pow(cell.row.cells[5].text.length, -0.174)),
        cell.row.cells[4].contentWidth,
        4,
        1,
        1,
        "F"
      );
    });
    doc.setFillColor("#fff");
  }
  // rectangle behind status
  if (cell.column.dataKey === "status" && cell.row.section === "body") {
    doc.setFillColor("#ebecf0");
    cell.row.cells[9].raw.split("\n\n").map(() => {
      doc.roundedRect(
        cell.row.cells[9].x,
        cell.row.cells[9].y + (1.275 * cell.row.cells[5].text.length + 2.0333),
        cell.row.cells[9].contentWidth,
        4,
        1,
        1,
        "F"
      );
    });
    doc.setFillColor("#fff");
  }
};

const generateManifest = async (data: any, logo: string) => {
  doc = new jsPDF("l", "mm", "a4", true);

  const pdfWidth = doc.internal.pageSize.width;
  const logoProperties = doc.getImageProperties(logo);
  const logoAspectRatio = logoProperties.height / logoProperties.width;

  const imageWidth = 40;
  const imageHeight = logoAspectRatio * 40;
  doc.addImage(
    logo,
    "PNG",
    pdfWidth - imageWidth - 9,
    11,
    imageWidth,
    imageHeight,
    "logo",
    "FAST",
    0
  );
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor("#4d4d4d");
  doc.text("STI-DEST Manifest", 10, 18);
  doc.setFillColor("#e0e0e0");
  doc.rect(10, 25, 275, 0.2, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);

  // left column
  doc.setTextColor("#4d4d4d");
  doc.setFillColor("#ebecf0");

  doc.text("Nama Consolidator", 10, 35);
  doc.text(`: LION PARCEL TBK`, 33, 35);

  doc.text("Arrival City", 10, 42);
  doc.text(`: CGK - Jakarta`, 33, 42);

  doc.text("Tanggal", 10, 49);
  doc.text(`: 1 Desember 2020`, 33, 49);

  doc.text("Tipe Kargo", 10, 56);
  doc.text(`: Truck`, 33, 56);

  doc.text("No. Kendaraan", 10, 63);
  doc.text(`: B 9090 RFS`, 33, 63);

  // right column
  doc.setTextColor("#4d4d4d");
  doc.setFillColor("#ebecf0");

  doc.text("Total STT", 150, 35);
  doc.text(`: 35`, 175, 35);

  doc.text("Total Koli", 150, 42);
  doc.text(`: 49`, 175, 42);

  doc.text("Total Gross Weight", 150, 49);
  doc.text(`: 120 Kg`, 175, 49);

  doc.text("Total Volume Weight", 150, 56);
  doc.text(`: 180 Kg`, 175, 56);

  doc.text("Tanggal Dibuat", 150, 63);
  doc.text(`: 01 Desember 2020`, 175, 63);

  let lastPage = 0;
  let lastY = 0;
  let lastHeight = 0;
  const dataLength = data.length;
  doc.autoTable({
    body: data,
    columns: [
      { header: "No.", dataKey: "no" },
      { header: "No. Bag", dataKey: "noBag" },
      { header: "No. STT", dataKey: "sttNo" },
      { header: "No. STT Pieces", dataKey: "sttPiecesNo" },
      { header: "Produk", dataKey: "product" },
      { header: "Komoditas", dataKey: "commodity" },
      { header: "Koli", dataKey: "koli" },
      { header: "Gross\nWeight", dataKey: "grossWeight" },
      { header: "Volume\nWeight", dataKey: "volumeWeight" },
      { header: "Status", dataKey: "status" },
      { header: "Catatan", dataKey: "catatan" }
    ],
    theme: "plain",
    startY: doc.internal.getCurrentPageInfo().pageNumber === 1 ? 73 : 0,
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
      fillColor: "#fff",
      textColor: "#1a1421",
      fontSize: 7,
      halign: "left",
      valign: "middle",
      lineColor: "#ffffff",
      lineWidth: { top: 0, right: 0, bottom: 0.2, left: 0 },
      cellPadding: { top: 4, right: 2, bottom: 4, left: 2 },
      cellWidth: "auto"
    },
    columnStyles: {
      5: { cellWidth: 25 },
      10: { cellWidth: 25 }
    },
    willDrawCell: (cell: any) => {
      drawCellData(cell);
      lastPage = cell.pageNumber;
      lastY = cell.cursor.y;
      lastHeight = cell.row.height;
      if (cell.row.index === dataLength - 2 && lastY + lastHeight + 20 > 180) {
        cell.cell.contentHeight = 100;
        cell.row.height = 100;
      }
    },
    didDrawCell: (cell: any) => {
      // top-border
      if (cell.row.cells[6].text[0].slice(0, 2) === "1/") {
        doc.setFillColor("#e0e0e0");
        doc.rect(
          cell.row.cells[0].x + 0.05,
          cell.row.cells[0].y - 0.05,
          277,
          0.2,
          "F"
        );
        doc.setFillColor("#fff");
      }
    }
  });
  lastY = lastY + lastHeight + 20;
  lastY = lastY > 180 ? 180 : lastY;
  doc.setPage(lastPage);
  doc.setFontSize(8);
  doc.text("Station Admin", 89 + 90, lastY);
  doc.text("(.................................)", 84 + 90, lastY + 20);
  doc.text("Kurir", 135 + 90, lastY);
  doc.text("(.................................)", 124 + 90, lastY + 20);
  doc.text("Operations Supervisor", 164 + 90, lastY);
  doc.text("(.................................)", 164 + 90, lastY + 20);

  doc.setProperties({
    title: "STI-DEST Manifest"
  });

  window.open(doc.output("bloburl"), "_blank");
};

export default generateManifest;

export const dummy = {
  bags: [
    {
      no: 1,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Ban dsadsad dsadsa ds ds dssdsd dsds",
      koli: "1/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 1,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "2/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 1,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat",
      koli: "3/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 1,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "4/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 2,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "1/2",
      grossWeight: 15,
      volumeWeight: 20,
      status: "Transit Origin",
      catatan: ""
    },
    {
      no: 2,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "2/2",
      grossWeight: 15,
      volumeWeight: 20,
      status: "Transit Origin",
      catatan: ""
    },
    {
      no: 3,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "1/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "Transit Destination",
      catatan: ""
    },
    {
      no: 3,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "2/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "Miss-Route",
      catatan: ""
    },
    {
      no: 3,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "3/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "Miss-Route",
      catatan: ""
    },
    {
      no: 3,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "4/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "Miss-Route",
      catatan: ""
    },
    {
      no: 4,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "1/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 4,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "2/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 4,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "3/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 4,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "4/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 5,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "1/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 5,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "2/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 5,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "3/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 5,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "4/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 6,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "1/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 6,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "2/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 6,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "3/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    },
    {
      no: 6,
      noBag: "CGK-XXXXXXXXX",
      sttNo: "88-002-9991kxl000",
      sttPiecesNo: "88-002-9991kxl000-1",
      product: "DOCUPACK",
      commodity: "Bahan Obat - Obat Tradisional",
      koli: "4/4",
      grossWeight: 15,
      volumeWeight: 20,
      status: "STI-DEST",
      catatan: ""
    }
  ]
};
