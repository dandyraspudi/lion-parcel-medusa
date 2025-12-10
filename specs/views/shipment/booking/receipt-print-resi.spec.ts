import printReceiptResi from "@/app/ui/views/shipment/print-receipt/modules/receipt";
import { VueWrapper, mount } from "@vue/test-utils";
import { ListSttData } from "@/domain/entities/ListStt";
import jsPDF from "jspdf";
import { mockJsPDF } from "../../../mocks/general";
import PrintReceipt from "@/app/ui/views/shipment/print-receipt/index.vue";
import { ListSttController } from "@/app/ui/controllers/ListSttController";

const jsPdf: any = new jsPDF();
describe("test generate receipt", () => {
  ListSttController.sttList.data = [
    new ListSttData({ sttNo: "11LP1111" }),
    new ListSttData({ sttNo: "88LP1111" }),
    new ListSttData({
      sttNo: "10LP1111",
      sttIsInsurance: true,
      sttInsuranceName: 'Basic',
      sttIsCod: true,
      sttIsPromo: true,
    }),
  ];
  const factory = () => mount(PrintReceipt);
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should generate print receipt", async () => {
    jest.useFakeTimers();
    wrapper = factory();
    await wrapper.vm.printDoc();
    jest.runOnlyPendingTimers();
    await wrapper.vm.$nextTick();
    const columns = [
      { header: "No", dataKey: "no" },
      { header: "No. STT", dataKey: "sttNo" },
      { header: "Total Koli", dataKey: "sttTotalPiece" },
      { header: "Total Berat", dataKey: "sttChargeableWeight" },
      { header: "Alamat Tujuan", dataKey: "sttRecipientAddress" },
      { header: "Pengirim", dataKey: "sttSenderName" },
      { header: "Penerima", dataKey: "sttRecipientName" },
      { header: "Asuransi", dataKey: "sttInsuranceName" },
      { header: "COD", dataKey: "sttIsCod" },
      { header: "Biaya COD", dataKey: "sttCodAmount" },
      { header: "Publish Rate", dataKey: "sttPublishRate" },
      { header: "Shipping Surcharge", dataKey: "sttShippingSurchageRate" },
      { header: "Forward Rate", dataKey: "sttForwardRate" },
      { header: "Lainnya", dataKey: "sttAmountOthers" },
      {
        header: "Total Tarif Sebelum Diskon",
        dataKey: "sttTotalAmount",
      },
      {
        header: "Total Tarif Setelah Diskon",
        dataKey: "sttTotalAmountAfterDiscount",
      },
    ];

    /* START */
    // mock draw cell auto table
    let listData = wrapper.vm.listDataPrintPDF[0];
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
          index: index - 1,
          section: index === 0 ? "head" : "body",
          cells: {
            no: {
              section: "body",
              raw: 1,
              text: ["1"],
            },
            sttNo: {
              section: "body",
              raw: "77LP1688486964894",
              text: ["77LP1688486964894"],
            },
            sttDestination: {
              section: "body",
              raw: "KEDOYA SELATAN, KEBON JERUK, JAKARTA BAR...",
              text: ["KEDOYA SELATAN, KEBON", "JERUK, JAKARTA BAR..."],
            },
            sttSenderName: {
              section: "body",
              raw: "PT. Lion Express",
              text: ["PT. Lion Express"],
            },
            sttRecipientName: {
              section: "body",
              raw: "Head Office",
              text: ["Head Office"],
            },
            sttRecipientPhone: {
              section: "body",
              raw: "02180820073",
              text: ["02180820073"],
            },
            sttTotalPiece: {
              section: "body",
              raw: 1,
              text: ["1"],
            },
            sttChargeableWeight: {
              section: "body",
              raw: "2 Kg",
              text: ["2 Kg"],
            },
            sttTotalAmount: {
              section: "body",
              raw: "Rp. 25,000",
              text: ["Rp. 25,000"],
            },
            sttAmountOthers: {
              section: "body",
              raw: "Rp. 25,000",
              text: ["Rp. 25,000"],
            },
          },
          raw: listData,
        },
        cell: {
          contentHeight: 10,
        },
      };
      await printReceiptResi({
        name: "mock",
        total: "12.000 IDR",
        isDiscount: true,
        totalAfterDiscount: "10.000 IDR",
        createdAt: "mock",
        createdBy: "mock",
        data: wrapper.vm.listDataPrintPDF,
        logo: "mock",
      });

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih

      if (cell.dataKey === "sttTotalAmount") {
        listData = wrapper.vm.listDataPrintPDF[2];
      }
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Data Receipt",
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
