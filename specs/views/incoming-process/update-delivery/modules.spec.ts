import { PrintData, SttDelivery } from "@/domain/entities/UpdateDelivery";
import { AccountController } from "@/app/ui/controllers/AccountController";
import jsPDF from "jspdf";
import { mockJsPDF } from "../../../mocks/general";
import Print from "@/app/ui/views/incoming-process/update-delivery/modules/print.vue";
import generateManifest from "@/app/ui/views/incoming-process/update-delivery/modules/manifest-pdf";
import { VueWrapper, mount } from "@vue/test-utils";
import { UpdateDeliveryController } from "@/app/ui/controllers/UpdateDeliveryController";
import { formatPrice } from "@/app/infrastructures/misc/Utils";

describe("Test Print Update Delivery", () => {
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

  it("should be print manifest", async () => {
    AccountController.accountData.account_type = "partner";
    const element = document.createElement("img");
    element.setAttribute("id", "logo");
    element.setAttribute("src", "mock-src-logo");

    if (document.body) {
      document.body.appendChild(element);
    }
    UpdateDeliveryController.printDelivery = jest.fn().mockResolvedValue(false);
    wrapper = mount(Print, {
      attachTo: element,
    });

    await wrapper.vm.printUpdateDel(1);

    UpdateDeliveryController.printDelivery = jest.fn().mockResolvedValue(true);
    wrapper = mount(Print, {
      attachTo: element,
    });

    const mockData = [
      new SttDelivery({
        sttNo: "88LP8888",
        recipientName: "mock name",
        recipientAddress: "mock",
      }),
    ];
    UpdateDeliveryController.printDataDelivery = new PrintData({
      stt: mockData,
    });

    await wrapper.vm.printUpdateDel(1);

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
    const columns = [
      { header: "No.", dataKey: "no" },
      {
        header: "No. STT",
        dataKey: "sttNo",
      },
      { header: "Produk", dataKey: "productType" },
      { header: "Koli", dataKey: "totalPiece" },
      { header: "Penerima", dataKey: "recipientName" },
      { header: "Origin", dataKey: "origin" },
      { header: "Dest.", dataKey: "destination" },
      { header: "Biaya COD", dataKey: "sttCodAmount" },
      { header: "Nama &\nTTD Penerima", dataKey: "nameSignature" },
      { header: "Tanggal\nDiterima", dataKey: "receivedTime" },
      { header: "Catatan", dataKey: "information" },
    ];
    // Assertions for doc.autoTable
    // handle data
    let tempNo = 0;
    const data = mockData.map((stt: any) => {
      tempNo++;
      return {
        no: `${tempNo}`,
        sttNo: stt.sttNo,
        sttNoElexys: stt.sttNoElexys,
        productType: stt.productType,
        totalPiece: stt.totalPiece,
        recipientName: `${stt.recipientName}\n${stt.recipientAddress}\n${stt.recipientPhone}`,
        nameSignature: "",
        receivedTime: "",
        information: "",
        sttCodAmount: formatPrice(stt.codAmount),
        origin: stt.origin,
        destination: stt.destination,
      };
    });
    expect(mockJsPDF.autoTable).toHaveBeenCalledWith(
      expect.objectContaining({
        body: data,
        columns,
        theme: "plain",
        startY: 66,
        margin: { top: 7, left: 10, right: 10, bottom: 7 },
        headStyles: {
          font: "helvetica",
          fontStyle: "bold",
          fillColor: "#f5f6f7",
          textColor: "#1a1421",
          fontSize: 6,
          halign: "left",
          cellPadding: { top: 4, right: 2, bottom: 4, left: 2 },
        },
        bodyStyles: {
          font: "helvetica",
          fontStyle: "normal",
          textColor: "#1a1421",
          fontSize: 7,
          halign: "left",
          valign: "top",
          cellPadding: { top: 4, right: 2, bottom: 4, left: 2 },
          cellWidth: "auto",
        },
        columnStyles: {
          0: { cellWidth: 8 },
          1: { cellWidth: 28 },
          2: { cellWidth: 20 },
          3: { cellWidth: 9 },
          4: { cellWidth: 35 },
          5: { cellWidth: 13 },
          6: { cellWidth: 13 },
          7: { cellWidth: 16 },
          8: { cellWidth: 18 },
          9: { cellWidth: 15 },
          10: { cellWidth: 15 },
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
        section: index % 2 === 0 ? "head" : "body",
        column: {
          dataKey: cell.dataKey,
        },
        pageNumber: 1,
        cursor: {
          y: index * 10,
        },
        row: {
          height: 250 * index,
          index: index * data.length - 2,
          section: index % 2 === 0 ? "head" : "body",
          cells: Array(columns.length).fill({
            text: ["mock"],
            raw: (data[0] as any)[cell.dataKey] + "-raw",
          }),
        },
        cell: {
          contentHeight: 10,
        },
      };

      const dataPrint = new PrintData();
      await generateManifest(dataPrint, data, element.src);

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell, didDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
      didDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Delivery Manifest",
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
