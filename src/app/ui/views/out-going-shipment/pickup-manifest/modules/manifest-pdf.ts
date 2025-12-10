import { jsPDF } from "jspdf";
import "jspdf-autotable";
import {
  convertDecimal,
  dateToDateString,
  convertDecimalAfterComma,
  formatPriceWithoutCurrency,
  isMigrateFromElexys,
  ellipsisString,
} from "@/app/infrastructures/misc/Utils";
import { PrintDataList } from "@/domain/entities/PickupManifest";
import groupBy from "lodash/groupBy";

let doc: any = new jsPDF();

const columnsTable = [
  { header: "No.", dataKey: "no" },
  {
    header: "Vendor/Partner",
    dataKey: "pickupManifestVendorOrPartnerName",
  },
  { header: "No. STT Elexys", dataKey: "pickupManifestSttElexys" },
  {
    header: `No. STT ${isMigrateFromElexys() ? "Genesis" : ""}`,
    dataKey: "pickupManifestSttNo",
  },
  {
    header: `No. STT Pieces ${isMigrateFromElexys() ? "Genesis" : ""}`,
    dataKey: "pickupManifestSttPieceNo",
  },
  { header: "Produk", dataKey: "pickupManifestSttProductType" },
  { header: "Tanggal Booking", dataKey: "pickupManifestDetailBookingDate" },
  { header: "Koli", dataKey: "pickupManifestSttTotalPiece" },
  { header: "Berat\nKotor", dataKey: "pickupManifestSttPieceGrossWeight" },
  {
    header: "Berat\nDimensi",
    dataKey: "pickupManifestSttPieceVolumeWeight",
  },
  { header: "Catatan", dataKey: "notes" },
];

