// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generatePDF from "@/app/ui/modules/receipt/thermal";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";

const mockData = new PrintDataEntitas({
  sttNo: "mock-stt-no",
  sttPieces: ["mock-piece-1", "mock-piece-2"]
});

describe("generatePDF", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    await generatePDF(
      "shipment",
      "mock-account-type",
      mockData,
      "mock-barcode",
      "mock-vendor-ref-code",
      "mock-barcode-value",
      "mock-vendor-ref-code-value",
      "mock-logo",
      "mock-shipment-id",
      true
    );

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a6", true);
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "resi-thermal - mock-stt-no.pdf"
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");

    // Run the function with the mock data
    // without new tab
    await generatePDF(
      "shipment",
      "mock-account-type",
      mockData,
      "mock-barcode",
      "mock-vendor-ref-code",
      "mock-barcode-value",
      "mock-vendor-ref-code-value",
      "mock-logo",
      "mock-shipment-id",
      false
    );
  });
});
