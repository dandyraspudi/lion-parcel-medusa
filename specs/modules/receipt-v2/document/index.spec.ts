// Import necessary dependencies and modules for testing
import { jsPDF } from "jspdf";
import generatePDF from "@/app/ui/modules/receipt-v2/bulk-resi-pdf";
import { PrintDataEntitas } from "@/domain/entities/Booking";
import { mockJsPDF } from "../../../mocks/general";

// Create a mock data array for testing
const mockData = [
  new PrintDataEntitas({
    sttShipmentId: "mock-shipment-id-1",
    sttClientId: "mock-client-id-1"
  }),
  new PrintDataEntitas({
    sttShipmentId: "mock-shipment-id-1"
  }),
  new PrintDataEntitas({
    sttClientId: "mock-client-id-1"
  }),
  new PrintDataEntitas({
    sttProductType: "INTERPACK"
  }),
  new PrintDataEntitas()
];

// Mock the necessary dependencies
jest.mock("@/app/ui/modules/receipt/layout", () => ({
  layoutSection: jest.fn()
}));

describe("generatePDF", () => {
  it("should generate and open a PDF document with the provided data", async () => {
    // Run the function with the mock data
    await generatePDF("mock-account-type", mockData);

    // Assert that the necessary functions are called with the expected arguments
    expect(jsPDF).toHaveBeenCalledWith("p", "mm", "a4", true);
    expect(mockJsPDF.setProperties).toHaveBeenCalledWith({
      title: "bulk-print-resi.pdf"
    });
    expect(mockJsPDF.autoPrint).toHaveBeenCalled();
    expect(mockJsPDF.output).toHaveBeenCalledWith("bloburl");

    // Assert that the PDF is opened in a new tab/window
    expect(window.open).toHaveBeenCalledWith("mock-pdf-output", "_blank");
  });
});
