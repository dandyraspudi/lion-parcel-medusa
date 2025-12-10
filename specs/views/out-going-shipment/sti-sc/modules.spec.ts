import { jsPDF } from "jspdf";
import generateManifest, {
  mappingDataPdf
} from "@/app/ui/views/out-going-shipment/sti-sc/component/modules/manifest-pdf-v2";
import { mockJsPDF } from "../../../mocks/general";
import {
  StiScManifestData,
  StiScSTTManifestDetail,
  StiScSTTPieceManifestDetail
} from "@/domain/entities/StiSc";

const jsPdf: any = new jsPDF();

// Arrange
const dataHead = new StiScManifestData(
  1,
  "mock-partner-name",
  "mock-city-name",
  "mock-city-code",
  1,
  1,
  1,
  1,
  new Date().toUTCString(),
  Array(30).fill(
    new StiScSTTManifestDetail(
      1,
      "mock-stt",
      "mock-sttNoElexys",
      "mock-product-type",
      1,
      "mock-destination",
      "mock-sttCommodityCode",
      1,
      1,
      1,
      1,
      "mock-sttLastStatusId",
      [new StiScSTTPieceManifestDetail(1, 1, 1, 1, "mock-lastStatusId")],
      "mock-origin",
      "mock-sttOriginCityName",
      "mock-sttDestinationCityName"
    )
  )
);
const data = Array(30)
  .fill("")
  .map((_, index) => ({
    catatan: "",
    destination: "mock-destination",
    grossWeight: 1,
    no: index + 1,
    origin: "mock-origin",
    productType: "mock-product-type",
    sttNumber: "mock-stt",
    chargeableWeight: 1,
    totalPieces: 1,
    volumeWeight: 1
  }));
const logo = "logo.png";

const columns = [
  { header: "No.", dataKey: "no" },
  { header: "No. STT", dataKey: "sttNumber" },
  { header: "Produk", dataKey: "productType" },
  { header: "Total\nKoli", dataKey: "totalPieces" },
  { header: "Berat\nKotor", dataKey: "grossWeight" },
  { header: "Berat\nDimensi", dataKey: "volumeWeight" },
  { header: "Origin", dataKey: "origin" },
  { header: "Dest.", dataKey: "destination" },
  { header: "Catatan", dataKey: "catatan" }
];

describe("generateManifest", () => {
  it("should call mappingDataPdf", () => {
    expect(mappingDataPdf(dataHead)).toEqual(data);
  });

  it("should call doc.autoTable with the correct data", () => {
    // Act
    generateManifest(dataHead, data, logo);
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);

    // Assert
    expect(mockJsPDF.autoTable).toHaveBeenCalledWith(
      expect.objectContaining({
        body: data,
        columns,
        theme: "plain",
        startY:
          mockJsPDF.internal.getCurrentPageInfo().pageNumber === 1 ? 55 : 0,
        margin: { top: 7, left: 7, right: 7, bottom: 7 },
        headStyles: {
          font: "helvetica",
          fontStyle: "bold",
          fillColor: "#f5f6f7",
          textColor: "#1a1421",
          fontSize: 6,
          halign: "left",
          cellPadding: { top: 5, right: 2, bottom: 2, left: 2 }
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
          cellWidth: "auto"
        },
        columnStyles: {
          8: { cellWidth: 60 }
        }
      })
    );
  });

  it("should call doc.autoTable with the correct willDrawCell function", () => {
    // Act
    generateManifest(dataHead, data, logo);
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);

    /* START */
    // mock draw cell auto table
    for (const [index, cell] of [
      ...columns,
      ...columns,
      ...columns,
      ...columns
    ].entries()) {
      const mockCell = {
        column: {
          dataKey: cell.dataKey,
          index
        },
        pageNumber: 1,
        cursor: {
          y: index * 10
        },
        row: {
          height: 10,
          index,
          section:
            cell.dataKey.match(/productType|origin|destination/gi) && index > 17
              ? "body"
              : "head",
          cells: Array(columns.length).fill({
            text: ["1/mock-text"],
            raw: cell.header,
            styles: {
              cellPadding: {
                top: 4
              }
            }
          })
        },
        cell: {
          contentHeight: 10,
          styles: {
            halign: "center"
          }
        }
      };
      generateManifest(dataHead, data, logo);

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell, didParseCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
      didParseCell(mockCell); // Memanggil callback dengan data yang dipilih
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Manifest STI-SC"
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
