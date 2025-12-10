import { jsPDF } from "jspdf";

const generatePDF = async () => {
  const doc: any = new jsPDF("p", "mm", "a6", true);

  doc.setLineDash();
  doc.setLineWidth(0.2);
  doc.line(0, 14, 105, 14);

  // ORIGIN DESTINATION
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(14);
  doc.text("BDO - CGK", 80, 9, "right");
  doc.text("BDO - CGK", 80.1, 9, "right");

  // VERTICAL LINE
  doc.setLineWidth(0.5);
  doc.line(83, 5, 83, 10);

  // TRANSIT
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(14);
  doc.text("KDY05", 100, 9, "right");

  // GENESIS BARCODE
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("88LP1657252983379", 5, 18);
  doc.text("88LP1657252983379", 5.1, 18);

  // DESTINATION DISTRICT
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(8);
  doc.text("Penjaringan, Jakarta Utara, Jakarta", 100, 18, "right");

  // CREATED DATE
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text(
    "Dibuat :\n22 DES 2022\n\nEstimasi :\n26 DES 2022",
    100,
    23,
    "right"
  );

  // SHIPER CONSIGNE
  doc.setLineWidth(0.2);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(5, 35, 95, 32, 1, 1);

  // SHIPER LABEL
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("Pengirim", 6, 38);
  doc.text(":", 18, 38);
  doc.setFont("helvetica", "bold");
  doc.text(
    doc.splitTextToSize(
      "PT LION PARCEL KEDOYA BIAN SYAHID KUSUMAH KUSUMAH, 021-*******45",
      80
    ),
    19,
    38
  );

  // CONSIGNE LABEL
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("Penerima", 6, 43);
  doc.text(":", 18, 43);
  doc.setFont("helvetica", "bold");
  doc.text(
    doc.splitTextToSize(
      "JOHN DOE, 021-124568908\nKSOP KELAS IV PANGKAL BALAM, JL YOS SUDARSO NO 1, LONTONG PANCUR PANGKAL BALAM, PANGKALPINANG 33111, KETAPANG, PANGKAL BALAM KOTA PANGKAL PINANG, KE......",
      80
    ),
    19,
    43
  );

  // ADDRESS TYPE
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(6, 46, 10, 3, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(6);
  doc.text("Rumah", 7.5, 48);

  // COMMODITY
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text(
    doc.splitTextToSize(
      "Sparepart Elektronik/Electronic Sparepart Sparepartjkjmkj Sparepart",
      60
    ),
    6,
    63
  );

  // COD
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(69, 59, 10, 6, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(9);
  doc.text("COD", 70.5, 63);

  // PAD
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(80, 59, 10, 6, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(9);
  doc.text("PAD", 82, 63);

  // DO
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(91, 59, 8, 6, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(9);
  doc.text("DO", 92.7, 63);

  // NX /JN
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(69, 70, 8, 6, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(9);
  doc.text("NX", 70.8, 74);

  // REFF
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("Ex. Ref : ASDF1234ASDF1234", 100, 82, "right");

  // COMPANY
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("PT Mentari Cipta Surya SE", 5, 82);

  // LINE MIDDLE
  doc.setLineWidth(0.2);
  doc.line(0, 85, 104, 85);

  // COD PRICE
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(10);
  doc.text("COD:", 5, 91);
  doc.text("Rp 45.000", 15, 91);

  // PAD PRICE
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(10);
  doc.text(`PAD:`, 5, 95);
  doc.text(`Rp 20.000`, 15, 95);

  // PRICE LEFT
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("Total Biaya", 5, 100);
  doc.text(":", 17, 100);
  doc.setFont("helvetica", "bold");
  doc.text("Rp. 20.000", 20, 100);
  doc.setFont("helvetica", "normal");
  doc.text("Biaya Kirim", 5, 104);
  doc.text(":", 17, 104);
  doc.text("Rp. 20.000", 20, 104);
  doc.text("Asuransi", 5, 108);
  doc.text(":", 17, 108);
  doc.text("Rp. 20.000", 20, 108);

  // PRICE RIGHT
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("Total Berat", 35, 100);
  doc.text(":", 47, 100);
  doc.setFont("helvetica", "bold");
  doc.text("20 Kg", 48, 100);
  doc.setFont("helvetica", "normal");
  doc.text("Pajak/BM", 35, 104);
  doc.text(":", 47, 104);
  doc.text("Rp. 20.000", 48, 104);
  doc.text("Asuransi", 35, 108);
  doc.text(":", 47, 108);
  doc.text("Rp. 20.000", 48, 108);

  // PRODUCT
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(52, 87, 26, 8, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(10);
  doc.text("JAGOPACK", 75, 92.5, "right");
  doc.text("JAGOPACK", 75.1, 92.5, "right");

  // PIECES
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(24);
  doc.text("35/69", 100, 93, "right");
  doc.text("35/69", 100.1, 93, "right");

  // GW
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("GW", 61, 101);
  doc.text(":", 67, 101);
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(12);
  doc.text("3 Kg / 12 Kg", 100, 101, "right");

  // VW
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("VW", 61, 109);
  doc.text(":", 67, 109);
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(7);
  doc.text("127x278x347 Cm", 88, 109, "right");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("/10 Kg", 100, 109, "right");

  // SUGGEST DOWNLOAD TOP
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(4.5);
  doc.text(
    "Download Aplikasi Lion Parcel melalui Appstore atau Playstore dan lacak paketmu sekarang!",
    5,
    112
  );

  // LINK LP TOP
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(4.5);
  doc.text("S&K : lionparcel.com/sk", 100, 112, "right");

  // TEXT CUT
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(4.5);
  doc.text("Lembar Pengirim", 10, 116);

  // LABEL CONSIGNE
  doc.setLineWidth(0.3);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(5, 117, 95, 28, 1, 1);

  // SHIPER LABEL BOTTOM
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(5);
  doc.text("Pengirim", 6, 130);
  doc.text(":", 16, 130);
  doc.setFont("helvetica", "bold");
  doc.text(
    doc.splitTextToSize(
      "PT Lion Parcel Kedoya Jakarta Jakarta Jakrta jakarta jshakshak ",
      40
    ),
    17,
    130
  );

  // CONSIGNE LABEL BOTTOM
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(5);
  doc.text("Penerima", 6, 134);
  doc.text(":", 16, 134);
  doc.setFont("helvetica", "bold");
  doc.text(
    doc.splitTextToSize(
      "PT Lion Parcel Kedoya Jakarta Jakarta Jakrta Jakrtakjkk",
      40
    ),
    17,
    134
  );

  // DESTINATION LABEL BOTTOM
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(5);
  doc.text("Kota Tujuan", 6, 138);
  doc.text(":", 16, 138);
  doc.setFont("helvetica", "bold");
  doc.text("Cipondoh, Tangerang", 17, 138);

  // ESTIMASI BOTTOM
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(5);
  doc.text("Estimasi", 6, 141);
  doc.text(":", 16, 141);
  doc.setFont("helvetica", "bold");
  doc.text("22 DES 2022", 17, 141);

  // SUGGEST DOWNLOAD TOP
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(3.5);
  doc.text(
    "Download Aplikasi Lion Parcel melalui Appstore atau Playstore dan lacak paketmu sekarang!",
    6,
    144
  );

  // LINK LP BOTTOM
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(3.5);
  doc.text("S&K : lionparcel.com/sk", 82, 144, "right");

  // VERTICAL LINE BOTTOM 1
  doc.setLineWidth(0.3);
  doc.line(83, 145, 83, 117);

  // VERTICAL LINE BOTTOM 2
  doc.setLineWidth(0.3);
  doc.line(57, 141, 57, 117);

  // PRODUCT TYPE BOTTOM
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(58, 118, 16, 4, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(6);
  doc.text("JAGOPACK", 60, 120.5);

  // COD BOTTOM
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(75, 118, 7, 4, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(6);
  doc.text("COD", 76, 120.5);

  // PAD BOTTOM
  doc.setLineWidth(0.3);
  doc.setFillColor("#333333");
  doc.setDrawColor("#333333");
  doc.roundedRect(75, 123, 7, 4, 0.5, 0.5, "FD");
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#FFFFFF");
  doc.setFontSize(6);
  doc.text("PAD", 76.5, 125.5);

  // DATE BOTTOM
  doc.setFont("helvetica", "bold");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("22 DES 2022", 58, 125.5);

  // PRICE BOTTOM
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(5);
  doc.text("Total Berat", 58, 130);
  doc.text(":", 69, 130);
  doc.setFont("helvetica", "bold");
  doc.text("20 Kg", 70, 130);

  doc.setFont("helvetica", "normal");
  doc.text("Biaya Kirim", 58, 132.5);
  doc.text(":", 69, 132.5);
  doc.setFont("helvetica", "bold");
  doc.text("Rp. 279.989", 70, 132.5);

  doc.setFont("helvetica", "normal");
  doc.text("Asuransi", 58, 134.5);
  doc.text(":", 69, 134.5);
  doc.setFont("helvetica", "bold");
  doc.text("Rp. 279.989", 70, 134.5);

  doc.setFont("helvetica", "normal");
  doc.text("Pajak/BM", 58, 136.5);
  doc.text(":", 69, 136.5);
  doc.setFont("helvetica", "bold");
  doc.text("Rp. 279.989", 70, 136.5);

  doc.setFont("helvetica", "normal");
  doc.text("Lain-Lain", 58, 138.5);
  doc.text(":", 69, 138.5);
  doc.setFont("helvetica", "bold");
  doc.text("Rp. 279.989", 70, 138.5);

  // TOTAL BAYAR BOTTOM
  doc.setFont("helvetica", "normal");
  doc.setTextColor("#333333");
  doc.setFontSize(6);
  doc.text("Total Biaya", 86, 138);
  doc.setFont("helvetica", "bold");
  doc.text("Rp 178.657", 86, 142);

  // LINE HORIZONTAL BOTTOM 1
  doc.setLineWidth(0.3);
  doc.line(5, 128, 57, 128);

  // LINE HORIZONTAL BOTTOM 2
  doc.setLineWidth(0.3);
  doc.line(83, 134, 100, 134);

  // LINE BOTTOM
  doc.setLineDash([1]);
  doc.line(0, 114, 103, 114);

  window.open(doc.output("bloburl"), "_blank");
};

export default generatePDF;
