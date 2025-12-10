// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generatePDF from "@/app/ui/modules/receipt/document";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";

// Mock the necessary dependencies
jest.mock("@/app/ui/modules/receipt/layout", () => ({
  layoutSection: jest.fn()
}));

describe("generatePDF", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    await generatePDF(
      "mock-booking-type",
      "mock-account-type",
      new PrintDataEntitas({
        sttNo: "mock-1",
        sttPieces: ["mock-1", "mock-2", "mock-3", "mock-4", "mock-5"]
      }),
      "mock-barcode",
      "mock-vendor-ref-code",
      "mock-barcode-value",
      "mock-ref-vendor-value",
      "mock-logo",
      "mock-shipment-id"
    );
    await generatePDF(
      "mock-booking-type",
      "mock-account-type",
      new PrintDataEntitas({
        sttNo: "mock-1",
        sttPieces: ["mock-1", "mock-2", "mock-3", "mock-4", "mock-5"]
      }),
      "mock-barcode",
      "mock-vendor-ref-code",
      "mock-barcode-value",
      "mock-ref-vendor-value",
      "mock-logo",
      "mock-shipment-id",
      false
    );

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "Resi-mock-1.pdf"
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
