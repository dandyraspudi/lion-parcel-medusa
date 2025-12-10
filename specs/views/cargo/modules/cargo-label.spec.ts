import { CargoController } from "@/app/ui/controllers/CargoController";
import Print from "@/app/ui/views/cargo/modules/print.vue";
import { CargoData, CargoDetailStt } from "@/domain/entities/Cargo";
import { VueWrapper, mount } from "@vue/test-utils";
import { mockJsPDF } from "../../../mocks/general";

describe("test print label cargo", () => {
  jest.mock("jsbarcode", () => jest.fn());
  jest.mock("qrcode", () => ({
    toDataURL: jest.fn().mockResolvedValue("mockurl"),
  }));
  let wrapper: VueWrapper<any>;

  const factory = () => mount(Print);

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should print label cargo", async () => {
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
    await wrapper.vm.printData("990-2322323", "label", "");
    CargoController.getDetailRetryCargo = jest.fn().mockResolvedValue(
      new CargoData({
        cargoNumber: "990-2322323",
        cargoType: "plane",
        totalPieces: 2,
        vehiclePoliceNumber: "JT-213112",
        totalActualCargoGrossWeight: "1,2",
        cargoProduct: "REGULAR",
        cargoActualPiece: 2,
        detailStt: [
          new CargoDetailStt({
            totalPieces: 2,
          }),
        ],
      })
    );
    wrapper = factory();
    await wrapper.vm.printData("990-2322323", "label", "retry");

    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Cargo Label.pdf",
    });
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
