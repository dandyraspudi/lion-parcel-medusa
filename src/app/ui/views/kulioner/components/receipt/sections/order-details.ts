import { KulionerReceiptSectionProps } from "../types";
import { colors, margin } from "../constants";
import { formatDateWithoutTime } from "@/app/infrastructures/misc/Utils";

export const renderOrderDetails = ({
  doc,
  x,
  y,
  pageWidth,
  data,
  importLogo
}: KulionerReceiptSectionProps): number => {
  y += 2;

  const boxHeight = 12;
  const boxRadius = 1.5;
  const boxWidth = pageWidth - margin.right - 5;
  const widthColumn = boxWidth / 3;

  const boxX = x;
  const boxY = y;

  // 🔷 Kotak kolom 3 bagian
  doc.setDrawColor(colors.border);
  doc.setFillColor("#fff");
  doc.roundedRect(x, y, pageWidth - margin.right - 5, 8, 1.5, 1.5, "S");


  // 🔷 Garis vertikal antar kolom
  doc.setDrawColor("#ddd");
  doc.setLineWidth(0.2);
  doc.line(boxX + widthColumn, boxY, boxX + widthColumn, boxY + boxHeight);
  doc.line(
    boxX + widthColumn * 2,
    boxY,
    boxX + widthColumn * 2,
    boxY + boxHeight
  );

  const renderColumn = (
    title: string,
    value: string,
    xOffset: number,
    isRed = false
  ): void => {
    doc.setFontSize(6);
    doc.setTextColor("#666");
    doc.setFont("helvetica", "normal");
    doc.text(title, xOffset + 2, boxY + 4);

    doc.setFontSize(6);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(isRed ? colors.accent : colors.primary);
    doc.text(value, xOffset + 2, boxY + 8);
  };

  renderColumn("Tanggal pesanan", formatDateWithoutTime(data?.createdAt), boxX);
  renderColumn("Order ID", data?.orderId || "-", boxX + widthColumn, true);
  renderColumn(
    "Nomor STT",
    data?.orderSttNo || "-",
    boxX + widthColumn * 2,
    true
  );

  // 🟥 Logo di pojok kanan atas (di luar kotak kolom)
  const logo = importLogo?.default;
  const imageWidth = 18;
  const logoProperties = doc.getImageProperties(logo);
  const logoAspectRatio = logoProperties.height / logoProperties.width;

  doc.addImage(
    logo,
    "PNG",
    pageWidth - imageWidth - margin.right,
    boxY - boxHeight - 1,
    imageWidth,
    imageWidth * logoAspectRatio,
    "logo",
    "FAST"
  );

  y = boxY + boxHeight + 4;

  // 🔷 Section Penerima
  const penerimaHeight = 16;
  doc.setDrawColor(colors.border);
  doc.setFillColor("#fff");
  doc.roundedRect(
    boxX,
    y,
    boxWidth,
    penerimaHeight,
    boxRadius,
    boxRadius,
    "FD"
  );

  doc.setFontSize(6);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(colors.primary);
  doc.text("Penerima", boxX + 2, y + 4);

  doc.setFontSize(6);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(colors.primary);
  doc.text(data?.recipientName || "-", boxX + 2, y + 8);

  doc.setFontSize(6);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(colors.primary);
  doc.text(data?.recipientPhoneNumber || "-", boxX + 2, y + 11);

  doc.setFontSize(6);
  doc.setTextColor("#999");
  doc.text(data?.recipientAddress || "-", boxX + 2, y + 14);


  return y + penerimaHeight + 2;
};
