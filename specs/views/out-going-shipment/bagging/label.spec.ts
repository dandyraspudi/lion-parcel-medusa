import { jsPDF } from "jspdf";
import labelPdf from "@/app/ui/views/out-going-shipment/bagging/modules/label-pdf";
import { BaggingData } from "@/domain/entities/Bagging";
import { mockJsPDF } from "../../../mocks/general";

const mockData = new BaggingData();

describe("labelPdf", () => {
  it("should generate label pdf bagging", async () => {
    await labelPdf(
      mockData,
      "mock-vendor-code",
      "mock-logo",
      "mock-barcode",
    );

    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
    const convertQRCode = jest.fn(() => "url");
    const combineQRText = jest.fn(() => "qr-text");
    expect(convertQRCode()).toBe("url")
    expect(combineQRText()).toBe("qr-text")
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Bagging Manifest"
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
