import { jsPDF } from "jspdf";
import "jspdf-autotable";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import dateToDateString from "@/app/infrastructures/misc/common-library/DateToDateString";
import startCase from "lodash/startCase";
import { createI18n } from "vue-i18n";
import en from "@/i18n/locales/en";
import id from "@/i18n/locales/id";
import my from "@/i18n/locales/my";
import convertDecimalWithComma from "@/app/infrastructures/misc/common-library/ConvertDecimalWithComma";
import formatPriceWithoutCurrency from "@/app/infrastructures/misc/common-library/FormatPriceWithoutCurrency";

// Helper to render the header section
function renderHeader(doc: any, translate: any, logo: string) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor("#4d4d4d");
  doc.text("COMMERCIAL INVOICE", 7, 12);
  doc.addImage(logo, "PNG", 135, 15, 60, 14, "logo", "FAST");
}

// Helper to render shipper info
function renderShipperInfo(
  doc: any,
  translate: any,
  headerData: PrintDataEntitas,
  language: string
) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.date")), 7, 23);
  doc.setFont("helvetica", "normal");
  doc.text(":", 40, 23);
  doc.text(
    dateToDateString(headerData.sttCreatedAt, false, false, language),
    42,
    23
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("STT", 7, 30);
  doc.setFont("helvetica", "normal");
  doc.text(":", 40, 30);
  doc.text(headerData.sttNo, 42, 30);

  doc.setFillColor("#EBECF0");
  doc.rect(7, 40, 195, 0.2, "F");

  let y = 47;

  // Shipper Name
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.shipperName")), 7, y);
  doc.setFont("helvetica", "normal");
  doc.text(":", 40, y);
  const shipperNameLines =
    headerData.sttSenderName && headerData.sttSenderName.trim() !== ""
      ? doc.splitTextToSize(headerData.sttSenderName.toUpperCase(), 45)
      : ["-"];
  doc.text(shipperNameLines, 42, y);
  y += shipperNameLines.length * 5;

  // Shipper Phone
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.shipperPhone")), 7, y);
  doc.setFont("helvetica", "normal");
  doc.text(":", 40, y);
  const shipperPhoneLines =
    headerData.sttSenderPhone && headerData.sttSenderPhone.trim() !== ""
      ? doc.splitTextToSize(headerData.sttSenderPhone, 45)
      : ["-"];
  doc.text(shipperPhoneLines, 42, y);
  y += shipperPhoneLines.length * 5;

  // Shipper Address
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.shipperAddress")), 7, y);
  doc.setFont("helvetica", "normal");
  doc.text(":", 40, y);
  const shipperAddressLines =
    headerData.sttOriginCityName && headerData.sttOriginCityName.trim() !== ""
      ? doc.splitTextToSize(headerData.sttOriginCityName.toUpperCase(), 50)
      : ["-"];
  doc.text(shipperAddressLines, 42, y);
  y += shipperAddressLines.length * 5;

  return y; // ⬅ Tambahkan ini
}


// Helper to render consignee info
function renderConsigneeInfo(
  doc: any,
  translate: any,
  headerData: PrintDataEntitas
) {
  let y = 47;

  // conssigneeID
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.conssigneeID")), 95, y);
  doc.setFont("helvetica", "normal");
  doc.text(":", 132, y);
  doc.text(
    headerData.sttIdentityNumber && headerData.sttIdentityNumber.trim() !== ""
      ? headerData.sttIdentityNumber
      : "-",
    135,
    y
  );
  y += 5;

  // conssigneeName
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.conssigneeName")), 95, y);
  doc.setFont("helvetica", "normal");
  doc.text(":", 132, y);
  const nameLines = doc.splitTextToSize(headerData.sttRecipientName.toUpperCase() || "-", 60);
  doc.text(nameLines, 135, y);
  y += nameLines.length * 5;

  // conssigneeEmail
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.conssigneeEmail")), 95, y);
  doc.setFont("helvetica", "normal");
  doc.text(":", 132, y);
  const emailLines = doc.splitTextToSize(
    headerData.sttRecipientEmail.toUpperCase() || "-",
    60
  );
  doc.text(emailLines, 135, y);
  y += emailLines.length * 5;

  // conssigneeAddress
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.conssigneeAddress")), 95, y);
  doc.setFont("helvetica", "normal");
  doc.text(":", 132, y);
  const address = `${headerData.sttRecipientAddress.toUpperCase() ||
    "-"}.\n${headerData.sttDestinationDistrictName.toUpperCase() || "-"}`;
  const addressLines = doc.splitTextToSize(address, 60);
  doc.text(addressLines, 135, y);
  y += addressLines.length * 4.3;

  // postCode
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(startCase(translate("invoice.postCode")), 95, y);
  doc.setFont("helvetica", "normal");
  doc.text(":", 132, y);
  const postCodeLines = doc.splitTextToSize(
    headerData.sttPostalCode || "-",
    60
  );
  doc.text(postCodeLines, 135, y);
  y += postCodeLines.length * 4;
  return y;
}

