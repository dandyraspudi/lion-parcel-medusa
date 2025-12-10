import jsPDF from "jspdf";
import { mount } from "@vue/test-utils";
import { HandoverDetail, HandoverSttResult } from "@/domain/entities/Handover";
import { convertDecimalWithComma } from "@/app/infrastructures/misc/Utils";
import { HandoverController } from "@/app/ui/controllers/HandoverController";
import PrintModules from "@/app/ui/views/incoming-process/handover/modules/print.vue";
import generateHandoverManifest from "@/app/ui/views/incoming-process/handover/modules/manifest-handover";

import { mockJsPDF } from "../../../mocks/general";

describe("test handover modules", () => {
  HandoverController.getDetailHandover = jest.fn().mockResolvedValue(true);
  HandoverController.detailHandover = new HandoverDetail({
    stt: [
      new HandoverSttResult(
        "sttId",
        "88LP213132",
        "regpack",
        "1",
        "cgk",
        "cgk",
        "mock",
        "001",
        "GEN",
        1,
        1,
        1,
        1,
        [],
        "cgk",
        "cgk"
      ),
    ],
  });
  const wrapper = mount(PrintModules);
  it("should print", async () => {
    await wrapper.vm.print("pos", 1);
    expect(HandoverController.getDetailHandover).toHaveBeenCalled();
  });

  it("should print summary", async () => {
    await wrapper.vm.printSummary("pos", 1);
    expect(HandoverController.getDetailHandover).toHaveBeenCalled();
  });

  it("should generate manifest handover", async () => {
    const newJsPDF: any = new jsPDF();
    const data = HandoverController.detailHandover.stt.map(
      (item: HandoverSttResult, index: number) => ({
        no: index + 1,
        sttNo: item.sttNo,
        product: item.sttProductType,
        commodity: item.sttCommodityName,
        koli: item.sttTotalPiece,
        grossWeight: convertDecimalWithComma(item.sttGrossWeight, 2),
        volumeWeight: convertDecimalWithComma(item.sttVolumeWeight, 2),
        origin: item.sttOriginCityId,
        destination: item.sttDestinationCityId,
        notes: "",
      })
    );

    const mockLogo = document.createElement("img");
    mockLogo.setAttribute("id", "logo");
    mockLogo.setAttribute("src", "mock-src-logo");

    if (document.body) {
      document.body.appendChild(mockLogo);
    }

    const columns = [
      { header: "No.", dataKey: "no" },
      {
        header: `No. STT`,
        dataKey: "sttNo",
      },
      { header: "Produk", dataKey: "product" },
      { header: "Komoditas", dataKey: "commodity" },
      { header: "Total\nKoli", dataKey: "koli" },
      { header: "Berat\nKotor", dataKey: "grossWeight" },
      { header: "Berat\nDimensi", dataKey: "volumeWeight" },
      { header: "Origin", dataKey: "origin" },
      { header: "Dest.", dataKey: "destination" },
      { header: "Catatan", dataKey: "notes" },
    ];

    /* START */
    // mock draw cell auto table
    for (const [index, cell] of [...columns, ...columns].entries()) {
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
          index: index * data.length - 2,
          section: index <= 10 ? "head" : "body",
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

      await generateHandoverManifest(
        HandoverController.detailHandover,
        data,
        mockLogo.src
      );

      // get parameter callback willDrawCell that have been called
      const { willDrawCell, didDrawCell } = newJsPDF.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // call callback with selected data
      didDrawCell(mockCell);
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Handover Manifest",
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
