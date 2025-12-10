/* eslint-disable @typescript-eslint/camelcase */
import { jsPDF } from "jspdf";
import {
  clientLabelSection,
  convertQRCode,
  productRect,
  receiverSection,
  senderSection,
  externalRefSection,
  abbreviationVendorCode,
  estimationBound,
  vendorPickupDetail,
  isVendorAvailable,
  DOPositions,
  isCourierRecommendation,
  handleNameWithLabels,
  splitBookedName,
  maskPhone,
  badWordsMasking
} from "../module";
import {
  dateToDateString,
  formatPrice,
  uuid
} from "@/app/infrastructures/misc/Utils";
import { PrintDataEntitas } from "@/domain/entities/Booking";

export const layoutSection = async (params: {
  doc: jsPDF;
  bookingType: string;
  accountType: string;
  data: PrintDataEntitas;
  pieceData: any;
  barcode: string;
  vendorRefCode: string;
  barcodeValue: string;
  vendorRefCodeValue: string;
  logo: string;
  shipmentId: string;
  startX: number;
  startY: number;
}) => {
  const {
    doc,
    bookingType,
    accountType,
    data,
    pieceData,
    barcode,
    vendorRefCode,
    barcodeValue,
    vendorRefCodeValue,
    logo,
    shipmentId,
    startX,
    startY
  } = params;

  const logoProperties = doc.getImageProperties(logo);
  const logoAspectRatio = logoProperties.height / logoProperties.width;

  const shipmentAlgo = shipmentId ? shipmentId : "";
  const senderAddress = data.sttOriginCityName;
  const receiverAddress = data.sttRecipientAddress;
  const externalRefValue = externalRefSection(data.sttNoRefExternal)
    .externalRef;
  const clientValue = data.sttShipmentSource;
  const productType = data.sttProductType;
  const combineQRTextForRegular =
    data.sttNo +
    "#" +
    pieceData.stt_piece_no +
    "#" +
    data.sttProductType +
    "#" +
    data.sttOriginCityId +
    "#" +
    data.sttDestinationCityId +
    "#" +
    "#" +
    data.sttOriginCityTransit +
    "#" +
    data.sttDestinationCityTransit +
    "#" +
    data.sttDestinationDistrictName +
    "#" +
    data.sttCommodityName +
    "#" +
    data.sttCodAmount +
    "#" +
    data.sttWoodpackingRate +
    "#" +
    pieceData.stt_piece_gross_weight +
    "#" +
    pieceData.stt_piece_volume_weight +
    "#" +
    data.sttTotalPiece +
    "#" +
    data.sttBookedName;

  const combineQRTextForCourirRecomendation = JSON.stringify({
    stt: data.sttNo,
    partner_name: data.sttBookedForName,
    booking_id: data.otherShipperTicketCode
  });

  let qrcodeValue = "";
  if (isCourierRecommendation(data.sttNoRefExternal)) {
    qrcodeValue = await convertQRCode(combineQRTextForCourirRecomendation);
  } else {
    qrcodeValue = await convertQRCode(combineQRTextForRegular.toUpperCase());
  }

  doc.setLineWidth(0.3);

  doc.addImage(
    logo,
    "PNG",
    startX + 76,
    startY + 5.5,
    25,
    logoAspectRatio * 25,
    "logo",
    "FAST",
    0
  );
  doc.addImage(
    barcode,
    "PNG",
    startX + 6,
    startY + 18,
    55,
    9,
    uuid(),
    "FAST",
    0
  );
  if (vendorRefCodeValue) {
    doc.addImage(
      vendorRefCode,
      "PNG",
      startX + 6,
      startY + 96,
      55,
      9,
      uuid(),
      "FAST",
      0
    );
  }

  doc.addImage(
    qrcodeValue,
    "PNG",
    startX + 70,
    startY + 110.5,
    31,
    32,
    `qrcode-${pieceData.stt_piece_id}`,
    "FAST",
    0
  );

  doc.setLineWidth(0.2);
  doc.line(startX + 7, startY + 14, startX + 99, startY + 14); // garis horizontal header 1
  doc.line(startX + 7, startY + 33, startX + 99, startY + 33); // garis horizontal header 2

  doc.line(startX + 43, startY + 7.5, startX + 43, startY + 11.5); // garis vertikal header

  doc.line(startX + 7, startY + 111, startX + 99, startY + 111); // garis horizontal footer 1
  doc.line(startX + 7, startY + 119, startX + 71, startY + 119); // garis horizontal footer 2
  doc.line(startX + 7, startY + 131, startX + 71, startY + 131); // garis horizontal footer 3

  // Tipe Produk
  doc.setFont("helvetica", "bold");
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(
    startX + 7,
    startY + 7.5,
    productRect(productType),
    4,
    1,
    1,
    "FD"
  );
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(7);
  doc.text(productType, startX + 9.5, startY + 10.3);

  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");

  // SLA
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text(`${data.estimateSla}`, startX + 42, startY + 10.5, {
    align: "right"
  });

  // Tanggal
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text(dateToDateString(data.sttCreatedAt), startX + 44.5, startY + 10.5);

  // Origin Destinasi
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(13);
  doc.text(
    `${data.sttOriginCityId} - ${data.sttDestinationCityId}`,
    startX + 98,
    startY + 22,
    {
      align: "right"
    }
  );

  // Transit Origin
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(10);
  doc.text(`${data.sttOriginCityTransit}`, startX + 87, startY + 25.5, {
    align: "right"
  });

  // Transit Destinasi
  doc.setTextColor("#333333");
  doc.setFontSize(10);
  doc.text(`${data.sttDestinationCityTransit}`, startX + 98, startY + 25.5, {
    align: "right"
  });

  // Destinasi For Tier Area
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  const splitDestination = doc.splitTextToSize(
    data.sttDestinationDistrictName,
    65
  );
  doc.text(splitDestination, startX + 7, startY + 29);

  // Shipment Area
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(12);
  doc.text(
    `${abbreviationVendorCode(data.sttVendorName, data.sttDistrictType)} ${
      data.sttDistrictUrsaCode
    }`,
    startX + 98,
    startY + 30,
    { align: "right" }
  );

  // Barcode Value
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  doc.text(barcodeValue, startX + 7, startY + 17);

  // Barcode Value Ninja
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  doc.text(`${vendorRefCodeValue}`, startX + 7, startY + 109);

  // Label Pengirim
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text("Pengirim:", startX + 7, startY + 39);

  // Detail Pengirim
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttSenderAddressAndPhone = doc.splitTextToSize(
    `${badWordsMasking(data.sttSenderName).toUpperCase()}\n${maskPhone(
      data.sttSenderPhone
    )}\n${senderSection(senderAddress).senderAddress.toUpperCase()}`,
    80
  );
  doc.text(splitSttSenderAddressAndPhone, startX + 7, startY + 43);

  // Label Penerima
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text("Penerima:", startX + 7, startY + 54);

  // Detail Penerima
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttRecipientAddressAndPhone = doc.splitTextToSize(
    `${data.sttRecipientName.toUpperCase()}\n${
      data.sttRecipientPhone
    }\n${receiverSection(receiverAddress).receiverAddress.toUpperCase()}`,
    80
  );
  doc.text(splitSttRecipientAddressAndPhone, startX + 7, startY + 58);

  // Remarks
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(8);
  doc.text(
    vendorPickupDetail(data.sttVendorName, data.sttDistrictType),
    startX + 7,
    startY + isVendorAvailable(`${vendorRefCodeValue}`, 1).vendorSectionHeight
  );

  // Detail Remarks
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  const elipsisCommodityName =
    data.sttCommodityName.length >= 43
      ? `${data.sttCommodityName.substr(0, 43)}...`
      : data.sttCommodityName;
  doc.text(
    elipsisCommodityName,
    startX + 7,
    startY +
      isVendorAvailable(`${vendorRefCodeValue}`, 1).commoditySectionHeight
  );

  // adding Y position for labels
  const addYLabel = 2.5;

  // Name Of POS Booking
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  const nameWidth = handleNameWithLabels(data, false);
  const sttBookedSplit = splitBookedName({
    doc,
    bookedName: data.sttBookedName,
    nameWidth
  });
  doc.text(
    sttBookedSplit,
    startX + 7,
    startY + isVendorAvailable(`${vendorRefCodeValue}`, 1).bookedBySection
  );

  // DG
  let dgPosition = 0;
  if (data.isDangerousGoods) {
    dgPosition = 12;
    const dgBg = await import("@/app/ui/assets/images/rhombus.jpg");
    doc.setFont("helvetica", "normal");
    doc.addImage(
      dgBg.default,
      "JPG",
      startX + 89,
      startY + addYLabel + 94,
      10,
      8,
      "dgBG",
      "FAST"
    );
    doc.setTextColor("#FFFFFF");
    doc.setFontSize(8);
    doc.text("DG", startX + 92, startY + addYLabel + 99);
  }
  // DO
  if (data.sttIsDo) {
    const { x: bx, y: by } = DOPositions(clientValue, 0).background;
    const { x: tx, y: ty } = DOPositions(clientValue, 0).text;
    doc.setFont("helvetica", "normal");
    doc.setFillColor("#333333");
    doc.roundedRect(
      startX + bx - dgPosition,
      startY + addYLabel + by,
      9,
      8,
      1,
      1,
      "FD"
    );
    doc.setTextColor("#FFFFFF");
    doc.setFontSize(8);
    doc.text("DO", startX + tx - dgPosition, startY + addYLabel + ty);
  }

  // CA
  if (data.sttShipmentSource) {
    const { y } = clientLabelSection(clientValue).clientValueCoorSectThermal;
    doc.setFont("helvetica", "normal");
    doc.setFillColor("#333333");
    doc.roundedRect(
      startX + 90 - dgPosition,
      startY + addYLabel + 94,
      9,
      8,
      1,
      1,
      "F"
    );
    doc.setTextColor("#FFFFFF");
    doc.setFontSize(8);
    doc.text(clientValue, startX + 94.5 - dgPosition, startY + addYLabel + y, {
      align: "center"
    });
  }

  // Extension
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text(`Ex. Ref: ${externalRefValue}`, startX + 97, startY + 109, {
    align: "right"
  });

  // Price
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  if (data.sttIsCod) {
    doc.text(
      `COD: ${formatPrice(data.sttCodAmount).replace(",", ".")}`,
      startX + 33,
      startY + 116
    );
  } else {
    doc.text("NON-COD", startX + 33, startY + 116);
  }

  if (estimationBound(shipmentAlgo, bookingType, accountType)) {
    doc.text("-", startX + 7, startY + 116);
  } else {
    doc.text(
      data.totalTariff ? formatPrice(Number(data.totalTariff)) : "-",
      startX + 7,
      startY + 116
    );
  }

  // Kendala
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.text(
    doc.splitTextToSize(
      "Download Aplikasi Lion Parcel melalui Appstore atau Playstore dan lacak paketmu sekarang!",
      65
    ),
    startX + 7,
    startY + 134
  );
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(6.5);
  doc.text("www.lionparcel.com", startX + 7, startY + 140);

  // detail price
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.setTextColor("#333333");

  if (estimationBound(shipmentAlgo, bookingType, accountType)) {
    doc.text(`Biaya: -`, startX + 7, startY + 123);
    doc.text(`Asuransi: -`, startX + 7, startY + 126);
    doc.text(`Surcharge: -`, startX + 7, startY + 129);
  } else {
    doc.text(
      `Biaya: ${
        Number(data.totalRate) > 0 ? formatPrice(Number(data.totalRate)) : "-"
      }`,
      startX + 7,
      startY + 123
    );
    doc.text(
      `Asuransi: ${
        data.sttInsuranceRate > 0 ? formatPrice(data.sttInsuranceRate) : "-"
      }`,
      startX + 7,
      startY + 126
    );
    doc.text(
      `Surcharge: ${
        data.sttTotalSurcharge > 0 ? formatPrice(data.sttTotalSurcharge) : "-"
      }`,
      startX + 7,
      startY + 129
    );
  }

  doc.text(
    `BM: ${
      Number(data.sttBmTaxRate) > 0
        ? formatPrice(Number(data.sttBmTaxRate))
        : "-"
    }`,
    startX + 33,
    startY + 123
  );

  doc.text(
    `PPN: ${
      Number(data.sttPpnTaxRate) > 0
        ? formatPrice(Number(data.sttPpnTaxRate))
        : "-"
    }`,
    startX + 33,
    startY + 126
  );
  doc.text(
    `PPH: ${
      Number(data.sttPphTaxRate) > 0
        ? formatPrice(Number(data.sttPphTaxRate))
        : "-"
    }`,
    startX + 33,
    startY + 129
  );

  // detail weight & dimension SECTION ONE
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text(pieceData.stt_piece_count, startX + 69, startY + 123, {
    align: "right"
  });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.text(`${pieceData.stt_piece_weight} Kg`, startX + 69, startY + 126, {
    align: "right"
  });
  doc.text(`${pieceData.stt_piece_dimension} Cm`, startX + 69, startY + 129, {
    align: "right"
  });
};
