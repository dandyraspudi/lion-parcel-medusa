import { jsPDF } from "jspdf";
import "jspdf-autotable";
import {
  dateToDateString,
  convertDecimalAfterComma,
  convertDecimal,
  formatPriceWithoutCurrency,
  ellipsisString
} from "@/app/infrastructures/misc/Utils";
import { PrintDataList } from "@/domain/entities/PickupManifest";

let doc: any = new jsPDF();

const drawBodyProcess = (data: any) => {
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
                  data.row.cells["pickupManifestSttNo"].text.filter(
                    (item: any) => item !== ""
                  ).length) +
            (0.0083 + 5.675 * index),
          data.row.cells["pickupManifestSttProductType"].contentWidth - 1,
          3,
          1,
          1,
          "F"
        );
      });
    doc.setFillColor("#fff");
  }

  if (
    data.column.dataKey === "pickupManifestOrigin" &&
    data.row.section === "body"
  ) {
    doc.setFillColor("#ebecf0");
    data.row.cells["pickupManifestOrigin"].text
      .filter((item: any) => item !== "")
      .map((_: any, index: number) => {
        doc.roundedRect(
          data.row.cells["pickupManifestOrigin"].x + 0.6, //x
          data.row.cells["pickupManifestOrigin"].y + //y
            data.row.cells["pickupManifestOrigin"].contentHeight /
              (1.6333 +
                1.75 *
                  data.row.cells[
                    "pickupManifestSttTotalVolumeWeight"
                  ].text.filter((item: any) => item !== "").length) +
            (0.0083 + 5.675 * index),
          data.row.cells["pickupManifestOrigin"].contentWidth - 1,
          3,
          1,
          1,
          "F"
        );
      });
    doc.setFillColor("#fff");
  }

  if (
    data.column.dataKey === "pickupManifestDestination" &&
    data.row.section === "body"
  ) {
    doc.setFillColor("#ebecf0");
    data.row.cells["pickupManifestDestination"].text
      .filter((item: any) => item !== "")
      .map((_: any, index: number) => {
        doc.roundedRect(
          data.row.cells["pickupManifestDestination"].x + 0.6, //x
          data.row.cells["pickupManifestDestination"].y + //y
            data.row.cells["pickupManifestDestination"].contentHeight /
              (1.6333 +
                1.75 *
                  data.row.cells["pickupManifestOrigin"].text.filter(
                    (item: any) => item !== ""
                  ).length) +
            (0.0083 + 5.675 * index),
          data.row.cells["pickupManifestDestination"].contentWidth - 1,
          3,
          1,
          1,
          "F"
        );
      });
    doc.setFillColor("#fff");
  }
};