// Helper to get main table data
function getMainTableData(headerData: PrintDataEntitas) {
  return (headerData.sttCipl ?? []).map((item, index) => {
    const total = item.item_price * item.quantity;
    return {
      no: index + 1,
      itemCommodity: item.item_detail_en,
      itemHSCODE: item.commodity_hs_code,
      itemUnitValueGoods: `${new Intl.NumberFormat(
        headerData.sttDestinationCountryCode,
        { numberingSystem: 'latn' } as any
      ).format(item.item_price)} ${headerData.currencyCode}`,
      itemTotalItem: item.quantity,
      itemTotalValueGoods: `${new Intl.NumberFormat(
        headerData.sttDestinationCountryCode,
        { numberingSystem: 'latn' } as any
      ).format(total)} ${headerData.currencyCode}`
    };
  });
}

function getMainTableColumns(translate: any) {
  return [
    { header: "No.", dataKey: "no" },
    {
      header: startCase(translate("invoice.commodity")),
      dataKey: "itemCommodity"
    },
    { header: startCase(translate("invoice.HSCODE")), dataKey: "itemHSCODE" },
    {
      header: startCase(translate("invoice.unitValueGoods")),
      dataKey: "itemUnitValueGoods"
    },
    {
      header: startCase(translate("invoice.totalItem")),
      dataKey: "itemTotalItem"
    },
    {
      header: startCase(translate("invoice.totalValueGoods")),
      dataKey: "itemTotalValueGoods"
    }
  ];
}

function getMainTableColumnStyles() {
  return {
    0: { cellWidth: 13 },
    1: { cellWidth: 53 },
    2: { cellWidth: 40 },
    3: { cellWidth: 30 },
    4: { cellWidth: 30 },
    5: { cellWidth: 30 }
  };
}

function handleWillDrawCell(
  dataCell: any,
  dataLength: number,
  lastYRef: { value: number },
  lastHeightRef: { value: number }
) {
  if (dataCell.row.index < 0) return;
  if (
    dataCell.column.dataKey === "itemCommodity" ||
    dataCell.column.dataKey === "no"
  ) {
    dataCell.cell.styles.halign = "left";
  }
  lastYRef.value = dataCell.cursor.y;
  lastHeightRef.value = dataCell.row.height;
  if (
    dataCell.row.index === dataLength - 2 &&
    lastYRef.value + lastHeightRef.value + 20 > 270
  ) {
    dataCell.cell.contentHeight = 100;
    dataCell.row.height = 100;
  }
}



function renderMainTable(
  doc: any,
  translate: any,
  headerData: PrintDataEntitas,
  language: string
) {
  let lastY = 0;
  const lastHeight = 0;
  const lastYRef = { value: lastY };
  const lastHeightRef = { value: lastHeight };
  const data = getMainTableData(headerData);
  const dataLength = data.length;
    const columnsTable = getMainTableColumns(translate);
  const columnStyles = getMainTableColumnStyles();


  const lastYShipper = renderShipperInfo(doc, translate, headerData, language);
  const lastYConsignee = renderConsigneeInfo(doc, translate, headerData);

  const dynamicStartY = Math.max(lastYShipper, lastYConsignee) + 2;




  doc.autoTable({
    body: data,
    columns: columnsTable,
    theme: "plain",
    startY: doc.internal.getCurrentPageInfo().pageNumber === 1 ? dynamicStartY : 20,
    margin: { top: 7, left: 7, right: 7, bottom: 7 },
    headStyles: {
      font: "helvetica",
      fontStyle: "bold",
      fillColor: "#F5F5F5",
      textColor: "#1A1421",
      fontSize: 8,
      halign: "center",
      valign: "top",
      cellPadding: { top: 4, right: 2, bottom: 4, left: 2 }
    },
    bodyStyles: {
      font: "helvetica",
      fontStyle: "normal",
      fillColor: "#fff",
      textColor: "#4D4D4D",
      fontSize: 8,
      halign: "center",
      valign: "top",
      lineColor: "#e0e0e0",
      lineWidth: { top: 0.1, right: 0, bottom: 0.1, left: 0 },
      cellPadding: { top: 3, right: 2, bottom: 3, left: 2 },
      cellWidth: "auto"
    },
    columnStyles: columnStyles,
    willDrawCell: (dataCell: any) =>
      handleWillDrawCell(dataCell, dataLength, lastYRef, lastHeightRef)
  });

  lastY = lastYRef.value + lastHeightRef.value + 1;


  return { lastY, dataLength };
}

