import { jsPDF } from "jspdf";
import {
  senderSection,
  externalRefSection,
  abbreviationVendorCode
} from "../module";
import { formatPrice } from "@/app/infrastructures/misc/Utils";
import { PrintDataEntitas } from "@/domain/entities/Booking";

const generateResiA6 = async (
  accountType: string,
  data: PrintDataEntitas[],
  logo: string
) => {
  const paper = "a6";
  const addX = [0, 101, 0, 101];
  const addY = [0, 0, 145, 145];
  let position = 0;
  const doc: any = new jsPDF("p", "mm", paper, true);

  const logoProperties = doc.getImageProperties(logo);
  const logoAspectRatio = logoProperties.height / logoProperties.width;
  for (const item of data) {
    if (position > 0) {
      position = 0;
      doc.addPage(paper, "p");
    }
    const senderAddress = item.sttOriginCityName;
    const externalRefValue = externalRefSection(item.sttNoRefExternal)
      .externalRef;

    doc.addImage(
      logo,
      "PNG",
      72 + addX[position],
      5 + addY[position],
      28,
      logoAspectRatio * 28,
      "logo",
      "FAST",
      0
    );
    doc.addImage(
      item.barcode,
      "PNG",
      6 + addX[position],
      18 + addY[position],
      55,
      9,
      `barcode-${item.sttNo}`,
      "FAST",
      0
    );

    doc.setLineWidth(0.2);
    if (item.estimateSla.length > 8) {
      doc.line(
        43 + addX[position],
        7 + addY[position],
        43 + addX[position],
        12.5 + addY[position]
      ); // garis vertikal header
    } else {
      doc.line(
        41 + addX[position],
        7 + addY[position],
        41 + addX[position],
        12.5 + addY[position]
      ); // garis vertikal header
    }
    doc.line(
      7 + addX[position],
      14 + addY[position],
      98.5 + addX[position],
      14 + addY[position]
    );

    doc.setFillColor("#333333");
    doc.setDrawColor("#333333");

    // SLA
    doc.setFont("helvetica", "normal");
    doc.setTextColor("#333333");
    doc.setFontSize(9);
    doc.text(`${item.estimateSla}`, 28 + addX[position], 10.5 + addY[position]);

    // Transit Origin
    doc.setFont("helvetica", "bold");
    doc.setTextColor("#333333");
    doc.setFontSize(11);
    doc.text(
      `${item.sttOriginCityTransit}`,
      87 + addX[position],
      25.5 + addY[position],
      null,
      null,
      "right"
    );

    // Transit Destination
    doc.setTextColor("#333333");
    doc.setFontSize(11);
    doc.text(
      `${item.sttDestinationCityTransit}`,
      101 + addX[position],
      25.5 + addY[position],
      null,
      null,
      "right"
    );

    // Destinasi For Tier Area
    doc.setFont("helvetica", "normal");
    doc.setTextColor("#333333");
    doc.setFontSize(6);
    const splitDestinationDistrictName = doc.splitTextToSize(
      item.sttDestinationDistrictName,
      65
    );
    doc.text(
      splitDestinationDistrictName,
      7 + addX[position],
      29 + addY[position]
    );

    // Shipment Area
    doc.setFont("helvetica", "bold");
    doc.setTextColor("#333333");
    doc.setFontSize(12);
    doc.text(
      `${abbreviationVendorCode(item.sttVendorName, item.sttDistrictType)} ${
        item.sttDistrictUrsaCode
      }`,
      101 + addX[position],
      30 + addY[position],
      null,
      "right"
    );
    // Barcode Value
    doc.setFont("helvetica", "normal");
    doc.setTextColor("#333333");
    doc.setFontSize(6);
    doc.text(
      item.sttElexysNo || item.sttNo,
      7 + addX[position],
      17 + addY[position]
    );

    // Barcode Value Ninja
    doc.setFont("helvetica", "normal");
    doc.setTextColor("#333333");
    doc.setFontSize(6);
    doc.text(
      `${item.sttVendorRefferenceNo}`,
      7 + addX[position],
      109 + addY[position]
    );

    // Label Sender
    doc.setFont("helvetica", "bold");
    doc.setTextColor("#000000");
    doc.setFontSize(7);
    doc.text("Pengirim:", 7 + addX[position], 40 + addY[position]);

    // Label Receiver
    doc.setFont("helvetica", "bold");
    doc.setTextColor("#000000");
    doc.setFontSize(7);
    doc.text(
      "Penerima:",
      7 + addX[position],
      senderSection(senderAddress).heightReceiverLabelSect1And2 +
        2 +
        addY[position]
    );

    // Extension
    doc.setFont("helvetica", "normal");
    doc.setTextColor("#333333");
    doc.setFontSize(8);
    doc.text(
      `Ex. Ref: ${externalRefValue}`,
      85 + addX[position],
      109 + addY[position],
      null,
      null,
      "right"
    );

    // Name Of POS Booking
    doc.setFont("helvetica", "bold");
    doc.setTextColor("#333333");
    doc.setFontSize(7);
    const sttBookedSplit = doc.splitTextToSize(
      item.sttBookedName.length > 130
        ? `${item.sttBookedName.substr(0, 130)}...`
        : item.sttBookedName,
      70
    );
    doc.text(sttBookedSplit, 7 + addX[position], 104 + addY[position]);

    // Problem & Detail
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    doc.text(
      doc.splitTextToSize(
        "Download Aplikasi Lion Parcel melalui Appstore atau Playstore dan lacak paketmu sekarang!",
        65
      ),
      7 + addX[position],
      136 + addY[position]
    );
    doc.setFont("helvetica", "bold");
    doc.setTextColor("#333333");
    doc.setFontSize(6.5);
    doc.text("www.lionparcel.com", 7 + addX[position], 143 + addY[position]);

    // Detail Price
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor("#333333");

    doc.text(`Biaya:`, 7 + addX[position], 123 + addY[position]);
    doc.text(`Asuransi:`, 7 + addX[position], 126 + addY[position]);
    doc.text(`Surcharge:`, 7 + addX[position], 129 + addY[position]);
    doc.text(`BM:`, 33 + addX[position], 123 + addY[position]);

    doc.text(
      `PPN: ${
        Number(item.sttPpnTaxRate) > 0
          ? formatPrice(Number(item.sttPpnTaxRate))
          : "-"
      }`,
      33 + addX[position],
      126 + addY[position]
    );
    doc.text(
      `PPH: ${
        Number(item.sttPphTaxRate) > 0
          ? formatPrice(Number(item.sttPphTaxRate))
          : "-"
      }`,
      33 + addX[position],
      129 + addY[position]
    );

    // Detail Weight & Dimension
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.text(
      ` Cm`,
      69 + addX[position],
      129 + addY[position],
      null,
      null,
      "right"
    );

    doc.line(
      7 + addX[position],
      35 + addY[position],
      98.5 + addX[position],
      35 + addY[position]
    );

    doc.line(
      7 + addX[position],
      111 + addY[position],
      98.5 + addX[position],
      111 + addY[position]
    ); // garis horizontal footer 1
    doc.line(
      7 + addX[position],
      119 + addY[position],
      71 + addX[position],
      119 + addY[position]
    ); // garis horizontal footer 2
    doc.line(
      7 + addX[position],
      132 + addY[position],
      71 + addX[position],
      132 + addY[position]
    ); // garis horizontal footer 3

    position++;
  }

  doc.setProperties({
    title: `resi-manual-stt.pdf`
  });

  doc.autoPrint();

  window.open(doc.output("bloburl"), "_blank");
};

export default generateResiA6;