const drawCellProcess = (data: any) => {
  if (data.row.index < 0) {
    return;
  }
  if (
    data.column.dataKey === "pickupManifestTotalKoli" &&
    (data.row.section === "head" || data.row.section === "body")
  ) {
    data.row.cells["pickupManifestTotalKoli"].styles = {
      ...data.row.cells["pickupManifestTotalKoli"].styles,
      halign: "center"
    };
  }
  if (
    data.column.dataKey === "pickupManifestSttTotalGrossWeight" &&
    (data.row.section === "head" || data.row.section === "body")
  ) {
    data.row.cells["pickupManifestSttTotalGrossWeight"].styles = {
      ...data.row.cells["pickupManifestSttTotalGrossWeight"].styles,
      halign: "center"
    };
  }
  if (
    data.column.dataKey === "pickupManifestSttTotalVolumeWeight" &&
    (data.row.section === "head" || data.row.section === "body")
  ) {
    data.row.cells["pickupManifestSttTotalVolumeWeight"].styles = {
      ...data.row.cells["pickupManifestSttTotalVolumeWeight"].styles,
      halign: "center"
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
        left: 0.7
      }
    };
  }
  drawBodyProcess(data);
};
export const generateManifest = (
  head: PrintDataList,
  data: any,
  logo: string,
  barcode: string
) => {
  doc = new jsPDF("p", "mm", "a4", true);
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
  doc.addImage(barcode, "PNG", 157, 39, 45, 20, "barcode", "FAST", 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor("#4d4d4d");
  doc.text(`Pickup Manifest - ${head.pickupManifestCode}`, 10, 18);
  doc.setFillColor("#e0e0e0");
  doc.rect(10, 25, 190, 0.2, "F");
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
  doc.text("No. Seri Kendaraan", 110, 31);
  doc.text(":", 138, 31);
  doc.text(head.pickupManifestVehiclePoliceNumber, 140, 31);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("Total STT", 110, 37);
  doc.text(":", 138, 37);
  doc.text(String(head.pickupManifestTotalStt), 140, 37);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("Total Koli", 110, 43);
  doc.text(":", 138, 43);
  doc.text(String(head.pickupManifestTotalPiece), 140, 43);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("Total Berat Barang", 110, 49);
  doc.text(":", 138, 49);
  doc.text(
    `${formatPriceWithoutCurrency(
      Number(convertDecimalAfterComma(head.pickupManifestTotalGrossWeight, 2))
    )} Kg`,
    140,
    49
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor("#4d4d4d");
  doc.text("Total Berat Dimensi", 110, 55);
  doc.text(":", 138, 55);
  doc.text(
    `${formatPriceWithoutCurrency(
      Number(convertDecimalAfterComma(head.pickupManifestTotalVolumeWeight, 2))
    )} Kg`,
    140,
    55
  );

  let lastPage = 0;
  let lastY = 0;
  let lastHeight = 0;
  const dataLength = data.length;
  const columnsTable = [
    {
      header: "No.",
      dataKey: "no"
    },
    {
      header: "Vendor/Partner",
      dataKey: "pickupManifestVendorOrPartnerName"
    },
    {
      header: `No. STT`,
      dataKey: "pickupManifestSttNo"
    },
    {
      header: "Produk",
      dataKey: "pickupManifestSttProductType"
    },
    {
      header: "Tanggal",
      dataKey: "pickupManifestDetailBookingDate"
    },
    {
      header: "Total\nKoli",
      dataKey: "pickupManifestTotalKoli"
    },
    {
      header: "Berat\nKotor",
      dataKey: "pickupManifestSttTotalGrossWeight"
    },
    {
      header: "Berat\nDimensi",
      dataKey: "pickupManifestSttTotalVolumeWeight"
    },
    {
      header: "Origin",
      dataKey: "pickupManifestOrigin"
    },
    {
      header: "Dest.",
      dataKey: "pickupManifestDestination"
    },
    {
      header: "Catatan",
      dataKey: "notes"
    }
  ];

  const columnStyles = {
    0: { cellWidth: 10 },
    1: { cellWidth: 30 },
    2: { cellWidth: 30 },
    3: { cellWidth: 20 },
    4: { cellWidth: 22 },
    5: { cellWidth: 12 },
    6: { cellWidth: 12 },
    7: { cellWidth: 12 },
    8: { cellWidth: 13 },
    9: { cellWidth: 13 },
    10: { cellWidth: 18 }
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
      cellPadding: { top: 4, right: 2, bottom: 4, left: 2 }
    },
    bodyStyles: {
      font: "helvetica",
      fontStyle: "normal",
      fillColor: "#fff",
      textColor: "#1a1421",
      fontSize: 6,
      halign: "left",
      valign: "top",
      lineColor: "#e0e0e0",
      lineWidth: { top: 0.1, right: 0, bottom: 0.1, left: 0 },
      cellPadding: { top: 3, right: 2, bottom: 3, left: 2 },
      cellWidth: "auto"
    },
    columnStyles: columnStyles,
    willDrawCell: (cellData: any) => {
      drawCellProcess(cellData);
      lastPage = cellData.pageNumber;
      lastY = cellData.cursor.y;
      lastHeight = cellData.row.height;
      if (
        cellData.row.index === dataLength - 2 &&
        lastY + lastHeight + 20 > 270
      ) {
        cellData.cell.contentHeight = 100;
        cellData.row.height = 100;
      }
    }
  });

  lastY = lastY + lastHeight + 20;
  lastY = lastY > 270 ? 270 : lastY;
  doc.setPage(lastPage);
  doc.setFontSize(8);
  doc.text("POS / Pengirim", 19 + 90, lastY);
  doc.text("(.................................)", 14 + 90, lastY + 20);
  doc.text("Driver", 60 + 90, lastY);
  doc.text("(.................................)", 50 + 90, lastY + 20);
  doc.text("Operations Supervisor", 84 + 90, lastY);
  doc.text("(.................................)", 84 + 90, lastY + 20);

  doc.setProperties({
    title: "Pickup Manifest"
  });
  doc.autoPrint();
  window.open(doc.output("bloburl"), "_blank");
};

export const generateManifestV2 = (
  printData: PrintDataList,
  logo: any,
  barcode: any
) => {
  const data: Array<any> = [];
  let no = 1;
  for (const e of printData.pickupManifestDetail) {
    data.push({
      no: no,
      pickupManifestSttNo: e.stt_no,
      pickupManifestVendorOrPartnerName: printData.pickupManifestPartnerName,
      pickupManifestSttProductType: e.stt_product_type,
      pickupManifestDetailBookingDate: dateToDateString(e.stt_booked_at),
      pickupManifestTotalKoli: e.stt_total_piece,
      pickupManifestSttTotalGrossWeight: `${convertDecimal(
        Number(convertDecimalAfterComma(e.stt_gross_weight, 2))
      )} Kg`,
      pickupManifestSttTotalVolumeWeight: `${convertDecimal(
        Number(convertDecimalAfterComma(e.stt_volume_weight, 2))
      )} Kg`,
      pickupManifestOrigin: e.stt_origin_city_id,
      pickupManifestDestination: e.stt_destination_city_id,
      notes: ""
    });
    no++;
  }

  generateManifest(printData, data, logo, barcode);
};
