/* eslint-disable @typescript-eslint/camelcase */
import { jsPDF } from "jspdf";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { layoutSection } from "../layout";
import { logoBlack } from "../../receipt-v2/constants/images";

const generateThermalPDF = async (
  accountType: string,
  data: PrintDataEntitas[]
) => {
  const doc: any = new jsPDF("p", "mm", "a6", true);
  const logo = logoBlack;
  let index = 0;
  for (const item of data) {
    if (index > 0) {
      doc.addPage("a6", "p");
    }
    const bookingType = () => {
      if (item.sttShipmentId && !item.sttClientId) {
        return "shipment";
      } else if (!item.sttShipmentId && !item.sttClientId) {
        return "manual";
      } else {
        return "client";
      }
    };
    await layoutSection({
      doc,
      bookingType: bookingType(),
      accountType,
      data: item,
      pieceData: item,
      barcode: item.barcode,
      vendorRefCode: item.vendorRefCode,
      barcodeValue: item.sttNo,
      vendorRefCodeValue: item.sttVendorRefferenceNo,
      logo,
      shipmentId: item.sttShipmentId,
      startX: 0,
      startY: 0
    });

    index++;
  }

  doc.setProperties({
    title: `resi-thermal.pdf`
  });

  doc.autoPrint();

  window.open(doc.output("bloburl"), "_blank");
};

export default generateThermalPDF;
