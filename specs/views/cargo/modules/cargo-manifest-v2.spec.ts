import { CargoController } from "@/app/ui/controllers/CargoController";
import Print from "@/app/ui/views/cargo/modules/print.vue";
import { CargoData, CargoDetailStt } from "@/domain/entities/Cargo";
import { VueWrapper, mount } from "@vue/test-utils";
import { mockJsPDF } from "../../../mocks/general";
import jsPDF from "jspdf";
import {
  ColumnManifestData,
  HeaderManifestData,
  SectionManifestData,
} from "@/domain/entities/MainApp";
import { generateManifestCargoV2 } from "@/app/ui/views/cargo/modules/manifest-pdf-cargo-v2";
import { capitalize } from "lodash";
import { AccountEntities, AccountTypeDetail } from "@/domain/entities/Account";
import { AccountController } from "@/app/ui/controllers/AccountController";

describe("Test print cargo manifest V2", () => {
  let wrapper: VueWrapper<any>;
  CargoController.getDetailCargo = jest.fn().mockResolvedValue(
    new CargoData({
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
    })
  );
  mockJsPDF.internal.getNumberOfPages = jest.fn().mockReturnValue(2);

  const factory = () => mount(Print);

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });
  it("should print manifest v2", async () => {
    AccountController.accountData.account_type = "internal";
    const jsPdf: any = new jsPDF();
    const mockBarcode = document.createElement("img");
    mockBarcode.setAttribute("id", "barcode");
    mockBarcode.setAttribute("src", "mock-src-logo");

    const mockCompanyLogo = document.createElement("img");
    mockCompanyLogo.setAttribute("id", "company-logo");
    mockCompanyLogo.setAttribute("src", "mock-src-logo");

    if (document.body) {
      document.body.appendChild(mockBarcode);
      document.body.appendChild(mockCompanyLogo);
    }
    await wrapper.vm.printManifestV2(1);
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);

    const dataManifest = new CargoData({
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

    const mockData = new SectionManifestData({
      featureName: `Cargo Manifest [${dataManifest.cargoNumber}]`,
      headerDetailData: new HeaderManifestData({
        originCity: `${dataManifest.originCityCode} - ${dataManifest.originCityName}`,
        destinationCity: `${dataManifest.destinationCityCode} - ${dataManifest.destinationCityName}`,
        cargoType: capitalize(dataManifest.cargoType),
        totalStt: dataManifest.totalStt,
        partnerName: dataManifest.partnerName,
        departureDate: dataManifest.departureDate,
        arrivalDate: dataManifest.arrivalDate,
        cargoCommodity: dataManifest.cargoCommodity,
        cargoProduct: dataManifest.cargoProduct,
        totalPiece: dataManifest.totalPieces,
        totalGrossWeight: dataManifest.totalGrossWeight,
        totalVolumeWeight: dataManifest.totalVolumeWeight,
        updatedAt: dataManifest.updatedAt,
        updatedBy: dataManifest.updatedBy,
        accountData: new AccountEntities({
          account_type_detail: new AccountTypeDetail({
            type: "pos",
          }),
        }),
      }),
      headerSection: [
        "originCity",
        "destinationCity",
        "cargoType",
        "partnerName",
        "departureDate",
        "arrivalDate",
        "cargoCommodity",
        "cargoProduct",
        "totalStt",
        "totalPiece",
        "totalGrossWeight",
        "totalVolumeWeight",
      ],
      data: dataManifest.detailStt.map(
        (stt: any) =>
          new ColumnManifestData({
            bagNo: stt.baggingVendorNumber || stt.baggingNumber || "-",
            sttNo: stt.sttNumber,
            totalGrossWeight: stt.grossWeigth,
            destinationCity: stt.destination,
          })
      ),
      totalColumnHeader: 2,
      signature: true,
    });

    const columns = [
      {
        header: "No. Bag",
        dataKey: "bagNo",
      },
      {
        header: "No. STT",
        dataKey: "sttNo",
      },
      {
        header: "Berat Kotor",
        dataKey: "totalGrossWeight",
      },
      {
        header: "Dest",
        dataKey: "destinationCity",
      },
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
          index: index * mockData.data.length - 2,
          section: index % 2 === 0 ? "head" : "body",
          cells: {
            destinationCity: {
              section: "body",
              raw: "CGK",
              text: ["CGK"],
            },
            totalGrossWeight: {
              section: "body",
              raw: "CGK",
              text: ["", "1"],
            },
          },
        },
        cell: {
          contentHeight: 10,
        },
        table: {
          settings: {
            margin: {
              top: 1,
              left: 1,
            },
          },
          body: [
            {
              cells: {
                totalGrossWeight: {
                  section: "body",
                  raw: "CGK",
                  text: ["", "1"],
                },
              },
              raw: {
                totalGrossWeight: "1",
              },
            },
          ],
        },
      };

      await generateManifestCargoV2(mockData, mockBarcode.src, mockBarcode.src);

      // Mendapatkan parameter callback willDrawCell yang dipanggil
      const {
        willDrawCell,
        didParseCell,
        didDrawPage,
      } = jsPdf.autoTable.mock.calls[0][0];
      willDrawCell(mockCell); // Memanggil callback dengan data yang dipilih
      didParseCell(mockCell);
      didDrawPage(mockCell);
    }
    /* END */

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Cargo Manifest [990-2322323]",
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
