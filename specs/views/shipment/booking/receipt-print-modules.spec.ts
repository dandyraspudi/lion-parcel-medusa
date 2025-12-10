import ModalSendEmail from "@/app/ui/views/shipment/print-receipt/component/modal-send-email.vue";
import { VueWrapper, mount } from "@vue/test-utils";
import { ListSttData } from "@/domain/entities/ListStt";
import jsPDF from "jspdf";
import InvoiceAttachment from "@/app/ui/views/shipment/print-receipt/modules/invoice-attachment";
import { mockJsPDF } from "../../../mocks/general";
import { formatPriceIDR } from "@/app/infrastructures/misc/Utils";

const jsPdf: any = new jsPDF();
describe("test invoice attachment", () => {
  const factory = () =>
    mount(ModalSendEmail, {
      props: {
        listData: [
          new ListSttData({ sttNo: "10LP1111" }),
          new ListSttData({ sttNo: "88LP1111", sttIsPromo: true }),
        ],
        isDiscount: true,
      },
    });
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  test("should generate invoice attachment", async () => {
    wrapper.vm.dataProfile.account_type = "partner";
    await wrapper.vm.generateFileAttachment();

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("l", "mm", "a4", true);

    // Assertions for doc.autoTable
    // handle data
    // let tempNo = 0;
    const logo = await import(
      `@/app/ui/assets/images/logo-${wrapper.vm.roleAccount}.png`
    );
    const data = {
      name:
        wrapper.vm.roleAccount === "internal"
          ? "Internal"
          : wrapper.vm.dataProfile.account_type_detail.company_name,
      isDiscount: wrapper.vm.isDiscount,
      total: formatPriceIDR(wrapper.vm.totalAmount),
      totalAfterDiscount: formatPriceIDR(wrapper.vm.totalAmountAfterDiscount),
      createdAt: wrapper.vm.createdAt,
      createdBy: wrapper.vm.dataProfile.name,
      dataList: wrapper.vm.listDataAttachment,
      logo: logo.default,
    };
    const columns = [
      { header: "No", dataKey: "no" },
      { header: "No. STT", dataKey: "sttNo" },
      { header: "Tujuan", dataKey: "sttDestination" },
      { header: "Pengirim", dataKey: "sttSenderName" },
      { header: "Penerima", dataKey: "sttRecipientName" },
      { header: "No. Telp. Penerima", dataKey: "sttRecipientPhone" },
      { header: "Total Koli", dataKey: "sttTotalPiece" },
      { header: "Total Berat", dataKey: "sttChargeableWeight" },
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
    let listData = wrapper.vm.listData[0];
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
          },
          raw: listData,
        },
        cell: {
          contentHeight: 10,
        },
      };
      await InvoiceAttachment(data);

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
      if (cell.dataKey === "sttTotalAmount") {
        listData = wrapper.vm.listData[1];
      }
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Data Receipt",
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("blob");
  });
});