// Helper to render terms and signature
function getTermsAndSignatureColumns() {
  return [{ dataKey: "term" }, { dataKey: "sign" }];
}

function getTermsAndSignatureColumnStyles() {
  return {
    0: { cellWidth: 140 },
    1: { cellWidth: 60 }
  };
}

function getTermsAndSignatureBody(translate: any, headerData: PrintDataEntitas) {
  return [
    {
       term: {
        content: translate("invoice.note"),
        styles: {
          textColor: "#4D4D4D",
          valign: "middle", // ubah dari "top" ke "middle"
          halign: "left"
        }
      },
      sign: {
        content: `${startCase(translate("invoice.totalWeight"))}: ${convertDecimalWithComma(
          formatPriceWithoutCurrency(headerData.sttGrossWeight),
          2
        )} kg`,
        styles: {
          fontStyle: "bold",
          textColor: "#1A1421",
          halign: "right",
          valign: "middle" // ubah dari "top" ke "middle"
        }
      }
    },
    {
      term: {
        content: translate("invoice.term"),
        styles: {
          textColor: "#4D4D4D",
          halign: "left",
          valign: "top"
        }
      },
      sign: {
        content: "", // kosongkan agar tidak ada content di kanan
        styles: {}
      }
    },
    {
      sign: {
        content: `${translate("invoice.signatureOfShipper")}\n\n\n\n\n${headerData.sttSenderName.toUpperCase()}`,
        styles: { fontStyle: "bold", halign: "center" }
      }
    }
  ];
}


function handleTermsAndSignatureWillDrawCell(data: any) {
  if (data.row.index < 0) return;
  if (data.row.index === 0 && data.column.dataKey === "term") {
    data.cell.styles.fontStyle = "bold";
  }
  if (data.column.dataKey === "sign" || data.row.section === "body") {
    data.row.cells["sign"].styles = {
      ...data.row.cells["sign"].styles,
      fontStyle: "bold"
    };
  }
}

function renderTermsAndSignature(
  doc: any,
  translate: any,
  headerData: PrintDataEntitas,
  lastY: number
) {
  const pageHeight = doc.internal.pageSize.height;
  const estimatedSignatureHeight = 40; 
  const spaceBelowTable = pageHeight - lastY;

 
  const dynamicGap = spaceBelowTable > estimatedSignatureHeight + 20 ? 5 : 90;
  const actualStartY = Math.max(lastY + dynamicGap);

  doc.autoTable({
    body: getTermsAndSignatureBody(translate, headerData),
    columns: getTermsAndSignatureColumns(),
    theme: "plain",
    startY: actualStartY,
    margin: { top: 7, left: 7, right: 0, bottom: 7 },
    bodyStyles: {
      font: "helvetica",
      fontStyle: "normal",
      fillColor: "#fff",
      textColor: "#1A1421",
      fontSize: 8,
      halign: "left",
      valign: "top",
      lineColor: "#e0e0e0",
      lineWidth: { top: 0, right: 0, bottom: 0, left: 0 },
      cellPadding: { top: 0, right: 3, bottom: 2, left: 2 },
      cellWidth: "auto"
    },
    columnStyles: getTermsAndSignatureColumnStyles(),
    willDrawCell: handleTermsAndSignatureWillDrawCell
  });
}


// Main function
const generateCommercialInvoice = (
  headerData: PrintDataEntitas,
  logo: string,
  language = "en"
) => {
  const doc: any = new jsPDF("p", "mm", "a4", true);

  const i18nInstance = createI18n({
    legacy: false,
    locale: language,
    fallbackLocale: "id",
    globalInjection: false,
    messages: { en, id, my }
  });
  const translate = i18nInstance.global.t;


  renderHeader(doc, translate, logo);
  renderShipperInfo(doc, translate, headerData, language);
  renderConsigneeInfo(doc, translate, headerData);

  const { lastY } = renderMainTable(doc, translate, headerData, language);

  renderTermsAndSignature(doc, translate, headerData, lastY);

  doc.setProperties({
    title: "Commercial Invoice"
  });
  doc.autoPrint();
  window.open(doc.output("bloburl"), "_blank");
};

export default generateCommercialInvoice;