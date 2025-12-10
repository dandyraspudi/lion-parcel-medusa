// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generatePDF from "@/app/ui/modules/receipt-v2/document";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";

// Create a mock data array for testing
const mockData = new PrintDataEntitas({
  sttNo: "mock-stt-no",
  sttPieces: [
    "mock-piece-1",
    "mock-piece-2",
    "mock-piece-3",
    "mock-piece-4",
    "mock-piece-5",
    "mock-piece-6"
  ]
});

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
      mockData,
      "mock-barcode",
      "mock-vendor-ref-code",
      "mock-barcode-value",
      "mock-vendor-ref-code-value",
      "mock-logo",
      "mock-shipment-1"
    );
    await generatePDF(
      "mock-booking-type",
      "mock-account-type",
      mockData,
      "mock-barcode",
      "mock-vendor-ref-code",
      "mock-barcode-value",
      "mock-vendor-ref-code-value",
      "mock-logo",
      "mock-shipment-1",
      false,
      "en"
    );

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: `Resi-mock-stt-no.pdf`
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
