/* eslint-disable @typescript-eslint/camelcase */
import { jsPDF } from "jspdf";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { layoutSection } from "../layout";

const generatePDF = async (
  bookingType: string,
  accountType: string,
  data: PrintDataEntitas,
  barcode: string,
  vendorRefCode: string,
  barcodeValue: string,
  vendorRefCodeValue: string,
  logo: string,
  shipmentId: string,
  newTab = true
) => {
  const doc: any = new jsPDF("p", "mm", "a6", true);

  let index = 0;
  for (const item of data.sttPieces) {
    if (index > 0) {
      doc.addPage("a6", "p");
    }
    await layoutSection({
      doc,
      bookingType,
      accountType,
      data,
      pieceData: item,
      barcode,
      vendorRefCode,
      barcodeValue,
      vendorRefCodeValue,
      logo,
      shipmentId,
      startX: 0,
      startY: 0
    });

    index++;
  }

  doc.setProperties({
    title: `resi-thermal - ${data.sttNo}.pdf`
  });

  doc.autoPrint();

  if (newTab) {
    window.open(doc.output("bloburl"), "_blank");
  } else {
    window.location.replace(doc.output("bloburl"));
  }
};

export default generatePDF;
