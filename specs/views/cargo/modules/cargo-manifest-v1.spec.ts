import { CargoController } from "@/app/ui/controllers/CargoController";
import Print from "@/app/ui/views/cargo/modules/print.vue";
import { CargoData, CargoDetailStt } from "@/domain/entities/Cargo";
import { VueWrapper, mount } from "@vue/test-utils";
import { mockJsPDF } from "../../../mocks/general";
import jsPDF from "jspdf";
import generateManifestCargoV1 from "@/app/ui/views/cargo/modules/manifest-pdf";

describe("Test print cargo manifest V1", () => {
  mockJsPDF.internal.getNumberOfPages = jest.fn().mockReturnValue(2);

  it("should print manifest v1", async () => {
    const jsPdf: any = new jsPDF();
    const mockCargoData = new CargoData({
      cargoNumber: "990-2322323",
      cargoType: "plane",
      totalPieces: 2,
      vehiclePoliceNumber: "JT-213112",
      totalActualCargoGrossWeight: "1,2",
      detailStt: [
        new CargoDetailStt({
          totalPieces: 2,
        }),
      ],
    });

    const mockData = [
      new CargoDetailStt({
        totalPieces: 2,
      }),
    ];
    const mockBarcode = document.createElement("img");
    mockBarcode.setAttribute("id", "barcode");
    mockBarcode.setAttribute("src", "mock-src-logo");

    const columns = [
      { header: "No.", dataKey: "no" },
      { header: "No. Bag", dataKey: "bagNo" },
      {
        header: "No. STT",
        dataKey: "sttNo",
      },
      { header: "Total\nKoli", dataKey: "pieces" },
      { header: "Berat\nKotor", dataKey: "grossWeight" },
      { header: "Berat\nDimensi", dataKey: "volumeWeight" },
      { header: "Produk", dataKey: "productType" },
      { header: "Komoditas", dataKey: "commodity" },
      { header: "Origin", dataKey: "origin" },
      { header: "Dest.", dataKey: "destination" },
    ];

    /* START */
    // mock draw cell auto table
    for (const [index, cell] of [
      ...columns,
      ...columns,
      ...columns,
    ].entries()) {
      mockJsPDF.internal.getCurrentPageInfo = jest
        .fn()
        .mockReturnValue({ pageNumber: index });
      const mockCell = {
        column: {
          dataKey: cell.dataKey,
          index: index - 1,
        },
        pageNumber: index + 1,
        cursor: {
          y: index * 100,
        },
        section: index % 2 === 0 ? "head" : "body",
        row: {
          height: 210 * index,
          index: index * mockData.length - 2,
          section: index < 4 ? "head" : "body",
          cells: Array(columns.length).fill({
            text: ["1/mock-text"],
            raw: cell.header,
            styles: {
              cellPadding: {
                top: 4,
              },
            },
          }),
        },
        cell: {
          contentHeight: 10,
        },
      };

      await generateManifestCargoV1(
        mockCargoData,
        mockData,
        mockBarcode.src,
        mockBarcode.src,
        mockBarcode.src
      );

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell, didDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      console.log(willDrawCell, didDrawCell);
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
      didDrawCell(mockCell);
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Cargo Manifest",
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