const drawCellProcess = (data: any) => {
  if (data.row.index < 0) {
    return;
  }
  if (
    data.column.dataKey === "pickupManifestSttPieceGrossWeight" &&
    (data.row.section === "head" || data.row.section === "body")
  ) {
    data.row.cells["pickupManifestSttPieceGrossWeight"].styles = {
      ...data.row.cells["pickupManifestSttPieceGrossWeight"].styles,
      halign: "center",
    };
  }
  if (
    data.column.dataKey === "pickupManifestSttPieceVolumeWeight" &&
    (data.row.section === "head" || data.row.section === "body")
  ) {
    data.row.cells["pickupManifestSttPieceVolumeWeight"].styles = {
      ...data.row.cells["pickupManifestSttPieceVolumeWeight"].styles,
      halign: "center",
    };
  }
  if (
    data.column.dataKey === "pickupManifestSttProductType" &&
    data.row.section === "head"
  ) {
    data.row.cells["pickupManifestSttProductType"].styles = {
      ...data.row.cells["pickupManifestSttProductType"].styles,
      cellPadding: {
        ...data.row.cells["pickupManifestSttProductType"].styles.cellPadding,
        left: 0.7,
      },
    };
  }
  if (data.row.cells["pickupManifestSttPieceNo"].text[0] === "") {
    Object.keys(data.row.cells).forEach((key) => {
      Object.keys(data.row.cells[key].text).forEach((text) => {
        data.row.cells[key].text[text] =
          data.row.cells[key].text[parseInt(text) + 1] || "";
      });
    });
  }
  if (
    data.column.dataKey === "pickupManifestSttProductType" &&
    data.row.section === "body"
  ) {
    doc.setFillColor("#ebecf0");
    data.row.cells["pickupManifestSttProductType"].text
      .filter((item: any) => item !== "")
      .map((_: any, index: number) => {
        doc.roundedRect(
          data.row.cells["pickupManifestSttProductType"].x + 0.6, //x
          data.row.cells["pickupManifestSttProductType"].y + //y
            data.row.cells["pickupManifestSttProductType"].contentHeight /
              (1.6333 +
                1.75 *
                  data.row.cells["pickupManifestSttPieceNo"].text.filter(
                    (item: any) => item !== ""
                  ).length) +
            (0.0083 + 5.675 * index),
          data.row.cells["pickupManifestSttProductType"].contentWidth - 1,
          4,
          1,
          1,
          "F"
        );
      });
    doc.setFillColor("#fff");
  }
};
const generateManifest = (
  head: PrintDataList,
  data: any,
  logo: string,
  barcode: string
) => {
  doc = new jsPDF("l", "mm", "a4", true);
  doc.addImage(logo, "PNG", 245, 11, 40, 10.1, "logo", "FAST", 0);
  doc.addImage(barcode, "PNG", 242, 39, 45, 20, "barcode", "FAST", 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor("#4d4d4d");
  doc.text("Pickup Manifest", 10, 18);
  doc.setFillColor("#e0e0e0");
  doc.rect(10, 25, 275, 0.2, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  // left column
  doc.text("Nama POS", 10, 31);
  doc.text(":", 43, 31);
  doc.text(ellipsisString(head.pickupManifestPartnerName, 70), 45, 31);

  doc.setTextColor("#4d4d4d");
  doc.text("Kota Asal", 10, 37);
  doc.text(":", 43, 37);
  doc.text(
    `${head.pickupManifestOriginCityCode} - ${head.pickupManifestOriginCityName}`,
    45,
    37
  );

  doc.setTextColor("#4d4d4d");
  doc.text("Tanggal Pickup", 10, 43);
  doc.text(":", 43, 43);
  doc.text(dateToDateString(head.pickupManifestPickupAt), 45, 43);

  doc.setTextColor("#4d4d4d");
  doc.text("Nama Vendor/Partner", 10, 49);
  doc.text(":", 43, 49);
  doc.text(
    head.pickupManifestDestinationPartnerName !== ""
      ? ellipsisString(head.pickupManifestDestinationPartnerName, 70)
      : head.pickupManifestVendorCode,
    45,
    49
  );

  doc.setTextColor("#4d4d4d");
  doc.text("Nama Driver", 10, 55);
  doc.text(":", 43, 55);
  doc.text(head.pickupManifestDriverName, 45, 55);

  doc.setTextColor("#4d4d4d");
  doc.text("No. Telp Driver", 10, 61);
  doc.text(":", 43, 61);
  doc.text(head.pickupManifestDriverPhone, 45, 61);

  // right column
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("No. Seri Kendaraan", 150, 31);
  doc.text(":", 188, 31);
  doc.text(head.pickupManifestVehiclePoliceNumber, 190, 31);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("Total STT", 150, 37);
  doc.text(":", 188, 37);
  doc.text(String(head.pickupManifestTotalStt), 190, 37);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("Total Koli", 150, 43);
  doc.text(":", 188, 43);
  doc.text(String(head.pickupManifestTotalPiece), 190, 43);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("Total Berat Barang", 150, 49);
  doc.text(":", 188, 49);
  doc.text(
    `${formatPriceWithoutCurrency(
      Number(convertDecimalAfterComma(head.pickupManifestTotalGrossWeight, 2))
    )} Kg`,
    190,
    49
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("Total Berat Dimensi", 150, 55);
  doc.text(":", 188, 55);
  doc.text(
    `${formatPriceWithoutCurrency(
      Number(convertDecimalAfterComma(head.pickupManifestTotalVolumeWeight, 2))
    )} Kg`,
    190,
    55
  );

  let lastY = 0;
  let lastHeight = 0;
  const dataLength = data.length;

  !isMigrateFromElexys() && columnsTable.splice(2, 1);

  const columnStylesWithElexys = {
    0: { cellWidth: 10 },
    1: { cellWidth: 40 },
    2: { cellWidth: 30 },
    3: { cellWidth: 30 },
    4: { cellWidth: 35 },
    5: { cellWidth: 22 },
    6: { cellWidth: 26 },
    7: { cellWidth: 13 },
    8: { cellWidth: 18 },
    9: { cellWidth: 18 },
    10: { cellWidth: 80 },
  };

  const columnStyles = {
    0: { cellWidth: 10 },
    1: { cellWidth: 40 },
    2: { cellWidth: 30 },
    3: { cellWidth: 35 },
    4: { cellWidth: 22 },
    5: { cellWidth: 26 },
    6: { cellWidth: 13 },
    7: { cellWidth: 18 },
    8: { cellWidth: 18 },
    9: { cellWidth: 80 },
  };

  doc.autoTable({
    body: data,
    columns: columnsTable,
    theme: "plain",
    startY: doc.internal.getCurrentPageInfo().pageNumber === 1 ? 65 : 0,
    margin: { top: 7, left: 10, right: 10, bottom: 7 },
    headStyles: {
      font: "helvetica",
      fontStyle: "bold",
      fillColor: "#f5f6f7",
      textColor: "#1a1421",
      fontSize: 6,
      halign: "left",
      valign: "top",
      cellPadding: { top: 4, right: 2, bottom: 4, left: 2 },
    },
    bodyStyles: {
      font: "helvetica",
      fontStyle: "normal",
      fillColor: "#fff",
      textColor: "#1a1421",
      fontSize: 7,
      halign: "left",
      valign: "top",
      lineColor: "#e0e0e0",
      lineWidth: { top: 0.1, right: 0, bottom: 0.1, left: 0 },
      cellPadding: { top: 4, right: 2, bottom: 4, left: 2 },
      cellWidth: "auto",
    },
    columnStyles: isMigrateFromElexys() ? columnStylesWithElexys : columnStyles,
    willDrawCell: (cellData: any) => {
      drawCellProcess(cellData);

      lastY = cellData.cursor.y;
      lastHeight = cellData.row.height;
      if (
        cellData.row.index === dataLength - 2 &&
        lastY + lastHeight + 20 > 180
      ) {
        cellData.cell.contentHeight = 100;
        cellData.row.height = 100;
      }
    },
  });

  lastY = lastY + lastHeight + 20;
  if (lastY > 180) {
    doc.addPage();
    lastY = 20;
  }
  doc.setFontSize(8);
  doc.text("POS / Pengirim", 89 + 90, lastY);
  doc.text("(.................................)", 84 + 90, lastY + 20);
  doc.text("Driver", 135 + 90, lastY);
  doc.text("(.................................)", 124 + 90, lastY + 20);
  doc.text("Operations Supervisor", 164 + 90, lastY);
  doc.text("(.................................)", 164 + 90, lastY + 20);

  doc.setProperties({
    title: "Pickup Manifest",
  });
  doc.autoPrint();
  window.open(doc.output("bloburl"), "_blank");
};

const mappingData = (
  manifestData: any,
  index: number,
  sttDetail: any,
  printData: any,
  pieceData: any
) => ({
  ...manifestData[index],
  pickupManifestSttElexys: `${manifestData[index].pickupManifestSttElexys ||
    ""}${
    manifestData[index].pickupManifestSttElexys ? "\n\n" : ""
  }${sttDetail.stt_elexys_no || ""}`,

  pickupManifestSttNo: `${manifestData[index].pickupManifestSttNo}${
    manifestData[index].pickupManifestSttNo ? "\n\n" : ""
  }${sttDetail.stt_no}`,

  pickupManifestVendorOrPartnerName: `${
    manifestData[index].pickupManifestVendorOrPartnerName
  }${manifestData[index].pickupManifestVendorOrPartnerName ? "\n\n" : ""}${
    printData.pickupManifestDestinationPartnerName !== ""
      ? printData.pickupManifestDestinationPartnerName
      : printData.pickupManifestVendorCode
  }`,

  pickupManifestSttPieceNo: `${manifestData[index].pickupManifestSttPieceNo}${
    manifestData[index].pickupManifestSttPieceNo ? "\n\n" : ""
  }${sttDetail.stt_no}-${pieceData.stt_piece_no}`,

  pickupManifestSttTotalPiece: `${
    manifestData[index].pickupManifestSttTotalPiece
  }${manifestData[index].pickupManifestSttTotalPiece ? "\n\n" : ""}${
    pieceData.stt_piece_no
  }/${sttDetail.stt_total_piece}`,

  pickupManifestSttProductType: `${
    manifestData[index].pickupManifestSttProductType
  }${manifestData[index].pickupManifestSttProductType ? "\n\n" : ""}${
    sttDetail.stt_product_type
  }`,

  pickupManifestDetailBookingDate: `${
    manifestData[index].pickupManifestDetailBookingDate
  }${
    manifestData[index].pickupManifestDetailBookingDate ? "\n\n" : ""
  }${dateToDateString(sttDetail.stt_booked_at)}`,

  pickupManifestSttPieceGrossWeight: `${
    manifestData[index].pickupManifestSttPieceGrossWeight
  }${
    manifestData[index].pickupManifestSttPieceGrossWeight ? "\n\n" : ""
  }${convertDecimal(
    Number(convertDecimalAfterComma(pieceData.stt_piece_gross_weight, 2))
  )} Kg`,

  pickupManifestSttPieceVolumeWeight: `${
    manifestData[index].pickupManifestSttPieceVolumeWeight
  }${
    manifestData[index].pickupManifestSttPieceVolumeWeight ? "\n\n" : ""
  }${convertDecimal(
    Number(convertDecimalAfterComma(pieceData.stt_piece_volume_weight, 2))
  )} Kg`,
});

export const generateManifestV1 = (
  printData: PrintDataList,
  logo: any,
  barcode: any
) => {
  const data: Array<any> = [];
  const sourcePickupManifestDetail: any = groupBy(
    printData.pickupManifestDetail,
    "stt_no"
  );
  const pickupManifestOfObject = { ...sourcePickupManifestDetail };

  let index = 0;
  let no = 1;
  for (const key in pickupManifestOfObject) {
    data.push({
      no: no,
      pickupManifestSttNo: "",
      pickupManifestSttElexys: "",
      pickupManifestVendorOrPartnerName: "",
      pickupManifestSttPieceNo: "",
      pickupManifestSttTotalPiece: "",
      pickupManifestSttProductType: "",
      pickupManifestDetailBookingDate: "",
      pickupManifestSttPieceGrossWeight: "",
      pickupManifestSttPieceVolumeWeight: "",
      notes: "",
    });
    pickupManifestOfObject[key].map((e: any) => {
      e.piece.map((pieceData: any) => {
        data[index] = mappingData(data, index, e, printData, pieceData);
      });
    });
    index++;
    no++;
  }

  generateManifest(printData, data, logo, barcode);
};

