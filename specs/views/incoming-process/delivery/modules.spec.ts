/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import Print from "@/app/ui/views/incoming-process/delivery/del-dex/modules/print.vue";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { jsPDF } from "jspdf";
import { mockJsPDF } from "../../../mocks/general";
import generateManifest, {
  dummy
} from "@/app/ui/views/incoming-process/delivery/del-dex/modules/manifest-pdf";

AccountController.accountData = new AccountEntities();

const jsPdf: any = new jsPDF();

describe("Test Print Delivery Del-Dex", () => {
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

  it("should define static data", () => {
    let mockData = new AccountEntities({
      account_type: "internal"
    });
    AccountController.accountData = mockData;
    wrapper = mount(Print);
    expect(wrapper.vm.dataProfile).toMatchObject(mockData);
    expect(wrapper.vm.roleAccount).toBe("internal");

    mockData = new AccountEntities({
      account_type: "partner",
      account_type_detail: new AccountTypeDetail({
        type: "pos"
      })
    });
    AccountController.accountData = mockData;
    wrapper = mount(Print);
    expect(wrapper.vm.dataProfile).toMatchObject(mockData);
    expect(wrapper.vm.roleAccount).toBe("pos");
    expect(
      wrapper.vm.formatDate(new Date("2023-06-28 06:25:00").toUTCString())
    ).toBe("28 June 2023, 06:25");
  });

  it("should be print manifest", async () => {
    const element = document.createElement("img");
    element.setAttribute("id", "logo");
    element.setAttribute("src", "mock-src-logo");

    if (document.body) {
      document.body.appendChild(element);
    }
    wrapper = mount(Print, {
      attachTo: element
    });

    await wrapper.vm.printManifest();

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("l", "mm", "a4", true);

    // Assertions for doc.autoTable
    // handle data
    let tempNo = 0;
    const data = dummy.bags.map((item: any) => {
      if (item.no === tempNo) {
        item = { ...item, no: "" };
      } else {
        tempNo = item.no;
      }
      return {
        ...item,
        grossWeight: `${item.grossWeight} Kg`,
        volumeWeight: `${item.volumeWeight} Kg`
      };
    });
    const columns = [
      { header: "No.", dataKey: "no" },
      { header: "No. Bag", dataKey: "noBag" },
      { header: "No. STT", dataKey: "sttNo" },
      { header: "No. STT Pieces", dataKey: "sttPiecesNo" },
      { header: "Produk", dataKey: "product" },
      { header: "Komoditas", dataKey: "commodity" },
      { header: "Koli", dataKey: "koli" },
      { header: "Gross\nWeight", dataKey: "grossWeight" },
      { header: "Volume\nWeight", dataKey: "volumeWeight" },
      { header: "Status", dataKey: "status" },
      { header: "Catatan", dataKey: "catatan" }
    ];
    expect(mockJsPDF.autoTable).toHaveBeenCalledWith(
      expect.objectContaining({
        body: data,
        columns,
        theme: "plain",
        startY: 73,
        margin: {
          top: 7,
          left: 10,
          right: 10,
          bottom: 7
        },
        headStyles: {
          font: "helvetica",
          fontStyle: "bold",
          fillColor: "#f5f6f7",
          textColor: "#1a1421",
          fontSize: 6,
          halign: "left",
          cellPadding: {
            top: 4,
            right: 2,
            bottom: 4,
            left: 2
          }
        },
        bodyStyles: {
          font: "helvetica",
          fontStyle: "normal",
          fillColor: "#fff",
          textColor: "#1a1421",
          fontSize: 7,
          halign: "left",
          valign: "middle",
          lineColor: "#ffffff",
          lineWidth: {
            top: 0,
            right: 0,
            bottom: 0.2,
            left: 0
          },
          cellPadding: {
            top: 4,
            right: 2,
            bottom: 4,
            left: 2
          },
          cellWidth: "auto"
        },
        columnStyles: {
          5: { cellWidth: 25 },
          10: { cellWidth: 25 }
        }
      })
    );

    /* START */
    // mock draw cell auto table
    for (const [index, cell] of [
      ...columns,
      ...columns,
      ...columns
    ].entries()) {
      const mockCell = {
        column: {
          dataKey: cell.dataKey
        },
        pageNumber: 1,
        cursor: {
          y: index * 10
        },
        row: {
          height: 10,
          index,
          section: "body",
          cells: Array(columns.length).fill({
            text: ["1/mock-text"],
            raw: cell.header
          })
        },
        cell: {
          contentHeight: 10
        }
      };
      await generateManifest(data, "logo");

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell, didDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
      didDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "STI-DEST Manifest"
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
