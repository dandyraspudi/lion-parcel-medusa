/* eslint-disable @typescript-eslint/camelcase */
import { VueWrapper, mount } from "@vue/test-utils";
import Print from "@/app/ui/views/out-going-shipment/sti/component/modules/generate.vue";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { STIController } from "@/app/ui/controllers/STIController";
import { StiManifestData, StiManifestStt } from "@/domain/entities/STI";
import jsPDF from "jspdf";
import { mockJsPDF } from "../../../../mocks/general";
import { convertDecimalWithComma } from "@/app/infrastructures/misc/Utils";
import manifestPdfV2 from "@/app/ui/views/out-going-shipment/sti/component/modules/manifest-pdf-v2";
import { closeLoading } from "../../../../mocks/controllers/main-app-controller";

Object.assign(process.env, {
  VUE_APP_MIGRATE_FROM_ELEXYS: "false"
});

const jsPdf: any = new jsPDF();

describe("Test Print STI", () => {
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
  });

  it("should be print manifest", async () => {
    const element = document.createElement("img");
    element.setAttribute("id", "logo");
    element.setAttribute("src", "mock-src-logo");

    if (document.body) {
      document.body.appendChild(element);
    }

    STIController.getStiManifestDetail = jest
      .fn()
      .mockResolvedValue(() => true);
    STIController.stiManifestData = new StiManifestData({
      stt: Array(20).fill(
        new StiManifestStt({
          sttNo: "mock-stt-no",
          sttProductType: "mock-stt-product-type",
          sttTotalPiece: 1,
          stiGrossWeight: 1,
          stiVolumeWeight: 1,
          stiOriginCity: "mock-sti-origin-city",
          stiDestCity: "mock-sti-dest-city",
          stiDestRegion: "mock-sti-dest-region"
        })
      )
    });

    wrapper = mount(Print, {
      attachTo: element
    });

    await wrapper.vm.print();

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);

    // Assertions for doc.autoTable
    // handle data
    const dataHead = STIController.stiManifestData;
    const data: Array<any> = [];
    dataHead.stt.forEach((item, index) => {
      data.push({
        no: index + 1,
        sttNumber: "",
        productType: "",
        piecesNumber: "",
        grossWeight: "",
        volumeWeight: "",
        originCity: "",
        destCity: "",
        region: "",
        catatan: ""
      });

      const sttNumber = data[index].sttNumber ? "\n\n" : "";
      const productType = data[index].productType ? "\n\n" : "";
      const piecesNumber = data[index].piecesNumber ? "\n\n" : "";
      const grossWeight = data[index].grossWeight ? "\n\n" : "";
      const volumeWeight = data[index].volumeWeight ? "\n\n" : "";
      const originCity = data[index].originCity ? "\n\n" : "";
      const destCity = data[index].destCity ? "\n\n" : "";
      const region = data[index].region ? "\n\n" : "";

      data[index] = {
        ...data[index],
        sttNumber: `${data[index].sttNumber}${sttNumber}${item.sttNo}`,
        productType: `${data[index].productType}${productType}${item.sttProductType}`,
        piecesNumber: `${data[index].piecesNumber}${piecesNumber}${item.sttTotalPiece}`,
        grossWeight: `${data[index].grossWeight}${grossWeight}${item.stiGrossWeight} Kg`,
        volumeWeight: `${
          data[index].volumeWeight
        }${volumeWeight}${convertDecimalWithComma(item.stiVolumeWeight, 2)} Kg`,
        originCity: `${data[index].originCity}${originCity}${item.stiOriginCity}`,
        destCity: `${data[index].destCity}${destCity}${item.stiDestCity}`,
        region: `${data[index].region}${region}${item.stiDestRegion}`,
        catatan: ""
      };
    });

    const columns = [
      { header: "No.", dataKey: "no" },
      {
        header: `No. STT`,
        dataKey: "sttNumber"
      },
      { header: "Produk", dataKey: "productType" },
      { header: "Total\nKoli", dataKey: "piecesNumber" },
      { header: "Berat\nKotor", dataKey: "grossWeight" },
      { header: "Berat\nDimensi", dataKey: "volumeWeight" },
      { header: "Origin", dataKey: "originCity" },
      { header: "Dest.", dataKey: "destCity" },
      { header: "Wilayah", dataKey: "region" },
      { header: "Catatan", dataKey: "catatan" }
    ];

    /* START */
    // mock draw cell auto table
    for (const [index, cell] of [
      ...columns,
      ...columns,
      ...columns
    ].entries()) {
      const mockCell = {
        section: "body",
        column: {
          dataKey: cell.dataKey
        },
        pageNumber: 1,
        cursor: {
          y: index * 20
        },
        row: {
          height: 10,
          index,
          section:
            cell.dataKey === "productType" && index > 17 ? "head" : "body",
          cells: Array(columns.length).fill({
            text: [
              cell.dataKey === "productType" && index > 17 ? "" : "mock-text-1",
              "mock-text-2"
            ],
            raw: cell.header,
            styles: {
              cellPadding: { top: 4, right: 2, bottom: 4, left: 2 }
            }
          })
        },
        cell: {
          contentHeight: 10
        }
      };
      await manifestPdfV2(dataHead, data, "mock-logo");

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const { willDrawCell, didDrawCell } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
      didDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "STI Manifest"
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");

    // Print Summary
    await wrapper.vm.printSummary(1);
    expect(closeLoading).toHaveBeenCalled();
  });
});
