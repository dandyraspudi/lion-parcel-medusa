import { AccountController } from "@/app/ui/controllers/AccountController";
import jsPDF from "jspdf";
import { mockJsPDF } from "../../../mocks/general";
import Print from "@/app/ui/views/incoming-process/sti-dest/modules/print.vue";
import generateManifest from "@/app/ui/views/incoming-process/sti-dest/modules/manifest-pdf";
import { VueWrapper, mount } from "@vue/test-utils";
import { convertDecimalWithComma } from "@/app/infrastructures/misc/Utils";
import {
  StiDestManifestData,
  StiDestSttResult,
} from "@/domain/entities/StiDest";

describe("Test Print STI DEST", () => {
  const jsPdf: any = new jsPDF();
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(Print);
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render on mounted", () => {
    expect(wrapper.vm).toBeTruthy();
  });

  it("should format date", () => {
    expect(wrapper.vm.formatDate(new Date("7-4-2023"))).toEqual(
      "04 July 2023, 00:00"
    );
  });

  it("should be print manifest", async () => {
    AccountController.accountData.account_type = "partner";
    const element = document.createElement("img");
    element.setAttribute("id", "logo");
    element.setAttribute("src", "mock-src-logo");

    if (document.body) {
      document.body.appendChild(element);
    }
    wrapper = mount(Print, {
      attachTo: element,
    });

    const mockData = new StiDestManifestData(
      1,
      "",
      "",
      "",
      "",
      "",
      "",
      0,
      0,
      0,
      0,
      "",
      [
        new StiDestSttResult({
          sttBagNo: "JOG-212312",
          sttNo: "88LP888",
          sttProductType: "mockk",
          sttTotalPiece: "1",
          sttGrossWeight: 1,
          sttVolumeWeight: 1,
          origin: "CGK",
          destination: "JOG",
        }),
      ]
    );
    await wrapper.vm.printManifest(mockData, element.src);

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
    const columns = [
      {
        header: "No.",
        dataKey: "no",
      },
      {
        header: "No. Bag",
        dataKey: "bagNumber",
      },
      {
        header: "No. STT",
        dataKey: "sttNumber",
      },
      {
        header: "Produk",
        dataKey: "productType",
      },
      {
        header: "Komoditas",
        dataKey: "commodity",
      },
      {
        header: "Total\nKoli",
        dataKey: "totalPieces",
      },
      {
        header: "Berat\nKotor",
        dataKey: "grossWeight",
      },
      {
        header: "Berat\nDimensi",
        dataKey: "volumeWeight",
      },
      {
        header: "Origin",
        dataKey: "origin",
      },
      {
        header: "Dest.",
        dataKey: "destination",
      },
      {
        header: "Catatan",
        dataKey: "notes",
      },
    ];
    // Assertions for doc.autoTable
    // handle data
    let tempNo = 1;
    const data = mockData.stt.map((e: any) => ({
      no: tempNo,
      bagNumber: e.sttBagVendorNo || e.sttBagNo,
      sttNumber: e.sttNo,
      productType: e.sttProductType,
      commodity: e.sttCommodityName,
      totalPieces: e.sttTotalPiece,
      grossWeight: `${convertDecimalWithComma(e.sttGrossWeight, 2)} Kg`,
      volumeWeight: `${convertDecimalWithComma(e.sttVolumeWeight, 2)} Kg`,
      origin: e.origin,
      destination: e.destination,
      notes: "",
    }));
    expect(mockJsPDF.autoTable).toHaveBeenCalledWith(
      expect.objectContaining({
        body: data,
        columns,
        theme: "plain",
        startY: 55,
        margin: { top: 7, left: 10, right: 10, bottom: 7 },
        headStyles: {
          font: "helvetica",
          fontStyle: "bold",
          fillColor: "#f5f6f7",
          textColor: "#1a1421",
          fontSize: 6,
          halign: "left",
          valign: "top",
          cellPadding: { top: 4, right: 2, bottom: 4, left: 2 },
        },
        bodyStyles: {
          font: "helvetica",
          fontStyle: "normal",
          fillColor: "#fff",
          textColor: "#1a1421",
          fontSize: 6,
          halign: "left",
          valign: "top",
          lineColor: "#e0e0e0",
          lineWidth: { top: 0.1, right: 0, bottom: 0.1, left: 0 },
          cellPadding: { top: 3, right: 2, bottom: 3, left: 2 },
          cellWidth: "auto",
        },
      })
    );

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
        },
        pageNumber: index + 1,
        cursor: {
          y: index * 100,
        },
        row: {
          height: 210 * index,
          index: index * mockData.stt.length - 2,
          section: index % 2 === 0 ? "head" : "body",
          cells: {
            no: {
              section: "body",
              raw: 1,
              text: ["1"],
            },
            bagNumber: {
              section: "body",
              raw: "-",
              text: ["-"],
            },
            sttNumber: {
              section: "body",
              raw: "88LP1688366299865",
              text: ["88LP1688366299865"],
            },
            productType: {
              section: "body",
              raw: "REGPACK",
              text: ["REGPACK"],
              styles: {
                cellPadding: 1,
              },
            },
            commodity: {
              section: "body",
              raw: "MAKANAN BEKU / FROZEN FOOD",
              text: ["MAKANAN BEKU / FROZEN", "FOOD"],
            },
            totalPieces: {
              section: "body",
              raw: 1,
              text: ["1"],
            },
            grossWeight: {
              section: "body",
              raw: "1 Kg",
              text: ["1 Kg"],
            },
            volumeWeight: {
              section: "body",
              raw: "0,17 Kg",
              text: ["0,17 Kg"],
            },
            origin: {
              section: "body",
              raw: "CGK",
              text: ["CGK"],
            },
            destination: {
              section: "body",
              raw: "CGK",
              text: ["CGK"],
            },
          },
        },
        cell: {
          contentHeight: 10,
        },
      };

      generateManifest(mockData, element.src);

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "STI-DEST Manifest",
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
