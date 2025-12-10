import { jsPDF } from "jspdf";
import {
  productRect,
  sentDate,
  senderSection,
  receiverSection,
  clientLabelSection,
  convertQRCode
} from "../module";

const generatePDF = async (logo: any, barcode: any, vendorRefCode: any) => {
  const senderAddress =
    "JL KEDUNG DAWA RAYA NO. 37 DK. SELILING RT.02 RW.06, KECAMATAN ALIAN, KABUPATEN KEBUMEN, JAWA TENGAH, ASIA TENGGARA, KODE POS 54352";
  const receiverAddress =
    "JL KEDUNG DAWA NO. 37 RUMAH DEKAT MUSHOLA AL-AZHAR BELOK KIRI ADA CAT WARNA HIJAU MUDA. HARAP HUBUNGI LILIS NOMORNYA ADALAH 08785538823 DK. SELILING RT.02 RW.06, KECAMATAN ALIAN, KABUPATEN KEBUMEN KODE POS 54352, KABUPATEN KEBUMEN, KABUPATEN KEBUMEN, JAWA TENGAH, ASIA TENGGARA, ASIA, ATLAS, SEMESTA ALAM TAK TEHINGGA KEMANAPUN KAU PERGI BERSAMA NOBITA, JAWA TENGAH, ASIA TENGGARA, ASIA, ATLAS, SEMESTA ALAM TAK TEHINGGA KEMANAPUN KAU PERGI BERSAMA NOBITA";
  const clientValue = "BL";
  const productType = "REGPACK";
  const month = "Januari";
  const qrcodeValue = await convertQRCode("1234567890");

  const doc: any = new jsPDF("p", "mm", "a4", true);
  /*------------------------------------------------------ 
    ---------------------- SECTION 1 -----------------------
    ------------------------------------------------------ */
  doc.addImage(logo, "PNG", 7, 7, 25, 5, "logo", "FAST", 0);
  doc.addImage(barcode, "PNG", 6, 18, 33, 8, "barcode", "FAST", 0);
  doc.addImage(vendorRefCode, "PNG", 69, 18, 33, 8, "vendor-ref-no", "FAST", 0);
  doc.addImage(qrcodeValue, "PNG", 70, 109.5, 35, 39, "qrcode", "FAST", 0);

  doc.setLineWidth(0.3);
  doc.rect(5, 5, 99, 142);

  doc.line(5, 14, 104, 14);
  doc.line(70, 5, 70, 14);

  // Tipe Produk
  doc.setFont("helvetica", "bold");
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(35, 7.5, productRect(productType), 4, 1, 1, "FD");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(7);
  doc.text(productType, 37.5, 10.3);

  // SLA
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text("2 - 3 Hari", 67, 10.5, null, null, "right");

  // Sent Date
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text(`27 ${month} 2021`, sentDate(month).sectOneLeft, 8);

  // Origin Destination
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(14);
  doc.text("CGK - MDN", 101, 30, null, null, "right");

  // Transit Origin
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(11);
  doc.text("SUB", 88, 33.5, null, null, "right");

  // Transit Destination
  doc.setTextColor("#333333");
  doc.setFontSize(11);
  doc.text("DPS", 101, 33.5, null, null, "right");

  // Destinasi For Tier Area
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  const splitDestinationDistrictName = doc.splitTextToSize(
    "SIDENRENGGH (WATANG SIDENRENG), WAATTANG RAPPANG/RAPANG",
    45
  );
  doc.text(splitDestinationDistrictName, 7, 29);

  // Shipment Area
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(12);
  doc.text("DM", 39, 24);

  // Barcode Value
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("ABC45678909876JKL", 7, 17);

  // Barcode Value Ninja
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("LPC11LP1627917392731", 101, 17, null, null, "right");

  // Label Sender
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text("Pengirim:", 7, 39);

  // Detail Sender
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttSenderAddressAndPhone = doc.splitTextToSize(
    `ENO DESTIAS\n${senderSection(senderAddress).senderAddress}\n087855388234`,
    90
  );
  doc.text(splitSttSenderAddressAndPhone, 7, 43);

  // Label Receiver
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text(
    "Penerima:",
    7,
    senderSection(senderAddress).heightReceiverLabelSect1And2
  );

  // Detail Receiver
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttRecipientAddressAndPhone = doc.splitTextToSize(
    `FUAD RIFKI Z\n${
      receiverSection(receiverAddress).receiverAddress
    }\n087855388234`,
    90
  );
  doc.text(
    splitSttRecipientAddressAndPhone,
    7,
    senderSection(receiverAddress).heightReceiverAddressSect1And2
  );

  // Remarks
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(8);
  doc.text("Paket Diambil di PT POS Indonesia", 7, 97);

  // Detail Remarks
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("BAJU RENANG", 7, 101);

  // Name Of POS Booking
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("PT ABC INDONESIA", 7, 109);

  // DO
  doc.setFont("helvetica", "normal");
  doc.roundedRect(82, 94, 9, 8, 1, 1, "FD");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(8);
  doc.text("DO", 84.5, 99);

  // CA
  doc.setFont("helvetica", "normal");
  doc.setFillColor("#333333");
  doc.roundedRect(93, 94, 9, 8, 1, 1, "F");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(8);
  doc.text(
    clientValue,
    clientLabelSection(clientValue).clientValueCoorSect1.x,
    clientLabelSection(clientValue).clientValueCoorSect1.y
  );

  // Extension
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("Ext. Ref: -", 100, 109, null, null, "right");

  // Price
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("COD", 33, 116);
  doc.text("RP 2.789.908", 69, 116, null, null, "right");
  doc.text("RP 6.789.546", 7, 116);

  // Problem & Detail
  doc.setFont("helvetica", "normal");
  doc.setFontSize(75.8);
  doc.text("Kiriman Paket Anda Terkendala? Hubungi Tim Klaim Kami", 7, 137);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor("#B82025");
  doc.text("www.lionparcel.com/claim", 7, 140);
  doc.setFont("helvetica", "normal");
  doc.text("S&K : lionparcel.com/sk", 7, 143);

  // Detail Price
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.setTextColor("#333333");

  doc.text("Biaya: RP. 5.678.453", 7, 123);
  doc.text("Asuransi: RP. 4.768.543", 7, 126);
  doc.text("Surcharge: RP. 6.678.456", 7, 129);
  doc.text("BM: RP. 6.567.345", 33, 123);
  doc.text("PPN: RP. 6.998.678", 33, 126);
  doc.text("PPH: RP. 4.890.546", 33, 129);

  // Detail Weight & Dimension
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("1/4", 69, 123, null, null, "right");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.text("12365 Kg", 69, 126, null, null, "right");
  doc.text("12/56/789 Cm", 69, 129, null, null, "right");

  doc.line(5, 35, 104, 35);

  doc.line(5, 111, 104, 111); // garis horizontal footer 1
  doc.line(5, 119, 71, 119); // garis horizontal footer 2
  doc.line(71, 111, 71, 147); // garis vertikal besar
  doc.line(32, 111, 32, 119); // garis vertikal kecil
  doc.line(5, 132, 71, 132); // garis horizontal footer 3

  /*------------------------------------------------------ 
    ---------------------- SECTION 2 -----------------------
    ------------------------------------------------------ */

  doc.addImage(logo, "PNG", 108, 7, 25, 5, "logo", "FAST", 0);
  doc.addImage(barcode, "PNG", 107, 18, 33, 8, "barcode", "FAST", 0);
  doc.addImage(barcode, "PNG", 172, 18, 31.5, 8, "barcode", "FAST", 0);
  doc.addImage(qrcodeValue, "PNG", 171, 109, 35, 39, "qrcode", "FAST", 0);

  doc.setLineWidth(0.3);
  doc.rect(106, 5, 99, 142);

  doc.line(106, 14, 205, 14);
  doc.line(172, 5, 172, 14);

  // Product Type
  doc.roundedRect(136, 4, productRect(productType), 4, 1, 1, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(7);
  doc.text(productType, 138, 10.5);

  // SLA
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text("2 - 3 Hari", 170, 10.5, null, null, "right");

  // Sent Date
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text(`27 ${month} 2021`, sentDate(month).sectTwoLeft, 10.5);

  // Origin Destination
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(14);
  doc.text("CGK - MDN", 203, 30, null, null, "right");

  // Transit Origin
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(11);
  doc.text("SUB", 190, 33.5, null, null, "right");

  // Transit Destination
  doc.setTextColor("#333333");
  doc.setFontSize(11);
  doc.text("DPS", 203, 33.5, null, null, "right");

  // Destinasi For Tier Area
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  const splitDestinationDistrictNameSec2 = doc.splitTextToSize(
    "SIDENRENGGH (WATANG SIDENRENG), WAATTANG RAPPANG/RAPANG",
    50
  );
  doc.text(splitDestinationDistrictNameSec2, 108, 29);

  // Shipment Area
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(12);
  doc.text("DM", 141, 24);

  // Barcode Value
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("ABC45678909876JKL", 108, 17);

  // Barcode Value Ninja
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("LPC11LP1627917392731", 202, 17, null, null, "right");

  // Label Sender
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text("Pengirim:", 108, 39);

  // Detail Sender
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttSenderAddressAndPhoneSec2 = doc.splitTextToSize(
    `ENO DESTIAS\n${senderSection(senderAddress).senderAddress}\n087855388234`,
    90
  );
  doc.text(splitSttSenderAddressAndPhoneSec2, 108, 43);

  // Label Receiver
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text(
    "Penerima:",
    108,
    senderSection(senderAddress).heightReceiverLabelSect1And2
  );

  // Detail Receiver
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttRecipientAddressAndPhoneSec2 = doc.splitTextToSize(
    `FUAD RIFKI Z\n${
      receiverSection(receiverAddress).receiverAddress
    }\n087855388234`,
    90
  );
  doc.text(
    splitSttRecipientAddressAndPhoneSec2,
    108,
    senderSection(senderAddress).heightReceiverAddressSect1And2
  );

  // Remarks
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(8);
  doc.text("Paket Diambil di PT POS Indonesia", 108, 97);

  // Detail Remarks
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("BAJU RENANG", 108, 101);

  // Name Of POS Booking
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("PT ABC INDONESIA", 108, 109);

  // DO
  doc.setFont("helvetica", "normal");
  doc.roundedRect(183, 94, 9, 8, 1, 1, "FD");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(8);
  doc.text("DO", 185.5, 99);

  // CA
  doc.setFont("helvetica", "normal");
  doc.setFillColor("#333333");
  doc.roundedRect(194, 94, 9, 8, 1, 1, "F");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(8);
  doc.text(
    clientValue,
    clientLabelSection(clientValue).clientValueCoorSect2.x,
    clientLabelSection(clientValue).clientValueCoorSect2.y
  );

  // Extension
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("Ext. Ref: -", 200, 109, null, null, "right");

  // Price
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("COD", 136, 116);
  doc.text("RP 2.789.908", 170, 116, null, null, "right");
  doc.text("RP 6.789.546", 108, 116);

  // Problem & Detail
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.text("Kiriman Paket Anda Terkendala? Hubungi Tim Klaim Kami", 108, 137);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor("#B82025");
  doc.text("www.lionparcel.com/claim", 108, 140);
  doc.setFont("helvetica", "normal");
  doc.text("S&K : lionparcel.com/sk", 108, 143);

  // Detail Price
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6.5);
  doc.text("Biaya: RP. 5.678.453", 108, 123);
  doc.text("Asuransi: RP. 4.768.543", 108, 126);
  doc.text("Surcharge: RP. 6.678.456", 108, 129);
  doc.text("BM: RP. 6.567.345", 136, 123);
  doc.text("PPN: RP. 6.998.678", 136, 126);
  doc.text("PPH: RP. 4.890.546", 136, 129);

  // Detail Weight & Dimension
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("2/4", 170, 123, null, null, "right");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.text("12365 Kg", 170, 126, null, null, "right");
  doc.text("12/56/789 Cm", 170, 129, null, null, "right");

  doc.line(106, 35, 205, 35);

  doc.line(106, 111, 205, 111); // garis horizontal footer 1
  doc.line(106, 119, 172, 119); // garis horizontal footer 2
  doc.line(172, 111, 172, 147); // garis vertikal besar
  doc.line(135, 111, 135, 119); // garis vertikal kecil
  doc.line(106, 132, 172, 132); // garis horizontal footer 3

  /*------------------------------------------------------ 
    ---------------------- SECTION 3 -----------------------
    ------------------------------------------------------ */
  doc.addImage("logo url", "PNG", 7, 151, 25, 5, "logo", "FAST", 0);
  doc.addImage(barcode, "PNG", 6, 162, 33, 8, "barcode", "FAST", 0);
  doc.addImage(barcode, "PNG", 70, 162, 32, 8, "vendor-ref-no", "FAST", 0);
  doc.addImage(qrcodeValue, "PNG", 70, 252.5, 35, 39, "qrcode", "FAST", 0);

  doc.rect(5, 149, 99, 142);

  doc.line(5, 158, 104, 158);
  doc.line(71, 149, 71, 158);

  // Tipe Produk
  doc.setFillColor("#333333");
  doc.roundedRect(35, 152, productRect(productType), 4, 1, 1, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(7);
  doc.text(productType, 37.3, 154.7);

  // SLA
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text("5 -11 Hari", 68, 154.5, null, null, "right");

  // Sent Date
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text(`27 ${month} 2021`, sentDate(month).sectThreeLeft, 154.5);

  // Origin Destination
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(14);
  doc.text("DPS - BDG", 101, 174, null, null, "right");

  // Transit Origin
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(11);
  doc.text("DPK", 88, 178, null, null, "right");

  // Transit Destination
  doc.setTextColor("#333333");
  doc.setFontSize(11);
  doc.text("BGR", 101, 178, null, null, "right");

  // Destinasi For Tier Area
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  const splitDestinationDistrictNameSec3 = doc.splitTextToSize(
    "SIDENRENGGH (WATANG SIDENRENG), WAATTANG RAPPANG/RAPANG",
    50
  );
  doc.text(splitDestinationDistrictNameSec3, 3, 174);

  // Shipment Area
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(12);
  doc.text("P-DMK", 39, 168, null, null, "right");

  // Barcode Value
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("12345677844", 7, 161);

  // Barcode Value Ninja
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("LPC11LP1627917392731", 101, 161, null, null, "right");

  // Label Sender
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text("Pengirim:", 7, 185);

  // Detail Sender
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttSenderAddressAndPhoneSec3 = doc.splitTextToSize(
    `ENO DESTIAS\n${senderSection(senderAddress).senderAddress}\n087855388234`,
    90
  );
  doc.text(splitSttSenderAddressAndPhoneSec3, 3, 189);

  // Label Receiver
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text(
    "Penerima:",
    7,
    senderSection(senderAddress).heightReceiverLabelSect3And4
  );

  // Detail Receiver
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttRecipientAddressAndPhoneSec3 = doc.splitTextToSize(
    `FUAD RIFKI Z\n${
      receiverSection(receiverAddress).receiverAddress
    }\n087855388234`,
    90
  );
  doc.text(
    splitSttRecipientAddressAndPhoneSec3,
    7,
    senderSection(senderAddress).heightReceiverAddressSect3And4
  );

  // Remarks
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(8);
  doc.text("Paket Diambil di PT POS Indonesia", 7, 241);

  // Detail Remarks
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("HANDPHONE DAN PERANGKAT LAINNYA", 7, 245);

  // Name Of POS Booking
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("PT ABC INDONESIA", 7, 252);

  // DO
  doc.setFont("helvetica", "normal");
  doc.roundedRect(82, 238, 9, 8, 1, 1, "FD");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(8);
  doc.text("DO", 84.5, 243);

  // CA
  doc.setFont("helvetica", "normal");
  doc.setFillColor("#333333");
  doc.roundedRect(93, 238, 9, 8, 1, 1, "F");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(8);
  doc.text(
    clientValue,
    clientLabelSection(clientValue).clientValueCoorSect3.x,
    clientLabelSection(clientValue).clientValueCoorSect3.y
  );

  // Extension
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("Ex. Ref: 987979", 100, 252, null, null, "right");

  // Price
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  doc.text("COD", 33, 159);
  doc.text("RP 2.789.908", 69, 259, null, null, "right");
  doc.text("RP 6.789.546", 7, 259);

  // Problem & Detail
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.text("Kiriman Paket Anda Terkendala? Hubungi Tim Klaim Kami", 7, 285);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor("#B82025");
  doc.text("www.lionparcel.com/claim", 7, 288);
  doc.setFont("helvetica", "normal");
  doc.text("S&K : lionparcel.com/sk", 7, 291);

  // Detail Price
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.setTextColor("#333333");
  doc.text("Biaya: RP. 5.678.453", 7, 267);
  doc.text("Asuransi: RP. 4.768.543", 7, 270);
  doc.text("Surcharge: RP. 6.678.456", 7, 273);
  doc.text("BM: RP. 6.567.345", 33, 267);
  doc.text("PPN: RP. 6.998.678", 33, 270);
  doc.text("PPH: RP. 4.890.546", 33, 273);

  // Detail Weight & Dimension
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("3/4", 69, 167, null, null, "right");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.text("2 Kg", 69, 270, null, null, "right");
  doc.text("3/5.8/78", 69, 273, null, null, "right");

  doc.line(5, 181, 104, 181);

  doc.line(5, 254, 104, 254); // garis horizontal footer 1
  doc.line(5, 262, 71, 262); // garis horizontal footer 2
  doc.line(71, 291, 71, 254); // garis vertikal besar
  doc.line(32, 262, 32, 254); // garis vertikal kecil
  doc.line(5, 276, 71, 276); // garis horizontal footer 3

  /*------------------------------------------------------ 
    ---------------------- SECTION 4 -----------------------
    ------------------------------------------------------ */
  doc.addImage(logo, "PNG", 108, 151, 25, 5, "logo", "FAST", 0);
  doc.addImage(barcode, "PNG", 107, 162, 33, 8, "barcode", "FAST", 0);
  doc.addImage(barcode, "PNG", 172, 162, 31.5, 8, "vendor-ref-no", "FAST", 0);
  doc.addImage(qrcodeValue, "PNG", 171, 252.5, 35, 39, "qrcode", "FAST", 0);

  doc.rect(106, 149, 99, 142);

  doc.line(106, 158, 205, 158);
  doc.line(172, 149, 172, 158);

  // Tipe Produk
  doc.setFillColor("#333333");
  doc.roundedRect(136, 152, productRect(productType), 4, 1, 1, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(7);
  doc.text(productType, 138, 154.7);

  // SLA
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text("23 - 45 Hari", 170, 154.5, null, null, "right");

  // Sent Date
  doc.setTextColor("#333333");
  doc.setFontSize(9);
  doc.text(`27 ${month} 2021`, sentDate(month).sectFourLeft, 154.5);

  // Origin Destination
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(14);
  doc.text("SBY - DPS", 203, 174, null, null, "right");

  // Transit Origin
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(11);
  doc.text("KDY", 190, 178, null, null, "right");

  // Transit Destination
  doc.setTextColor("#333333");
  doc.setFontSize(11);
  doc.text("PIK", 203, 178, null, null, "right");

  // Destinasi For Tier Area
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  const splitDestinationDistrictNameSec4 = doc.splitTextToSize(
    "SIDENRENGGH (WATANG SIDENRENG), WAATTANG RAPPANG/RAPANG",
    50
  );
  doc.text(splitDestinationDistrictNameSec4, 108, 174);

  // Shipment Area
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(12);
  doc.text("PL. JDK", 141, 168);

  // Barcode Value
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("78687646302940", 108, 161);

  // Barcode Value Ninja
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("LPC11LP1627917392731", 202, 161, null, null, "right");

  // Label Sender
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(8);
  doc.text("Pengirim:", 108, 185);

  // Detail Sender
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttSenderAddressAndPhoneSec4 = doc.splitTextToSize(
    `ENO DESTIAS\n${senderSection(senderAddress).senderAddress}\n087855388234`,
    90
  );
  doc.text(splitSttSenderAddressAndPhoneSec4, 108, 189);

  // Label Receiver
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(7);
  doc.text(
    "Penerima:",
    108,
    senderSection(senderAddress).heightReceiverLabelSect3And4
  );

  // Detail Receiver
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  const splitSttRecipientAddressAndPhoneSec4 = doc.splitTextToSize(
    `FUAD RIFKI Z\n${
      receiverSection(receiverAddress).receiverAddress
    }\n087855388234`,
    90
  );
  doc.text(
    splitSttRecipientAddressAndPhoneSec4,
    108,
    senderSection(senderAddress).heightReceiverAddressSect3And4
  );

  // Remarks
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#000000");
  doc.setFontSize(8);
  doc.text("Paket Diambil di PT POS Indonesia", 108, 241);

  // Detail Remarks
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("BAJU OLAH RAGA MAHAL", 108, 245);

  // Name Of POS Booking
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("PT ABC INDONESIA", 108, 252);

  // DO
  doc.setFont("helvetica", "normal");
  doc.roundedRect(183, 238, 9, 8, 1, 1, "FD");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(8);
  doc.text("DO", 185.5, 243);

  // CA
  doc.setFont("helvetica", "normal");
  doc.setFillColor("#333333");
  doc.roundedRect(194, 238, 9, 8, 1, 1, "F");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(8);
  doc.text(
    clientValue,
    clientLabelSection(clientValue).clientValueCoorSect4.x,
    clientLabelSection(clientValue).clientValueCoorSect4.y
  );

  // Extension
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("Ex. Ref: - ", 200, 252, null, null, "right");

  // Price
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("COD", 136, 259);
  doc.text("RP 2.789.908", 170, 259, null, null, "right");
  doc.text("RP 6.789.546", 108, 259);

  // Problem & Detail
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.text("Kiriman Paket Anda Terkendala? Hubungi Tim Klaim Kami", 108, 281);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor("#B82025");
  doc.text("www.lionparcel.com/claim", 108, 284);
  doc.setFont("helvetica", "normal");
  doc.text("S&K : lionparcel.com/sk", 108, 287);

  // Detail Price
  doc.setTextColor("#333333");
  doc.text("Biaya: RP. 5.678.453", 108, 267);
  doc.text("Asuransi: RP. 4.768.543", 108, 271);
  doc.text("Surcharge: RP. 6.678.456", 108, 273);
  doc.text("BM: RP. 6.567.345", 136, 267);
  doc.text("PPN: RP. 6.998.678", 136, 271);
  doc.text("PPH: RP. 4.890", 136, 273);

  // Detail Weight & Dimension
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("4/4", 170, 267, null, null, "right");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.5);
  doc.text("12365 Kg", 170, 271, null, null, "right");
  doc.text("12/56/789 Cm", 170, 273, null, null, "right");

  doc.line(106, 181, 205, 181);

  doc.line(106, 254, 205, 254); // garis horizontal footer 1
  doc.line(106, 262, 172, 262); // garis horizontal footer 2
  doc.line(172, 291, 172, 254); // garis vertikal besar
  doc.line(135, 262, 135, 254); // garis vertikal kecil
  doc.line(106, 276, 172, 276); // garis horizontal footer 3

  doc.setProperties({
    title: `resi-template.pdf`
  });

  window.open(doc.output("bloburl"), "_blank");
};

export default generatePDF;
